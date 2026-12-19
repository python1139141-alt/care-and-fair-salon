# Care and Fair — Sample Website

Ladies hair & beauty salon, Old College Road, Mansehra.
Phone / WhatsApp: 0345 3080579

Next.js (App Router) + TypeScript, English only, fully responsive.
All salon content (name, services, prices, timings, FAQs) lives in ONE
editable file: `src/data/salon.ts`.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Before going final — placeholder checklist
Search `src/data/salon.ts` for `[PLACEHOLDER]` and confirm with the owner:
- [ ] Opening hours for every day
- [ ] Price and duration for each of the 8 services
- [ ] Owner name and a short owner/story paragraph (About page)
- [ ] Exact Google Maps pin link (currently a Maps search link)
- [ ] FAQ answers for hours and prices
- [ ] Salon photos, if the owner wants them added

## Deploy on GitHub Pages
The repo is `care-and-fair-salon` under `python1139141-alt`.
`.github/workflows/deploy.yml` builds a static export with
`NEXT_PUBLIC_BASE_PATH=/care-and-fair-salon` and deploys on every push to
`main`. One-time setup: repo Settings → Pages → Source: **GitHub Actions**.
Live URL: https://python1139141-alt.github.io/care-and-fair-salon/

Note: local dev runs at `/` as usual. A local production build made with
`NEXT_PUBLIC_BASE_PATH=/care-and-fair-salon` must be previewed under
`/care-and-fair-salon/` or assets will 404.
