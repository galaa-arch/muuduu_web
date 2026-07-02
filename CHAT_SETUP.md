# Team Chat — Setup Guide

Your team chat lives at **`chat.html`** (open it directly, e.g.
`https://YOURUSERNAME.github.io/muuduu_web/chat.html`).

It works in **two modes**:

| Mode | When | Behaviour |
|---|---|---|
| **Demo** | Firebase keys not added yet | Works instantly, but messages stay **only on your own device** — not shared with the team. Good for a quick look. |
| **Live** | After you add Firebase keys | Real team chat — messages, channels, online status and images sync live between everyone. |

To chat with your **team**, do the one-time Live setup below (~5 minutes, free).

---

## Live setup — step by step

### 1. Create a Firebase project (free)
1. Go to **https://console.firebase.google.com** and sign in with your Google account.
2. Click **Add project** → give it a name (e.g. `hash-fence-chat`) → **Continue**.
3. Google Analytics is optional — turn it **off** to keep it simple → **Create project**.

### 2. Add a Web app & copy the config
1. On the project home, click the **web icon `</>`** ("Add app").
2. Give it a nickname (e.g. `chat`) → **Register app**.
3. Firebase shows a `firebaseConfig` block that looks like this:
   ```js
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "hash-fence-chat.firebaseapp.com",
     projectId: "hash-fence-chat",
     storageBucket: "hash-fence-chat.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef..."
   };
   ```
4. Open **`firebase-config.js`** in this project and paste those 6 values in,
   replacing the `PASTE_...` placeholders. Save.

### 3. Turn on Firestore (the message database)
1. In the Firebase console left menu → **Build → Firestore Database** → **Create database**.
2. Choose a location (any nearby region) → **Next**.
3. Start in **Test mode** → **Enable**.
   > Test mode lets anyone read/write for 30 days — fine to get going.
   > See **Security** below to lock it down after.

### 4. Turn on Storage (for image sharing)
1. Left menu → **Build → Storage** → **Get started**.
2. Start in **Test mode** → **Next** → **Done**.

### 5. Allow your website's address
1. Left menu → **⚙ Project settings → Authorized domains** isn't needed for this
   (we don't use Firebase Auth), but Storage needs CORS to allow your site.
   For GitHub Pages this usually works out of the box. If images fail to load,
   see **Troubleshooting** below.

### 6. Done!
Commit & push, open `chat.html`, and the top-right badge should say **live**
(green) instead of **demo mode**. Share the link with your team — everyone
enters their name and starts chatting.

---

## Security (do this after it works)

Test mode expires in 30 days and is open to anyone with your config. To keep
the chat usable long-term, set basic rules.

**Firestore** → *Rules* tab, paste and **Publish**:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;   // open — anyone with the link can chat
    }
  }
}
```
**Storage** → *Rules* tab:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

> These keep it open (matches your "just a name" choice). Because your config
> keys are public in a static site, anyone who finds the link could join. For a
> small trusted team sharing a private link this is usually fine. If you later
> want real accounts / a password wall, ask and we can add Firebase
> Authentication.

---

## Troubleshooting

- **Badge still says "demo mode"** → a `PASTE_` value is still in
  `firebase-config.js`, or a typo. Re-check all 6 values.
- **Messages don't appear for others** → Firestore isn't enabled, or rules
  block writes. Redo step 3 / Security rules.
- **Images won't upload** → Storage isn't enabled (step 4). If it's enabled but
  still fails, the browser console may show a CORS error — tell me and I'll give
  you the `gsutil` CORS command for your bucket.
- **Nothing loads at all** → make sure you opened `chat.html`, and that
  `firebase-config.js`, `chat.js`, `chat-styles.css` are all in the same folder.

---

## Files

| File | What it is |
|---|---|
| `chat.html` | The chat page |
| `chat-styles.css` | Chat styling (matches your site's palette) |
| `chat.js` | All chat logic (live + demo modes) |
| `firebase-config.js` | **You edit this** — paste your Firebase keys here |
| `CHAT_SETUP.md` | This guide |
