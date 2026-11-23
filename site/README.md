# Magdy Jacob | Frontend Portfolio

Live website: https://magdy-frontend-portfolio.vercel.app/

The application lives in **site/**. Vercel uses `site` as its root directory, the Next.js preset and the free Hobby plan. The GitHub repository is private.

## Run locally

Requires Node.js 20.9 or newer.

```sh
cd site
npm ci
npm run dev
```

## Verify

```sh
cd site
npm run typecheck
npm run build
```

Next.js App Router, TypeScript, Tailwind CSS and Motion. Routes: `/` and `/about`. The gallery contains 17 website contributions, with filters and contribution notes. TechTrack appears separately as a team-training project. Motion respects the visitor's reduced-motion setting.

Screenshots are embedded as optimized WebP data in `site/components/images/`. Project records are in `site/components/work.ts`; the interface is in `site/components/Portfolio.tsx` and styling in `site/app/globals.css`.

## Project scope

Website implementation does not imply ownership of videos, artwork or other media displayed inside a linked project. Each project's notes distinguish known frontend work, templates, demo data and unverified functionality. Lovely Atelier is an AI-assisted demo; its card links to the public source because visitor access to the app is protected. Weather Cloud's live data and Marketing Flash's preview are not promised as working. Missing screenshots use an explicit text preview, not a fabricated image.

Project brands and media belong to their respective owners. No environment variables or server credentials are required for this portfolio. Do not commit secrets.
