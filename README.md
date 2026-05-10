# גליל סטודיו · Galil Studio

Mobile-first Hebrew (RTL) marketing site for **גליל סטודיו** — an architecture studio based in נוף הגליל.

## Stack

Pure static — no build step. Three files:

- `index.html` — semantic markup, schema.org `ProfessionalService` JSON-LD, open-graph tags.
- `styles.css` — editorial Mediterranean palette (bone / ink / terracotta), Frank Ruhl Libre + Assistant + Fraunces, mobile-first responsive grid, scroll-driven and entrance animations.
- `script.js` — sticky header, scroll progress bar, mobile nav, IntersectionObserver reveals, animated counters, hero 3D mouse-tilt, parallax images, smooth scroll, contact form → WhatsApp.

## Features

- RTL Hebrew throughout, `dir="rtl"`, `lang="he"`.
- Mobile-first, breakpoints at 720px and 1100px.
- Accessibility: skip link, ARIA labels, focus-visible, semantic landmarks, `prefers-reduced-motion` respected.
- SEO: meta description, OG/Twitter cards, canonical, schema.org JSON-LD, `robots.txt`, `sitemap.xml`.
- Floating WhatsApp action button (bottom-start), opens prefilled message on tap.
- Contact form serializes into a WhatsApp deep-link to `wa.me/972508276550`.
- Animations: typographic hero rise, SVG draw-in, marquee strip, counter, scroll reveals, image parallax, hero 3D tilt.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Contact

- Phone: 050-827-6550
- Location: נוף הגליל
