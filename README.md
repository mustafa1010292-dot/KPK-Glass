# KPK Glass — Website

A premium, glassmorphism-styled static website for **KPK Glass**, a glass and mirror fabrication studio in Islamabad, Pakistan (LED mirrors, frosting glass, stained glass, texture glass, cutwork glass).

Everything lives in a single flat folder — no subfolders — so it can be uploaded directly to **GitHub Pages** or any static host.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero slider, services teaser, gallery, CTA |
| `about.html` | Company story, mission/vision, values |
| `services.html` | Full detail for all 5 services with features & applications |
| `products.html` | Product/gallery showcase |
| `contact.html` | Contact form, map embed, business info |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms & Conditions |
| `404.html` | Custom error page |

## Stylesheets

- `colors.css` — CSS variable design tokens (palette)
- `style.css` — base styles, layout, components
- `responsive.css` — mobile/tablet media queries
- `animation.css` — keyframes and motion effects

## Scripts

- `script.js` — sticky header, scroll-reveal, back-to-top, active nav state
- `slider.js` — homepage hero image slider
- `menu.js` — mobile navigation toggle
- `contact.js` — contact form validation + mailto submission

## Required Images (add these yourself, exact filenames)

Place these files in the same root folder before deploying:

- `logo.png` — business logo
- `hero.jpg` — homepage hero background
- `led-mirror.jpg`
- `frosting-glass.jpg`
- `stained-glass.jpg`
- `textured-glass.jpg`
- `cutwork-glass.jpg`
- `shop.jpg` — workshop/showroom photo
- `favicon.ico`

The site will render correctly in structure and style without them, but images will show as broken until added.

## Deploying to GitHub Pages

1. Create a new GitHub repository.
2. Upload every file from this project to the **root** of the repository (do not put them in a subfolder).
3. Add your image files (listed above) to the same root.
4. Go to **Settings → Pages**, set the source branch to `main` (or `master`) and folder to `/ (root)`.
5. Your site will be published at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- The contact form submits via a `mailto:` link (no backend required) — replace the address in `contact.js` with your preferred inbox if different from `info@kpkglass.com`.
- Update the Google Maps embed URL in `contact.html` if your exact coordinates change.
- Update `sitemap.xml` and canonical URLs across pages if you deploy under a different domain than `kpkglass.com`.
- WhatsApp button links to `https://wa.me/923105161394` — update if the number changes.

## Business Info

- **Name:** KPK Glass
- **Phone:** +92 310 5161394
- **Address:** I-9/2, I-9, Islamabad, Pakistan
