# Бетон Хашаа — Website Progress

## Project Overview
Website for a concrete fence business. Built with plain HTML + CSS + JS (no frameworks).
All content is in **Mongolian language**.
Files: `index.html`, `styles.css`, `script.js`, `qr.html`

---

## What We Built

### Design System
- Palette derived from concrete materials: warm off-white base (`#F5F0EA`), near-black (`#1C1714`), rebar rust accent (`#B5541C`)
- Fonts: `Barlow Condensed` (display/headings) + `DM Sans` (body) + `DM Mono` (labels/stats)
- Light theme — distinctive for a construction business

### Sections (index.html)
- **Navbar** — fixed, scrolls sticky, hamburger dropdown on small screens
- **Hero** — large stencil-style headline, stats bar (500+ projects, 10+ years, 100% quality)
- **Services** — 3 cards: Орон сууцны хашаа, Аж ахуйн хашаа, Засвар & Сэлбэг
- **About / Process** — trust points + 4-step process
- **Gallery** — filterable grid (Бүгд / Орон сууц / Аж ахуй)
- **Testimonials** — 3 customer cards
- **Contact** — contact info + quote request form
- **Google Maps embed** — placeholder, needs real address
- **Footer** — links, social buttons (Facebook, SMS, Phone)
- **Floating contact bar** — pinned bottom bar with Call / SMS / Facebook / Quote buttons

### Pages
- `index.html` — main site
- `qr.html` — QR code generator (paste published URL → download QR image)

### Features
- Responsive: works on all screen sizes (360px → desktop)
- Hamburger menu opens as small dropdown (not fullscreen)
- Contact form wired to Formspree (real email delivery)
- `tel:` links → opens phone dialer on mobile
- `sms:` links → opens SMS app with pre-filled message
- `mailto:` links → opens email app
- Facebook page link (placeholder)
- Floating bar hides when contact section is visible
- Scroll reveal animations
- Reduced motion respected

---

## TODO — You Need To Do

### High Priority
- [x] **Business name** — set to **ХАШ ФЭНС** everywhere (index.html, qr.html)
- [x] **Phone number** — set to **+976 9945 8381** (99458381) everywhere
- [x] **Logo** — `logo.jpg` wired into navbar + footer
- [x] **Real photos** — fence1–4.jpg wired into the gallery
- [x] **Videos** — fence_vedio1/2.mp4 added in a new "Видео" section
- [ ] **Email** — search `info@example.mn`, replace with real email
- [ ] **Address** — search `[Хот, Дүүрэг, Хороо]`, replace with real address
- [ ] **Facebook page** — search `[YOUR_PAGE]`, replace with real Facebook page name (e.g. `YourPageName`)
- [ ] **Formspree** — go to formspree.io → free account → new form → copy ID → replace `YOUR_FORM_ID` in index.html
- [ ] **Google Maps** — go to Google Maps → find your address → Share → Embed a map → copy the `src` URL → replace in index.html

### Content to fill later (placeholders are live now)
- [ ] **Product specs** (Бүтээгдэхүүн section) — replace `[X.X м]`, `[X см]`, материал, эдэлгээ with real values
- [ ] **Promise copy** (Бидний амлалт section) — confirm the 6 promises are accurate (e.g. warranty length, payment terms); edit any that don't fit
- [ ] **Prices** — decide product sets + prices, then Claude builds a pricing section

### After Publishing
- [ ] **QR code** — open `qr.html` → paste your GitHub Pages URL → download QR image → print it

---

## TODO — Claude Will Do

- [ ] Wire real photos into the gallery once you drop them in the folder
- [ ] Publish to GitHub Pages (step-by-step when ready)
- [ ] Update QR code page with real published URL

---

## How to Publish (GitHub Pages)

1. Go to github.com → create free account
2. Create new repository → name it `muuduu_web` → public
3. Upload all files from `C:\Users\galaa\desktop\muuduu_web\`
4. Go to Settings → Pages → Source: main branch → Save
5. Your site will be live at: `https://YOURUSERNAME.github.io/muuduu_web`
6. Open `qr.html` → paste that URL → download QR code

---

## Ideas to Scale the Business

### Short Term
- Add WhatsApp button to floating bar (very popular in Mongolia)
- Add before/after photos in gallery — most persuasive content for fence business
- Add rough price range ("Үнэ: X,XXX,XXX₮-аас эхлэн") to build trust

### Medium Term
- Create Google Business Profile (free) — shows up in local search
- Link Facebook page — Mongolians heavily use Facebook
- Add more real customer photos with permission

### Long Term
- Price calculator — customer inputs meters, gets rough estimate instantly
- Blog posts — "Бетон хашааны үнэ хэд вэ?" etc. for Google traffic
- Custom domain — e.g. `betонхашаа.mn` looks far more professional
- Online quote system with notifications

---

## Quick Reference — Key Placeholders to Replace

| Placeholder | What it is | Where |
|---|---|---|
| `[Компанийн нэр]` | Business name | index.html, qr.html |
| `+97600000000` | Phone number | index.html |
| `XXXX XXXX` | Phone display text | index.html |
| `info@example.mn` | Email address | index.html |
| `[Хот, Дүүрэг, Хороо]` | Physical address | index.html |
| `[YOUR_PAGE]` | Facebook page name | index.html |
| `YOUR_FORM_ID` | Formspree form ID | index.html |
| Google Maps `src` | Map embed URL | index.html (map section) |
