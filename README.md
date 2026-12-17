# Dark Cyber Blue Glass — Coming Soon / Maintenance Template

A modern, glassmorphism-style "Coming Soon" and maintenance page template with a cyber-blue aesthetic. Built with vanilla HTML, CSS (custom properties theming), and modular JavaScript. Features a live countdown timer, animated background, accessible contact/notification form with multiple submission backends (WhatsApp, Email, Google Sheets), and 20+ ready-to-use color themes.

---

## 🎯 Overview

| Aspect | Details |
|--------|---------|
| **Type** | Coming Soon / Maintenance / Under Construction page |
| **Stack** | HTML5, CSS3 (Custom Properties), Vanilla JS (ES6 modules pattern) |
| **Dependencies** | None (zero build step, no frameworks, no npm) |
| **Fonts** | Inter, Plus Jakarta Sans (Google Fonts, preconnected) |
| **Icons** | Inline SVG (no icon font required) |
| **Browser Support** | Modern browsers (backdrop-filter requires Safari 14+, Chrome 76+, Firefox 103+) |
| **License** | Copyright © 2026 Aether Draco (Juan David Peláez Yélamo). All rights reserved. |

---

## ✨ Features

- **Glassmorphism UI** — Frosted glass panels with `backdrop-filter: blur()`, layered gradients, and subtle inner highlights.
- **Live Countdown Timer** — Configurable target date (down to the second) with days, hours, minutes, seconds.
- **Animated Hero Background** — Full-screen cover image with gradient overlay and parallax-friendly scroll hide/show.
- **Sticky Navigation Bar** — Logo + social links (Instagram, Facebook, X/Twitter) with hover/touch states.
- **Notification Modal** — Accessible overlay form (Focus trap, Escape to close, click-outside to close, ARIA labels).
- **Three Submission Backends** (swap via script tag in HTML):
  - **WhatsApp** — Opens `wa.me` deep link with prefilled message.
  - **Email (mailto:)** — Opens default mail client with prefilled subject/body.
  - **Google Sheets** — Serverless POST to Google Apps Script Web App (no backend required).
- **Character Counter** — Live feedback on message/email length.
- **Form Validation** — Inline error/success states with accessible `aria-live` announcements.
- **20+ Color Themes** — Swap a single CSS file to change the entire palette (cyber blue, violet, teal, emerald, amber, rose, etc.).
- **Responsive & Mobile-First** — Fluid `clamp()` typography, flexible spacing, touch-friendly targets, safe-area aware.
- **Reduced Motion Friendly** — Animations respect `prefers-reduced-motion` (via CSS).
- **SEO & Social Ready** — Proper meta tags, Open Graph ready, semantic HTML5.

---

## 📁 Project Structure

> **Note:** This project lives inside a `Variantes/` (Variants) folder in the repository. The structure below is relative to this project's root (where `index.html` and this `README.md` are located).

```
Dark Cyber Blue Glass/
├── index.html                    # Main HTML entry point
├── google_sheet_config.md        # Step-by-step Google Sheets backend setup guide
├── README.md                     # This file
├── css/
│   ├── style.css                 # Core styles (layout, components, animations, responsive)
│   ├── light-blue.css            # Default theme (loaded in index.html)
│   ├── blue.css                  # Alternative blue theme
│   ├── violet.css
│   ├── teal.css
│   ├── emerald.css
│   ├── emerald-glass.css
│   ├── cyan.css
│   ├── amber.css
│   ├── gold.css
│   ├── orange.css
│   ├── burnt-orange.css
│   ├── red.css
│   ├── pink.css
│   ├── sage.css
│   ├── forest.css
│   ├── slate.css
│   ├── gray.css
│   ├── sand.css
│   ├── tan.css
│   ├── purple.css
│   ├── imgs/                     # Assets (logo, header bg, social icons, hourglass SVG)
│   │   ├── main-logo.png
│   │   ├── header.jpg
│   │   ├── hourglass.svg
│   │   ├── instagram-logo.png
│   │   ├── facebook-logo.png
│   │   ├── x-logo.png
│   │   └── ...
└── js/
    ├── script.js                 # Countdown timer + hero scroll hide/show logic
    ├── form.js                   # Base form renderer + modal open/close + validation
    ├── notify-me.js              # Google Sheets backend (email capture variant)
    ├── mail.js                   # Email (mailto:) backend
    └── whatsapp.js               # WhatsApp deep-link backend
```

---

## 🚀 Quick Start

### 1. Open Locally
Simply open `index.html` in a browser. No server required for UI preview.

> **Note:** The Google Sheets backend requires a live origin (localhost or deployed) because `fetch` to the Apps Script URL is blocked from `file://` protocol. Use a local server for testing:
> ```bash
> # Python 3
> python -m http.server 8080
> 
> # Node (npx)
> npx serve .
> 
> # PHP
> php -S localhost:8080
> ```

### 2. Configure the Countdown Target
Edit `js/script.js` (lines 9–16):
```js
const year   = 2027;
const month  = 0;   // 0 = January, 11 = December
const day    = 1;
const hour   = 0;   // 24-hour format
const minute = 0;
const second = 0;
```

### 3. Choose a Backend (Edit `index.html`)
Only **one** of the three backend scripts should be uncommented at a time:

```html
<!-- WhatsApp (default) -->
<script src="./js/whatsapp.js" defer></script>

<!-- Email (mailto:) -->
<!-- <script src="./js/mail.js" defer></script> -->

<!-- Google Sheets -->
<!-- <script src="./js/notify-me.js" defer></script> -->
```

> The base `form.js` **must always remain loaded** — it renders the form HTML and handles modal logic.

### 4. Pick a Color Theme
Change the theme stylesheet in `index.html` (line 9):
```html
<link rel="stylesheet" type="text/css" href="./css/light-blue.css">
```
Available themes in `css/variants`:
- `light-blue.css` (default cyber blue)
- `blue.css` (deeper blue)
- `violet.css`, `teal.css`, `emerald.css`, `emerald-glass.css`
- `cyan.css`, `amber.css`, `gold.css`, `orange.css`, `burnt-orange.css`
- `red.css`, `pink.css`, `purple.css`
- `sage.css`, `forest.css`, `slate.css`, `gray.css`, `sand.css`, `tan.css`

### 5. Customize Branding (CSS Variables)
Each theme file defines a `:root` block. Override or extend in your chosen theme:
```css
:root {
  /* Colors */
  --primary-color: #0C1C2C;
  --primary-color-glass: rgba(12, 28, 44, 0.5);
  --secundary-color: rgba(102, 178, 204, 0.18);
  --secondary-color-glass: rgba(64, 158, 187, 0.18);
  --tertiary-color: #66B2CC;
  --quaternary-color: #1A3A4D;

  /* Typography */
  --font-color: #F0F9FC;
  --font-color-secundary: #D5F0F7;
  --text-font-primary: "Inter", sans-serif;
  --text-font-secondary: "Plus Jakarta Sans", sans-serif;

  /* Assets */
  --main-logo: url("./imgs/main-logo.png");
  --header-img: url("./imgs/header.jpg");
  --hourglass: url("./imgs/hourglass.svg");
  --Instagram: url(./imgs/instagram-logo.png);
  --Facebook: url(./imgs/facebook-logo.png);
  --X: url(./imgs/x-logo.png);
}
```

---

## 🎨 Theming System Deep Dive

### Color Roles
| Variable | Role | Typical Usage |
|----------|------|---------------|
| `--primary-color` | Deep background | `body`, `header`, footer, menu |
| `--primary-color-glass` | Frosted panel base | `.container`, menu background |
| `--secondary-color-glass` | Lighter glass accent | Form background, button gradients |
| `--secundary-color` | Accent glow | Button shadows, focus rings |
| `--tertiary-color` | Primary brand | Links, primary buttons, borders |
| `--quaternary-color` | Subtle borders | Panel borders, input borders |
| `--font-color` | Primary text | Headings, form labels |
| `--font-color-secundary` | Muted text | Paragraphs, placeholders, hints |

### Creating a Custom Theme
1. Copy `css/light-blue.css` → `css/my-brand.css`
2. Adjust the `:root` values
3. Update `index.html` to load `my-brand.css`
4. (Optional) Add matching logo/assets to `css/imgs/` and update `--main-logo`, `--header-img`, etc.

---

## ⚙️ JavaScript Architecture

### `script.js` — Countdown + Hero Scroll Behavior
- **Countdown**: Runs every 1s via `setInterval`, updates `#days`, `#hours`, `#minutes`, `#seconds`.
- **Hero Hide/Show**: On scroll > 40% viewport height, adds `.hidden` to `#hero` (CSS `transform: translateX(-200%)`). Uses `requestAnimationFrame` + passive listeners for performance.

### `form.js` — Modal Form Controller
- Injects the form HTML into `#formOverlay` at runtime (keeps `index.html` clean).
- Handles:
  - Open/close (btnNotify, btnClose, btnCancel, Escape, backdrop click)
  - Focus management (traps focus, restores to trigger button)
  - Character counter on `<textarea>` / `<input>`
  - Validation (required fields, inline error/success via `.form-feedback`)
  - Exposes `form` element for backend scripts to attach `submit` handlers.

### Backend Scripts (mutually exclusive)
| Script | Submission Method | Configuration |
|--------|-------------------|---------------|
| `whatsapp.js` | `window.open('https://wa.me/...')` | Edit `telefono` (country code + number, no `+`), `website`, message template |
| `mail.js` | `window.location.href = 'mailto:...'` | Edit `to`, `subject`, `body` template, `website` |
| `notify-me.js` | `fetch(scriptURL, {method: 'POST', body: FormData})` | Replace `scriptURL` with your Apps Script Web App URL (see `google_sheet_config.md`) |

> **Important:** Each backend script re-defines parts of the form (title, second field, submit button) via `innerHTML` **after** `form.js` injects the base form. This is why only one backend should be active.

---

## 📋 Google Sheets Backend Setup

The `google_sheet_config.md` contains the full guide. Summary:

1. **Copy the template Google Sheet** (link provided in your package) → your Drive.
2. Ensure the sheet tab name matches `<input type="hidden" name="sheet_name" value="Hoja 1" />` (default `Hoja 1`).
3. Ensure cell **A1** = `Email` (or `Name`, `Email`, `Message` depending on form variant).
4. **Extensions → Apps Script** → Run `initialSetup` → Authorize.
5. **Deploy → New Deployment → Web App** → Execute as *Me*, Access *Anyone* → Deploy.
6. Copy the `/exec` URL → paste into `js/notify-me.js`:
   ```js
   const scriptURL = 'https://script.google.com/macros/s/YOUR_ID/exec';
   ```
7. Uncomment `<script src="./js/notify-me.js" defer></script>` in `index.html` (comment out others).

---

## ♿ Accessibility Checklist

- [x] Semantic HTML5 (`header`, `footer`, `main`, `form`, `button`, `label`)
- [x] `lang="en"` on `<html>`
- [x] Focus-visible outlines on all interactive elements
- [x] ARIA labels on icon-only buttons (`aria-label`, `aria-hidden` on decorative SVG)
- [x] `aria-live="polite"` on form feedback region
- [x] Focus trap in modal (Tab cycles within, Escape closes)
- [x] Sufficient color contrast (WCAG AA on default themes)
- [x] `prefers-reduced-motion` respected (animations disabled via CSS)
- [x] Touch targets ≥ 44×44px on mobile
- [x] Viewport meta tag + fluid `clamp()` typography (no horizontal scroll)

---

## 📱 Responsive Breakpoints

| Breakpoint | Target | Key Adjustments |
|------------|--------|-----------------|
| **≤ 480px** | Small phones | Padding ↓, font-size ↓, button full-width, gap ↓ |
| **≤ 768px** | Tablets / large phones | `html { font-size: 10px }` base, footer stacks, form full-width, hero padding fluid |
| **≥ 1024px** | Desktop | Max-width container (720px), generous padding, multi-line counter gap |

All sizing uses `clamp(min, preferred, max)` with `vw`/`vh` preferred values — no hardcoded breakpoints in component styles.

---

## 🖼️ Assets

| File | Purpose | Recommended Specs |
|------|---------|-------------------|
| `css/imgs/header.jpg` | Hero background | 1920×1080+ (cover), dark/blue tones for glass contrast |
| `css/imgs/main-logo.png` | Nav + hero logo | Square, transparent PNG, ≥ 256×256 |
| `css/imgs/hourglass.svg` | Animated counter icon | Vector (scales cleanly) |
| `css/imgs/instagram-logo.png` | Social icon | Square, brand colors or monochrome |
| `css/imgs/facebook-logo.png` | Social icon | Square |
| `css/imgs/x-logo.png` | Social icon | Square |

> The logo filter is defined in `style.css` (`.main-logo { filter: brightness(0%) invert(1) drop-shadow(...) }`). For dark logos on dark backgrounds, the invert makes them white. Adjust `--filter-logo` variable in theme if needed.

---

## 🌐 Deployment

### Static Hosting (Recommended)
- **GitHub Pages**: Push to `main` branch, enable Pages → root folder.
- **Netlify / Vercel / Cloudflare Pages**: Connect repo, build command: *none*, output: *root*.
- **Firebase Hosting**: `firebase init hosting` → public: `.` → `firebase deploy`.
- **Any static server**: Nginx, Apache, Caddy, AWS S3 + CloudFront, etc.

### Custom Domain
Add `CNAME` (GitHub Pages) or configure DNS on your provider. Enable HTTPS (automatic on most platforms).

---

## 🔧 Customization Recipes

### Change Countdown Language
Edit the `#counter` text in `index.html` and the `updateCounter()` strings in `script.js`.

### Add a Fourth Backend (e.g., Formspree, Netlify Forms)
1. Create `js/custom-backend.js` following the pattern in `whatsapp.js`/`mail.js`/`notify-me.js`.
2. Attach `submit` handler to `form` (available after `form.js` runs).
3. Update `index.html` to load your script instead of the others.

### Enable Dark/Light Mode Toggle
1. Define two theme files (e.g., `dark.css`, `light.css`).
2. Add a toggle button in the menu.
3. Swap the `<link rel="stylesheet" id="theme">` href via JS and persist in `localStorage`.

### Add Analytics / Tracking
Insert `<script defer src="https://privacy-friendly-analytics.example/script.js"></script>` in `<head>`. No build step needed.

---

## 🐛 Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| Countdown shows negative / "Ha terminado el tiempo" | Target date in past | Update `year/month/day/hour/minute/second` in `script.js` |
| Form doesn't open | `form.js` not loaded or JS error | Check console; ensure `form.js` is `<script defer>` |
| WhatsApp opens but number wrong | `telefono` format | Use `country_code` + `number` **without `+` or spaces** (e.g., `584128496132`) |
| Google Sheets returns CORS / 403 | Apps Script deployment access | Redeploy Web App → **Who has access: Anyone** |
| Google Sheets `fetch` fails on `file://` | Browser blocks cross-origin from local file | Serve via `http://localhost` (see Quick Start) |
| Theme colors not applying | Wrong theme file linked | Check `<link rel="stylesheet" href="./css/your-theme.css">` path |
| Backdrop filter not visible | Browser support / background | Ensure `header` has a background image/color; test in Chrome/Edge/Safari 14+ |
| Horizontal scroll on mobile | Element wider than viewport | Inspect `.container` max-width; all themes use `min(90vw, 720px)` |

---

## 📄 License & Credits

**Copyright © 2026 Aether Draco (Peláez Yélamo, Juan David). All rights reserved.**

- Fonts: [Inter](https://fonts.google.com/specimen/Inter) & [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Google Fonts (SIL Open Font License).
- Social logos: Brand assets used per respective brand guidelines (Instagram, Facebook, X).
- Glassmorphism inspiration: Modern CSS `backdrop-filter` patterns.

> Licensed under Codester's Regular / Extended License terms. 
---

## 🤝 Support & Contact

- **Author**: Aether Draco (4ether_Draco)
- **Website**: [https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/](https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/)
- **Instagram**: [@aether_draco](https://www.instagram.com/aether_draco/)
- **Facebook**: [Aether Draco](https://www.facebook.com/profile.php?id=61592408288331)
- **X/Twitter**: [@4ether_Draco](https://x.com/)

For issues with the template, check the [Troubleshooting](#-troubleshooting) section first. For Google Sheets backend help, refer to `google_sheet_config.md`.

---

*Built with 💙 and vanilla web technologies. No frameworks, no build steps, no bloat.*