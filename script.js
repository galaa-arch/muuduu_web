// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
let menuOpen = false;

function toggleMenu(open) {
  menuOpen = open;
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  if (menuOpen && !navbar.contains(e.target)) toggleMenu(false);
});

// Hide float bar when contact section is visible
const floatBar = document.getElementById('floatBar');
const contactSection = document.getElementById('contact');

const floatObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    floatBar.classList.toggle('hidden', entry.isIntersecting);
  });
}, { threshold: 0.2 });

if (contactSection) floatObserver.observe(contactSection);

hamburger.addEventListener('click', () => toggleMenu(!menuOpen));

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen) toggleMenu(false);
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.getAttribute('id');
  });
  navAnchors.forEach(a => {
    const isActive = a.getAttribute('href') === `#${current}`;
    a.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// Gallery filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gitem');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.classList.toggle('hidden', !show);
    });
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// Contact form — submits to Formspree, falls back to simulation if no form ID set
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  const btnText = btn.querySelector('.btn-text');
  const action = contactForm.getAttribute('action') || '';
  const hasFormspree = action.includes('formspree.io') && !action.includes('YOUR_FORM_ID');

  btn.disabled = true;
  btnText.textContent = 'Илгээж байна...';

  try {
    if (hasFormspree) {
      const data = new FormData(contactForm);
      const res = await fetch(action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('Network error');
    } else {
      // Dev mode: simulate delay
      await new Promise(r => setTimeout(r, 1200));
    }

    formSuccess.classList.add('visible');
    formSuccess.focus();
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('visible'), 7000);
  } catch {
    btnText.textContent = 'Алдаа гарлаа. Дахин оролдоно уу.';
    setTimeout(() => { btnText.textContent = 'Илгээх'; }, 3000);
  } finally {
    btn.disabled = false;
    if (btnText.textContent === 'Илгээж байна...') btnText.textContent = 'Илгээх';
  }
});
