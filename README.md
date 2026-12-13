# vyomeshiyengar.com

Personal portfolio built with Next.js and exported as a static site.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`).

## Where things live

- `data/projects.ts` – cards on the Work page
- `app/work/WorkPageClient.tsx` – card order (newest first)
- `data/projectVisuals.ts` – card and case study images
- `data/caseStudies.ts` – case study content
- `data/homepage.ts`, `components/landing/` – homepage
