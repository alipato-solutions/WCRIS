# Luntian Electric Mobility

A Philippine EV shuttle concept site built with Astro. It includes an accessible fleet gallery, a manually controlled carousel and a route enquiry form.

## Run locally

Install dependencies with `npm ci`, then launch the development server with `npm run dev`.

## Production

Run `npm run build`, then `npm start`. Deploy the standalone Node server with the full `dist` directory and production dependencies. Set `HOST` and `PORT` as needed. The homepage is prerendered and the enquiry endpoint runs on the server.

Each successful submission creates a private JSON file in `.data/enquiries/`. Set `ENQUIRY_DIR` to a persistent directory outside the web root when deploying. Site operators can read submissions there.

## Editing

Pages are in `src/pages/` (Home, `fleet/` with one generated page per model, infrastructure, tco-financing, case-studies, company, contact). The shared header, menu, footer and dialogs are in `src/layouts/Site.astro`. Content data is in `src/data/catalog.ts` and `src/data/site.ts`, styles in `src/styles/wcris.css`, page behaviour in `src/scripts/app.ts`, and the motion library copy in `src/motion/`. Local images are in `public/images/` (credits in `CREDITS.md`). Design rules: `DESIGN.md`. Revision history: `HANDOFF-NOTES.md`.

Luntian is a concept brand. Service descriptions and proposed routes are illustrative. The opening landscape is AI-generated from the supplied shuttle reference. The vehicle and cabin photographs and charging concept diagram were supplied for this project.
