# Logixa landing page

The public landing page for [Logixa](https://logixa.drawlead.com/), built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and lucide-react.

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
| `app/page.tsx` | The page, composed of the sections below |
| `components/landing/` | One file per section, plus `ui.tsx` (shared pieces) and `previews.tsx` (HTML product previews) |
| `data/jobs.ts` | Job listings, copied from the live site on 11 Dec 2026. Swap for the jobs API when available. |
| `data/content.ts` | Section copy, the live stats, FAQs and footer links |
| `lib/links.ts` | Every link to the live app. Set `NEXT_PUBLIC_LOGIXA_URL` to change the host. `JOB_PARAMS` holds the `/jobs` query-parameter names. |
| `app/globals.css` | Design tokens: colours sampled from the logo, the type scale and breakpoints |
| `scripts/brand-assets.mjs` | Regenerates the transparent mark, favicon, apple icon and OG image from `public/brand/logixa-logo.png` |
| `scripts/screenshots.mjs` | Takes full-page Playwright screenshots at 1440/1200/1024/768/390 and reports horizontal overflow |
| `RESEARCH.md` | Research notes, design decisions and open questions |

## Keep in mind

- **Stats** (24 roles, 9 employers, 6 colleges) and **listings** are a snapshot. Update `data/` or wire them to the API.
- The `q` and `location` query parameters on `/jobs` are assumptions; only `mode=REMOTE` is confirmed.
- Product previews use made-up data and are labelled "Sample data" on the page.
