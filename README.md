# Logixa landing page

A static landing page for [Logixa](https://logixa.drawlead.com/), written in plain **HTML, CSS and JavaScript**. It has no framework and no build step.

## View it

- **Quickest:** double-click `index.html` to open it in your browser.
- **Local server** (needed to test on your phone over Wi-Fi), with Node installed:
  ```bash
  npm start          # http://localhost:3000
  ```

## Files

| Path | What |
|---|---|
| `index.html` | The whole page. Each section is marked with a `<!-- ===== Section ===== -->` comment. Edit text here. |
| `css/style.css` | All styles. Colours and fonts are variables at the top (`:root`), matching logixa.drawlead.com: Plus Jakarta Sans + Inter, navy `#062574` / `#01206F`, teal `#029785`. |
| `js/main.js` | Sticky header style, mobile menu, FAQ accordion, footer year. The page still works without JavaScript. |
| `images/` | Photos from Pexels (full size, plus `-1200` / `-800` copies for phones). `images/brand/` holds the logo, favicon and share image. |
| `scripts/` | Optional helpers: `serve.mjs` (local server), `prepare-photos.mjs` (crop/resize photos), `brand-assets.mjs` (logo, favicon, share image), `screenshots.mjs` and `console-check.mjs` (checks). |

## Icons

Icons are [Lucide](https://lucide.dev) SVGs in a sprite at the top of `index.html`. Use one with:

```html
<svg class="icon"><use href="#i-check"></use></svg>
```

To add an icon, copy its `<path>` elements from lucide.dev into a new `<symbol id="i-name" viewBox="0 0 24 24">` in the sprite.

## Notes

- The stats (24 roles, 9 employers, 6 colleges) are a snapshot from 11 Dec 2026. Update them in the hero section of `index.html`.
- The Open Graph share image uses a relative path. Once the site has a domain, change `og:image` to a full URL.
