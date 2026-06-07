# MKR Trading Website

Multi-page business website built with Tailwind CSS v3 + Vanilla JS.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Services
- `exports.html` — Exports
- `faq.html` — FAQ
- `contact.html` — Contact

## Project Structure
```
mkr-trading/
├── index.html
├── about.html
├── services.html
├── exports.html
├── faq.html
├── contact.html
├── dist/
│   └── style.css        ← compiled Tailwind CSS (ready to use)
├── src/
│   ├── input.css        ← Tailwind source
│   └── *.html           ← source HTML files
├── tailwind.config.js
└── package.json
```

## How to Use in VS Code

### Option 1 — Just open and view (no install needed)
The `dist/style.css` is already compiled and included.
Just open any `.html` file with **Live Server** extension.

### Option 2 — Run Tailwind in watch mode (for editing)
1. Open terminal in VS Code
2. Run: `npm install`
3. Run: `npm run dev`
4. Edit HTML files — CSS rebuilds automatically

### To do a production build:
```
npm run build
```

## Update your details
Search and replace these placeholders:
- `info@mkrtrading.com` → your real email
- `+1 234 567 890` → your real phone/WhatsApp number  
- `https://wa.me/1234567890` → your WhatsApp link
- `Your City, Your Country` → your real location
