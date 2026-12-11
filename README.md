# Logixa landing page

A static landing page for [Logixa](https://logixa.drawlead.com/). It explains what the platform is, who it's for, how each group uses it, its benefits, how it works, its features, the team and an FAQ. It's built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and lucide-react.

All buttons and links jump to sections on the page; nothing links out to the live app.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

| Path | What |
|---|---|
| `app/page.tsx` | Page order: Hero → What is Logixa → Benefits → Who it's for → How it works → Features → About → FAQ → CTA → Contact |
| `data/content.ts` | All the copy: hero, stats, benefits, audiences, steps, features, about, FAQs, contact and footer. Edit text here. |
| `components/landing/` | `Hero`, `Sections` (most sections), `Faq`, `Nav`, `Footer`, `AnnouncementBar`, `Logo`, and shared pieces in `ui.tsx` |
| `app/globals.css` | Design tokens copied from the live site: Plus Jakarta Sans and Inter, navy `#062574` / `#01206F`, teal `#029785`, page background `#EFF1F6`, 1rem radius |
| `scripts/brand-assets.mjs` | Regenerates the transparent mark, favicon, apple icon and OG image from `public/brand/logixa-logo.png` |
| `scripts/screenshots.mjs` | Takes full-page screenshots at 1440/1200/1024/768/390 and reports horizontal overflow |

The stats (24 roles, 9 employers, 6 colleges) are a snapshot from 11 Dec 2026. Update them in `data/content.ts`.
