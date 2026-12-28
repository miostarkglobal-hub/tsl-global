# TSL Global — Wall Art Frames Catalog

A fast, mobile-first static catalog website with no database, login, or payment gateway. Ready to host for free on Netlify, GitHub Pages, or Cloudflare Pages.

## Files You Edit Most
- `products.json` — All frame details, prices (in ₹), and categories.
- `images/` — All frame photos (replace the placeholder SVGs with your own `.jpg`/`.png`/`.webp` photos).
- `logo.jpg` — Your logo used in the header and as the browser tab favicon.
- `js/config.js` — Business name, tagline, WhatsApp-only number (`+91 84010 01707`), and call number (`+91 70432 87154`).

## How to Add a New Frame
1. Copy your photo into the `images/` folder (for example, `images/my-car.jpg`, ideally 4:5 portrait ratio).
2. Open `products.json` and add a new block inside `"products"`:
```json
{
  "code": "TSL-009",
  "name": "Porsche 911 GT3",
  "category": "Cars",
  "image": "images/my-car.jpg",
  "featured": false,
  "material": "Engineered Matte Wood & Shatterproof Acrylic",
  "colour": "Matte Black",
  "description": "High-contrast wall print ready to hang.",
  "tags": ["porsche", "gt3", "supercar"],
  "sizes": [
    { "label": "A4 (8×12″)", "price": 250 },
    { "label": "A3 (12×18″)", "price": 450 },
    { "label": "A2 (18×24″)", "price": 799 }
  ]
}
```
3. Save the file and re-upload / push your changes.

## How to Add a New Category
Just type a new category name on any product (for example, `"category": "Sports"`), and optionally add `"Sports"` to the `"categories"` list at the top of `products.json` to control its display order. The Home page tile and Catalog filter button appear automatically.

## Free Hosting Options
- **Netlify Drop:** Visit `https://app.netlify.com/drop` and drag the entire `tsl-global` folder onto the page.
- **GitHub Pages:** Upload the contents of `tsl-global` to a GitHub repo, then enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Cloudflare Pages:** Connect your GitHub repo or drag-and-drop upload the `tsl-global` folder in the Cloudflare dashboard.
