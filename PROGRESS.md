# Solaranlagen — Website Progress

## Project Overview
Bilingual (Mongolian + English) marketing website for **Solaranlagen**, a company that
designs and installs **solar energy systems** for homes and larger buildings.
Built with plain HTML + CSS + JS (no frameworks, no build step).

Files: `index.html`, `styles.css`, `script.js`, `qr.html`

> This replaced an earlier concrete-fence site (ХАШ ФЭНС). The fence version still
> lives in git history on `master` and earlier commits.

---

## What's Built

### Design System
- **Premium solar palette**: deep navy (`#0A1830`) dark sections + a warm solar
  amber/gold gradient accent (`#FFC24B → #FF8A00`), on a cool off-white base (`#F6F8FB`)
- **Fonts**: `Manrope` (display/headings) + `Inter` (body) — both support Cyrillic + Latin
- Glassmorphism hero, gradient text, soft premium shadows, scroll-reveal animations

### Bilingual (MN / EN)
- Language toggle (МН / EN) in the navbar
- All copy lives in the `I18N` dictionary in `script.js` (keys via `data-i18n` /
  `data-i18n-ph` attributes in the HTML)
- Choice is saved in `localStorage` — remembers the visitor's language
- Default language: **Mongolian**

### Sections (index.html)
- **Navbar** — fixed, turns to glass on scroll, language toggle, hamburger on mobile
- **Hero** — headline, animated "live production" glass panel, stats bar (capacity, projects, years, warranty)
- **Benefits** — 6 cards: why go solar
- **Solutions** — 4 cards: Residential, Large-building (featured), Battery storage, Monitoring & service
- **Process** — 4 steps: survey → design & quote → installation → activation
- **System** — spec sheet (panel, efficiency, inverter, battery, warranty, monitoring)
- **Projects** — gallery grid (CSS-rendered solar-panel artwork, no photos yet)
- **Savings band** — payback/savings figures + CTA
- **Testimonials** — 3 customer cards
- **FAQ** — 5-item accordion
- **Contact** — info + quote form (Formspree)
- **Footer** + **floating contact bar** (Call / SMS / Facebook / Quote)

### Pages
- `index.html` — main site
- `qr.html` — QR code generator (paste your published URL → download a printable QR)

### Features
- Fully responsive (360px → desktop)
- Form wired to Formspree (falls back to a simulated success in dev)
- `tel:` / `sms:` / `mailto:` links, FAQ accordion, active-nav highlight
- Reduced-motion respected

---

## TODO — You Need To Fill In

### High priority (real business info)
- [ ] **Phone** — replace `+97600000000` everywhere with the real number
- [ ] **Email** — replace `info@solaranlagen.mn` with the real email
- [ ] **Address** — replace `[Хот, Дүүрэг, Хороо]` / `[City, District, Khoroo]`
      (these come from the i18n keys `contact_address_v` in `script.js`, plus the
      footer line in `index.html`)
- [ ] **Facebook** — replace `[YOUR_PAGE]` with the real Facebook page name
- [ ] **Instagram** — replace `[YOUR_INSTAGRAM]` with the real handle
- [ ] **Formspree** — create a free form at formspree.io → copy the ID →
      replace `YOUR_FORM_ID` in `index.html`

### Content to confirm (placeholders are live now)
- [ ] **Stats** — confirm/adjust hero numbers (1.2 MW+, 350+ projects, 12+ years, 25-yr warranty)
- [ ] **System specs** — confirm panel wattage, efficiency, inverter/battery details
- [ ] **Projects** — swap in real project photos once available (currently CSS artwork)
- [ ] **Testimonials** — replace with real customer quotes/names

### After publishing
- [ ] **QR code** — open `qr.html` → paste your published URL → download → print

---

## How to Publish (GitHub Pages)
1. Push this branch / merge to `master`
2. GitHub repo → Settings → Pages → Source: branch → Save
3. Site goes live at `https://YOURUSERNAME.github.io/muuduu_web`
4. Open `qr.html` → paste that URL → download the QR code

---

## Where to Edit Text
All visible text is in **`script.js`** inside the `I18N` object:
- `I18N.mn` — Mongolian strings
- `I18N.en` — English strings

Find the key (e.g. `hero_title_2`), edit both languages, save. The matching element
in `index.html` carries `data-i18n="hero_title_2"`.

---

## Ideas to Scale
- Add a real savings calculator (input kWh/month → estimated yearly savings)
- Add real installation photos + before/after to the Projects section
- Add a blog ("Нарны систем хэдэн жилд хөрөнгөө нөхдөг вэ?") for search traffic
- Google Business Profile + Facebook page for local discovery
- Custom domain (e.g. `solaranlagen.mn`)
