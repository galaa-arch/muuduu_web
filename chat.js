// ============================================================
//  Team Chat — app logic
//  Live mode uses Firebase (Firestore + Storage).
//  If firebase-config.js still has PASTE_ placeholders, it
//  automatically falls back to DEMO MODE (this browser only).
// ============================================================

import { firebaseConfig } from './firebase-config.js';

const CONFIGURED = !JSON.stringify(firebaseConfig).includes('PASTE_');
const COLORS = ['#B5541C', '#2f7d5b', '#3a6ea5', '#8a4fbf', '#c1443f', '#c78a1e', '#4a7c2f', '#c05a8f'];
const PRESENCE_TIMEOUT = 30000; // ms — considered offline if no heartbeat within this window
const HEARTBEAT = 12000;

// ---- Local identity (name + color + stable session id) ----
const store = {
  get id() {
    let v = localStorage.getItem('chat_id');
    if (!v) { v = 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('chat_id', v); }
    return v;
  },
  get name() { return localStorage.getItem('chat_name') || ''; },
  set name(v) { localStorage.setItem('chat_name', v); },
  get color() { return localStorage.getItem('chat_color') || COLORS[0]; },
  set color(v) { localStorage.setItem('chat_color', v); },
};

let me = { id: store.id, name: '', color: store.color };
let currentChannel = 'general';
let channelNames = { general: 'general' };
let backend = null;      // set after login
let unsubMessages = null;
let unsubPresence = null;
let unsubChannels = null;

// ---- DOM helpers ----
const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const initials = (name) => name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
const esc = (s) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');

// ============================================================
//  Login
// ============================================================
function buildColorPicker() {
  const row = $('colorRow');
  COLORS.forEach(c => {
    const dot = el('button', 'color-dot');
    dot.type = 'button';
    dot.style.background = c;
    dot.dataset.color = c;
    if (c === store.color) dot.classList.add('selected');
    dot.addEventListener('click', () => {
      row.querySelectorAll('.color-dot').forEach(d => d.classList.remove('selected'));
      dot.classList.add('selected');
      store.color = c; me.color = c;
    });
    row.appendChild(dot);
  });
}

function initLogin() {
  buildColorPicker();
  if (!CONFIGURED) $('demoNote').hidden = false;
  if (store.name) $('nameInput').value = store.name;

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('nameInput').value.trim();
    if (!name) return;
    store.name = name; me.name = name; me.color = store.color;
    $('loginScreen').hidden = true;
    $('app').hidden = false;
    await startApp();
  });
}

// ============================================================
//  Backend abstraction — live (Firebase) or demo (localStorage)
// ============================================================
async function makeBackend() {
  if (!CONFIGURED) return demoBackend();
  try {
    const [{ initializeApp }, fs, st] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js'),
    ]);
    const app = initializeApp(firebaseConfig);
    const db = fs.getFirestore(app);
    const storage = st.getStorage(app);
    return liveBackend(db, storage, fs, st);
  } catch (err) {
    console.error('Firebase init failed, falling back to demo:', err);
    return demoBackend();
  }
}

// ---- LIVE backend ----
function liveBackend(db, storage, fs, st) {
  const {
    collection, doc, addDoc, setDoc, query, orderBy, limit, onSnapshot, serverTimestamp, getDocs,
  } = fs;
  const { ref, uploadBytes, getDownloadURL } = st;

  return {
    mode: 'live',

    async ensureDefaultChannel() {
      const snap = await getDocs(collection(db, 'channels'));
      if (snap.empty) await setDoc(doc(db, 'channels', 'general'), { name: 'general', createdAt: serverTimestamp() });
    },

    watchChannels(cb) {
      return onSnapshot(query(collection(db, 'channels'), orderBy('createdAt')), (snap) => {
        cb(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
    },

    async createChannel(name) {
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('c' + Date.now());
      await setDoc(doc(db, 'channels', id), { name, createdAt: serverTimestamp() });
      return id;
    },

    watchMessages(channelId, cb) {
      const q = query(collection(db, 'channels', channelId, 'messages'), orderBy('createdAt'), limit(200));
      return onSnapshot(q, (snap) => {
        cb(snap.docs.map(d => {
          const m = d.data();
          return { id: d.id, ...m, ts: m.createdAt ? m.createdAt.toMillis() : Date.now() };
        }));
      });
    },

    async sendMessage(channelId, msg) {
      await addDoc(collection(db, 'channels', channelId, 'messages'), { ...msg, createdAt: serverTimestamp() });
    },

    async uploadImage(file) {
      const r = ref(storage, `chat-images/${Date.now()}-${file.name}`);
      await uploadBytes(r, file);
      return await getDownloadURL(r);
    },

    async heartbeat(state) {
      await setDoc(doc(db, 'presence', me.id), { ...state, lastActive: Date.now() });
    },

    watchPresence(cb) {
      return onSnapshot(collection(db, 'presence'), (snap) => {
        cb(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      });
    },
  };
}

// ---- DEMO backend (localStorage + storage events) ----
function demoBackend() {
  const read = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) || def; } catch { return def; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  if (!read('demo_channels', null)) write('demo_channels', [{ id: 'general', name: 'general', createdAt: 0 }]);
  const listeners = { channels: [], messages: [], presence: [] };
  window.addEventListener('storage', () => {
    listeners.channels.forEach(f => f());
    listeners.messages.forEach(f => f());
    listeners.presence.forEach(f => f());
  });

  return {
    mode: 'demo',
    async ensureDefaultChannel() {},
    watchChannels(cb) {
      const fn = () => cb(read('demo_channels', []));
      listeners.channels.push(fn); fn();
      return () => { listeners.channels = listeners.channels.filter(f => f !== fn); };
    },
    async createChannel(name) {
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('c' + Date.now());
      const list = read('demo_channels', []);
      if (!list.find(c => c.id === id)) { list.push({ id, name, createdAt: Date.now() }); write('demo_channels', list); }
      listeners.channels.forEach(f => f());
      return id;
    },
    watchMessages(channelId, cb) {
      const key = 'demo_msgs_' + channelId;
      const fn = () => cb(read(key, []));
      const wrapped = () => fn();
      listeners.messages.push(wrapped); fn();
      this._msgKey = key;
      return () => { listeners.messages = listeners.messages.filter(f => f !== wrapped); };
    },
    async sendMessage(channelId, msg) {
      const key = 'demo_msgs_' + channelId;
      const list = read(key, []);
      list.push({ id: 'm' + Date.now() + Math.random().toString(36).slice(2, 6), ...msg, ts: Date.now() });
      write(key, list.slice(-200));
      listeners.messages.forEach(f => f());
    },
    async uploadImage(file) {
      return await new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(file); });
    },
    async heartbeat(state) {
      const p = read('demo_presence', {});
      p[me.id] = { ...state, lastActive: Date.now() };
      write('demo_presence', p);
      listeners.presence.forEach(f => f());
    },
    watchPresence(cb) {
      const fn = () => { const p = read('demo_presence', {}); cb(Object.entries(p).map(([id, v]) => ({ id, ...v }))); };
      listeners.presence.push(fn); fn();
      return () => { listeners.presence = listeners.presence.filter(f => f !== fn); };
    },
  };
}

// ============================================================
//  App startup
// ============================================================
async function startApp() {
  // header identity
  const av = $('meAvatar'); av.textContent = initials(me.name); av.style.background = me.color;
  $('meName').textContent = me.name;

  backend = await makeBackend();
  const conn = $('connState');
  if (backend.mode === 'live') { conn.textContent = 'live'; conn.className = 'conn-state live'; }
  else { conn.textContent = 'demo mode'; conn.className = 'conn-state demo'; }

  await backend.ensureDefaultChannel();
  unsubChannels = backend.watchChannels(renderChannels);
  switchChannel(currentChannel);
  startPresence();
  wireUI();
}

// ============================================================
//  Channels
// ============================================================
function renderChannels(channels) {
  const list = $('channelList');
  list.innerHTML = '';
  channelNames = {};
  channels.forEach(c => { channelNames[c.id] = c.name; });
  if (!channels.find(c => c.id === currentChannel) && channels[0]) switchChannel(channels[0].id);
  channels.forEach(c => {
    const li = el('li', 'channel-item' + (c.id === currentChannel ? ' active' : ''));
    li.dataset.id = c.id;
    li.innerHTML = `<span class="hash">#</span><span>${esc(c.name)}</span>`;
    li.addEventListener('click', () => { switchChannel(c.id); closeSidebar(); });
    list.appendChild(li);
  });
}

function switchChannel(channelId) {
  currentChannel = channelId;
  const label = channelNames[channelId] || channelId;
  $('currentChannel').textContent = label;
  $('msgInput').placeholder = 'Message #' + label;
  document.querySelectorAll('.channel-item').forEach(li => {
    li.classList.toggle('active', li.dataset.id === channelId);
  });
  if (unsubMessages) unsubMessages();
  $('messages').innerHTML = '<div class="empty-hint">Loading…</div>';
  unsubMessages = backend.watchMessages(channelId, renderMessages);
}

// ============================================================
//  Messages
// ============================================================
function renderMessages(messages) {
  const box = $('messages');
  const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 120;
  box.innerHTML = '';
  if (!messages.length) { box.innerHTML = '<div class="empty-hint">No messages yet — say hi 👋</div>'; return; }

  let prevAuthor = null, prevTs = 0;
  messages.forEach(m => {
    const grouped = m.authorId === prevAuthor && (m.ts - prevTs) < 5 * 60 * 1000;
    box.appendChild(renderMessage(m, grouped));
    prevAuthor = m.authorId; prevTs = m.ts;
  });
  if (atBottom) box.scrollTop = box.scrollHeight;
}

function renderMessage(m, grouped) {
  const wrap = el('div', 'msg' + (grouped ? ' grouped' : ''));
  const avatar = el('div', 'avatar md msg-avatar', initials(m.authorName));
  avatar.style.background = m.authorColor || '#888';

  const body = el('div', 'msg-body');
  const head = el('div', 'msg-head');
  head.appendChild(el('span', 'msg-author', m.authorName));
  head.appendChild(el('span', 'msg-time', new Date(m.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })));
  body.appendChild(head);

  if (m.text) { const t = el('div', 'msg-text'); t.innerHTML = linkify(m.text); body.appendChild(t); }
  if (m.imageUrl) {
    const img = el('img', 'msg-image'); img.src = m.imageUrl; img.alt = 'image'; img.loading = 'lazy';
    img.addEventListener('click', () => openLightbox(m.imageUrl));
    body.appendChild(img);
  }
  wrap.appendChild(avatar); wrap.appendChild(body);
  return wrap;
}

async function sendCurrent() {
  const input = $('msgInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = ''; autoGrow(input);
  await backend.sendMessage(currentChannel, {
    text, authorId: me.id, authorName: me.name, authorColor: me.color,
  });
}

async function sendImage(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { alert('Image too large (max 5 MB).'); return; }
  const bar = $('uploadBar'); bar.hidden = false;
  try {
    const url = await backend.uploadImage(file);
    await backend.sendMessage(currentChannel, {
      imageUrl: url, authorId: me.id, authorName: me.name, authorColor: me.color,
    });
  } catch (err) {
    console.error(err); alert('Image upload failed. In live mode, make sure Firebase Storage is enabled (see CHAT_SETUP.md).');
  } finally { bar.hidden = true; }
}

// ============================================================
//  Presence + typing
// ============================================================
let typingUntil = 0;
function startPresence() {
  const push = () => backend.heartbeat({ name: me.name, color: me.color, channel: currentChannel, typing: Date.now() < typingUntil ? currentChannel : null });
  push();
  setInterval(push, HEARTBEAT);
  unsubPresence = backend.watchPresence(renderPresence);
  window.addEventListener('beforeunload', () => { try { backend.heartbeat({ name: me.name, color: me.color, channel: currentChannel, typing: null, lastActive: 0 }); } catch {} });
}

function renderPresence(people) {
  const now = Date.now();
  const online = people.filter(p => p.lastActive && (now - p.lastActive) < PRESENCE_TIMEOUT);
  const list = $('onlineList'); list.innerHTML = '';
  online.forEach(p => {
    const li = el('li');
    const dot = el('span', 'online-dot');
    const av = el('span', 'avatar sm', initials(p.name || '?')); av.style.background = p.color || '#888';
    av.style.width = '22px'; av.style.height = '22px'; av.style.fontSize = '10px';
    li.appendChild(dot); li.appendChild(av); li.appendChild(el('span', null, (p.name || 'Someone') + (p.id === me.id ? ' (you)' : '')));
    list.appendChild(li);
  });
  $('onlineCount').textContent = online.length;

  // typing indicator for current channel (excluding me)
  const typers = online.filter(p => p.id !== me.id && p.typing === currentChannel).map(p => p.name || 'Someone');
  const ti = $('typingIndicator');
  if (typers.length === 1) ti.textContent = `${typers[0]} is typing…`;
  else if (typers.length === 2) ti.textContent = `${typers[0]} and ${typers[1]} are typing…`;
  else if (typers.length > 2) ti.textContent = 'Several people are typing…';
  else ti.textContent = '';
}

// ============================================================
//  UI wiring
// ============================================================
function autoGrow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 140) + 'px'; }

function openLightbox(url) { $('lightboxImg').src = url; $('lightbox').hidden = false; }
function openSidebar() { $('sidebar').classList.add('open'); $('sidebarBackdrop').classList.add('show'); }
function closeSidebar() { $('sidebar').classList.remove('open'); $('sidebarBackdrop').classList.remove('show'); }

function wireUI() {
  const input = $('msgInput');
  input.addEventListener('input', () => {
    autoGrow(input);
    typingUntil = Date.now() + 4000;
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendCurrent(); }
  });
  $('composer').addEventListener('submit', (e) => { e.preventDefault(); sendCurrent(); });

  $('attachBtn').addEventListener('click', () => $('imageInput').click());
  $('imageInput').addEventListener('change', (e) => { sendImage(e.target.files[0]); e.target.value = ''; });

  // channel modal
  $('addChannelBtn').addEventListener('click', () => { $('channelModal').hidden = false; $('channelNameInput').focus(); });
  $('cancelChannel').addEventListener('click', () => { $('channelModal').hidden = true; $('channelForm').reset(); });
  $('channelForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('channelNameInput').value.trim();
    if (!name) return;
    const id = await backend.createChannel(name);
    $('channelModal').hidden = true; $('channelForm').reset();
    switchChannel(id);
  });

  // sidebar (mobile)
  $('openSidebar').addEventListener('click', openSidebar);
  $('closeSidebar').addEventListener('click', closeSidebar);
  $('sidebarBackdrop').addEventListener('click', closeSidebar);

  // lightbox
  $('lightbox').addEventListener('click', () => { $('lightbox').hidden = true; });

  // logout
  $('logoutBtn').addEventListener('click', () => {
    try { backend.heartbeat({ name: me.name, color: me.color, typing: null, lastActive: 0 }); } catch {}
    location.reload();
  });
}

// ---- go ----
initLogin();
