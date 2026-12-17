# Dark Cyber Blue Glass — Coming Soon / Maintenance Template

A modern glassmorphism-style "Coming Soon" and maintenance page template with a dark cyber aesthetic. Built with HTML5, CSS custom properties, and vanilla JavaScript. It includes a live countdown, animated hero, accessible contact/notification modal, and multiple submission backends (WhatsApp, Email, and Google Sheets).

---

## Overview

| Aspect | Details |
|--------|---------|
| **Type** | Coming Soon / Maintenance / Under Construction page |
| **Stack** | HTML5, CSS3 (custom properties), vanilla JavaScript |
| **Dependencies** | None (zero build step, no frameworks, no npm) |
| **Fonts** | Inter, Pixelify Sans, and Press Start 2P via Google Fonts |
| **Icons** | Inline SVG and local PNG/SVG assets |
| **Browser support** | Modern browsers (`backdrop-filter` requires Safari 14+, Chrome 76+, or Firefox 103+) |
| **License** | Copyright © 2026 Aether Draco (Juan David Peláez Yélamo). All rights reserved. |

---

## Features

- **Glassmorphism UI** — Frosted glass panels with `backdrop-filter: blur()`, layered gradients, and subtle highlights.
- **Live countdown** — Configurable target date, updated down to the second.
- **Animated hero** — Full-screen cover image with gradient overlay and scroll behavior.
- **Sticky navigation** — Logo and social links with hover and touch states.
- **Notification modal** — Accessible form with focus restoration, Escape and backdrop closing, and ARIA labels.
- **Three submission backends** — WhatsApp, email via `mailto:`, or Google Sheets through Google Apps Script.
- **Character counter** — Live feedback for form fields.
- **Form validation** — Inline feedback and accessible `aria-live` announcements.
- **20 color themes** — Theme styles are stored in `css/variants/`.
- **Responsive layout** — Fluid typography, flexible spacing, and mobile styles.
- **Reduced-motion support** — Animations respect `prefers-reduced-motion` in CSS.
- **SEO and social metadata** — Semantic HTML5, Open Graph metadata, and browser title/icon configuration.

---

## Project Structure

```
.
├── index.html
├── google_sheet_config.md
├── README.md
├── css/
│   ├── style.css
│   ├── imgs/
│   │   ├── main-logo.png
│   │   ├── header.jpg
│   │   ├── hourglass.svg
│   │   ├── instagram-logo.png
│   │   ├── facebook-logo.png
│   │   └── x-logo.png
│   └── variants/
│       ├── blue.css                 # Active theme
│       ├── light-blue.css
│       ├── violet.css
│       ├── teal.css
│       ├── emerald-glass.css
│       ├── cyan.css
│       ├── amber.css
│       ├── gold.css
│       ├── orange.css
│       ├── burnt-orange.css
│       ├── terracotta.css
│       ├── red.css
│       ├── pink.css
│       ├── purple.css
│       ├── sage.css
│       ├── forest.css
│       ├── slate.css
│       ├── gray.css
│       ├── sand.css
│       └── tan.css
└── js/
    ├── script.js
    ├── form.js
    ├── notify-me.js
    ├── mail.js
    └── whatsapp.js
```

---

## Quick Start

### 1. Open locally

Open `index.html` directly in a browser for the basic UI preview.

For Google Sheets testing, serve the project through a local HTTP server because browser cross-origin and `file://` behavior can block `fetch`:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

### 2. Configure the countdown

Edit the configurable date values at the top of `js/script.js`:

```js
const year = 2027;
const month = 0; // 0 = January, 11 = December
const day = 1;
const hour = 0;
const minute = 0;
const second = 0;
```

### 3. Choose a backend

Only one backend script should be loaded in `index.html` at a time:

```html
<!-- Google Sheets (active by default) -->
<script src="./js/notify-me.js" defer></script>

<!-- WhatsApp -->
<!-- <script src="./js/whatsapp.js" defer></script> -->

<!-- Email (mailto:) -->
<!-- <script src="./js/mail.js" defer></script> -->
```

`js/form.js` must always remain loaded. It injects the base form and handles modal and validation behavior.

### 4. Pick a color theme

The active theme in `index.html` is:

```html
<link rel="stylesheet" type="text/css" href="./css/variants/blue.css">
```

Replace `blue.css` with another file from `css/variants/`, for example:

- `light-blue.css`
- `violet.css`
- `emerald-glass.css`
- `teal.css`
- `amber.css`
- `gold.css`
- `orange.css`
- `burnt-orange.css`
- `terracotta.css`
- `red.css`
- `pink.css`
- `purple.css`
- `sage.css`
- `forest.css`
- `slate.css`
- `gray.css`
- `sand.css`
- `tan.css`
- `cyan.css`

### 5. Customize branding

Each theme defines a `:root` block. You can change its variables or copy a theme into a new file:

```css
:root {
  --primary-color: #0B1D3A;
  --primary-color-glass: rgba(11, 29, 58, 0.5);
  --secundary-color: rgba(59, 130, 246, 0.18);
  --secondary-color-glass: rgba(37, 99, 235, 0.18);
  --tertiary-color: #3B82F6;
  --quaternary-color: #1E3A5F;

  --font-color: #F0F4F8;
  --font-color-secundary: #D4E4F7;
  --text-font-primary: "Inter", sans-serif;
  --text-font-secondary: "Plus Jakarta Sans", sans-serif;

  --main-logo: url("./imgs/main-logo.png");
  --header-img: url("./imgs/header.jpg");
  --hourglass: url("./imgs/hourglass.svg");
  --Instagram: url("./imgs/instagram-logo.png");
  --Facebook: url("./imgs/facebook-logo.png");
  --X: url("./imgs/x-logo.png");
}
```

The `main-logo.png`, `header.jpg`, `hourglass.svg`, and social icon assets are located in `css/imgs/`.

---

## JavaScript Architecture

### `script.js` — Countdown and hero behavior

- Runs every second with `setInterval`.
- Updates `#days`, `#hours`, `#minutes`, and `#seconds`.
- Hides or shows `#hero` while scrolling through a `requestAnimationFrame`-based listener.

### `form.js` — Modal form controller

- Injects the form HTML into `#formOverlay`.
- Handles open/close behavior, Escape, backdrop clicks, focus restoration, character counting, and validation.
- Exposes the injected `formWhatsapp` form to backend scripts.

### Backend scripts

| Script | Method | Configuration |
|--------|--------|---------------|
| `notify-me.js` | Google Apps Script `fetch` with `FormData` | Replace `scriptURL` with the deployed Web App `/exec` URL |
| `whatsapp.js` | `window.open('https://wa.me/...')` | Edit `telefono`, `website`, and the message template |
| `mail.js` | `window.location.href = 'mailto:...'` | Edit `to`, `subject`, `body`, and `website` |

Only one backend should be active to avoid multiple submit handlers modifying the same form.

---

## Google Sheets Backend

The complete setup guide is in `google_sheet_config.md`.

1. Copy the Google Sheets template for the project and open it in Google Drive.
2. Make sure the sheet tab name matches `<input type="hidden" name="sheet_name" value="Hoja 1" />` in the generated form. The default is `Hoja 1`.
3. Set the first column header in row 1 to `Email`.
4. Open **Extensions → Apps Script** and run `initialSetup`.
5. Authorize the script.
6. Deploy through **Deploy → New deployment → Web app**.
7. Set **Execute as** to your account and **Who has access** to **Anyone**.
8. Copy the `/exec` Web App URL and replace `scriptURL` in `js/notify-me.js`:

```js
const scriptURL = 'https://script.google.com/macros/s/YOUR_ID/exec';
```

---

## Accessibility

- Semantic HTML5 elements.
- `lang="en"` on `<html>`.
- Focus-visible outlines on interactive elements.
- ARIA labels on icon-only controls.
- `aria-live="polite"` feedback for form status.
- Escape and backdrop handling for the modal.
- Focus restoration to the notification button.
- Reduced-motion CSS support.
- Touch-friendly sizing in the mobile layout.

---

## Responsive Breakpoints

| Breakpoint | Target | Key adjustments |
|------------|--------|-----------------|
| `<= 768px` | Tablets and mobile | Smaller base font, stacked footer, full-width buttons and form, adjusted hero spacing |
| `> 768px` | Desktop | Two-column footer layout and desktop container sizing |

Sizing uses `clamp()` and viewport units for fluid layout.

---

## Assets

| File | Purpose |
|------|---------|
| `css/imgs/header.jpg` | Hero background |
| `css/imgs/main-logo.png` | Main navigation and favicon logo |
| `css/imgs/hourglass.svg` | Animated countdown icon |
| `css/imgs/instagram-logo.png` | Instagram icon |
| `css/imgs/facebook-logo.png` | Facebook icon |
| `css/imgs/x-logo.png` | X/Twitter icon |

The main logo uses the filter and shadow defined in `css/style.css`.

---

## Deployment

This is a static project and needs no build step.

- **GitHub Pages:** Push to `main`, open repository **Settings → Pages**, and select the root folder.
- **Netlify / Vercel / Cloudflare Pages:** Connect the repository and use no build command with the project root as output.
- **Any static host:** Deploy the repository root with an HTTP server.

No backend server is required unless you add the Google Sheets integration.

---

## Customization Recipes

### Change countdown language

Edit the labels in `index.html` and the timer text in `js/script.js`.

### Add another backend

Create a new script under `js/`, attach a `submit` handler to `formWhatsapp`, and load only that backend after `form.js`.

### Swap a theme

Change the stylesheet href in `index.html`:

```html
<link rel="stylesheet" type="text/css" href="./css/variants/my-theme.css">
```

### Add analytics

Insert the analytics provider script into `index.html` before `</head>`.

---

## Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| Countdown appears negative or unchanged | Target date has passed or is invalid | Update the date values in `js/script.js` |
| Form does not open | `form.js` did not load or a script error occurred | Confirm the defer script is loaded and check the browser console |
| WhatsApp opens with the wrong number | Phone format is incorrect | Use country code and phone number without `+` or spaces |
| Google Sheets returns CORS or 403 | Deployment access is misconfigured | Redeploy with access set to **Anyone** |
| Google Sheets fails from `file://` | Cross-origin restrictions in the browser | Serve the project over localhost or a static host |
| Theme colors do not apply | Incorrect stylesheet path | Use `./css/variants/<theme>.css` |
| Backdrop filter is not visible | Unsupported browser or missing background | Use a supported browser and verify the hero background |
| Horizontal scrolling on mobile | Element or form is wider than the viewport | Inspect the `.container` and `.formulario` styles |

---

## License and Credits

**Copyright © 2026 Aether Draco (Peláez Yélamo, Juan David). All rights reserved.**

- Fonts: [Inter](https://fonts.google.com/specimen/Inter), [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), and [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) via Google Fonts.
- Social logos: Instagram, Facebook, and X brand assets used according to their respective brand guidelines.
- Licensed under Codester's Regular / Extended License terms.

---

## Support and Contact

- **Author:** Aether Draco (4ether_Draco)
- **Website:** [https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/](https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/)
- **Instagram:** [@aether_draco](https://www.instagram.com/aether_draco/)
- **Facebook:** [Aether Draco](https://www.facebook.com/profile.php?id=61592408288331)
- **X/Twitter:** [@4ether_Draco](https://x.com/)

For issues, use the troubleshooting section first. For Google Sheets setup, refer to `google_sheet_config.md`.

---

*Built with vanilla web technologies. No frameworks, no build steps, no bloat.*
