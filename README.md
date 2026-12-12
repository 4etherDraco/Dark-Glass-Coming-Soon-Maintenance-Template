# Aether Draco — Under Maintenance / Coming Soon Template

A modern, dark-mode maintenance and coming-soon landing page template built with semantic HTML5, CSS3 custom properties, and vanilla JavaScript. Designed for agencies, freelancers, startups, and personal brands, featuring a live countdown timer, an animated hourglass indicator, social media links, and a direct WhatsApp contact modal.


## Features

- **Modern Dark UI & Glassmorphism:** Clean layout with customizable color variables and translucent card styling.
- **Live Countdown Timer:** Real-time countdown displaying remaining days, hours, minutes, and seconds.
- **WhatsApp Direct Contact Modal:** Interactive contact form with live character counter (`0/1000`), validation feedback, keyboard (`Escape`) and backdrop close support, and automatic `wa.me` link generation.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Zero Dependencies:** Built with pure HTML, CSS, and JavaScript—no frameworks or build tools required.

---

## Project Structure

```text
├── Index.html          # Main HTML structure, branding, social links, and contact modal
├── css/
│   ├── style.css       # Theme CSS variables, layout, glassmorphism styles, and media queries
│   └── imgs/           # Brand logos, social icons, background image, and hourglass SVG
└── js/
    ├── script.js       # Countdown timer logic and hero scroll/visibility behavior
    └── whatsapp.js     # Modal controls, form validation, character counter, and WhatsApp redirect
```

---

## Customization Guide (What You Should Edit)

Before publishing or deploying this template, update the following settings to match your brand, schedule, and contact details.

### 1. Countdown Target Date & Time (`js/script.js`)
Open `js/script.js` and edit the target launch date variables at the top of the file:

```javascript
const year = 2027;
const month = 0; // Month is 0-indexed: 0 = January, 11 = December
const day = 1;
const hour = 0;
const minute = 0;
const second = 0;
```

### 2. WhatsApp Phone Number & Message Template (`js/whatsapp.js`)
Open `js/whatsapp.js` and locate the marked `EDIT THIS` section inside the form submit listener. Replace the placeholder phone number with your full international number (country code + phone number, without `+`, spaces, or dashes) and customize the pre-filled message if needed:

```javascript
// Replace with your country code + phone number without + or spaces.
// Example: +58 4128494573 -> "584128494573"
const telefono = "YOUR_PHONE_NUMBER";
const texto = `Hi, I'm *${nombreVal}*.\nI'm writing from the website:\n${mensajeVal}`;
```

### 3. Colors, Fonts & Background Assets (`css/style.css`)
Most of the visual styling is controlled from the `:root` block at the top of `css/style.css`:

- **Color Scheme:** Edit `--primary-color`, `--primary-color-glass`, `--secundary-color`, `--secondary-color-glass`, `--tertiary-color`, `--quaternary-color`, `--font-color`, and `--font-color-secundary` to match your brand palette.
- **Typography:** Update `--text-font-primary` and `--text-font-secondary`. If you switch to a different Google Font, remember to update the `<link>` in `<head>` inside `Index.html`.
- **Background & Hourglass Icon:** Update `--header-img` and `--hourglass` in `:root`, or replace the image files directly inside `css/imgs/`.

### 4. Brand Content, Metadata & Social Links (`Index.html`)
Open `Index.html` and update the visible text, metadata, and links:

- **Browser Title & Favicon:** Update `<title>` and `<link rel="icon" href="./css/imgs/Logo-Empresa.png">` inside `<head>`.
- **Logo & Social Media Links:** Replace the default logo (`./css/imgs/Logo-Principal.png`) and update the social URLs (`Instagram`, `#Facebook`, `#X`) in both the top navigation bar and the footer.
- **Hero Headlines & CTA:** Edit the main title (`<h1>Aether Draco</h1>`), status message (`<h2>This page is being updated</h2>`), and button label (`Notify me`).
- **Contact Modal Copy:** Customize the modal eyebrow, title, subtitle, placeholders, and helper text inside `#formOverlay`.
- **About Us & Copyright:** Update the brand description inside `#Nosotros` and the copyright notice in `#copy`.

---

## Installation & Usage

1. Extract the template files and keep the folder structure intact (`Index.html`, `css/`, and `js/`).
2. Complete the edits listed in the **Customization Guide** above.
3. Upload the files to your web hosting server or open `Index.html` directly in any modern browser to preview your changes.

---

## Browser Compatibility

Compatible with all modern browsers, including Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, and Opera.

---

## Credits & License

- **Author:** Aether Draco (Peláez Yélamo, Juan David)
- **Fonts:** Google Fonts (`Inter`, `Pixelify Sans`, `Press Start 2P`)
- **Purchase:** [Buy a valid license or template from Codester](https://www.codester.com/items/78755/dark-glass-coming-soon-html-template?ref=juandavidpelezylamo)
- **License:** [Proprietary License — LICENSE.MD](LICENSE.MD). Redistribution, resale, sublicensing, public source publication, and reuse as part of reusable codebases or templates are prohibited without written permission.
