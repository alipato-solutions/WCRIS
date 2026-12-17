# WCRIS demo: hand-off notes

## Revision 1 (2026-12-17): owner request, premium multi-page site

Plan: [_proposals/revision-1-plan.md](_proposals/revision-1-plan.md) (approved "Go"; build of all pages approved after the Home + model mock).

| # | Request | Done |
|---|---|---|
| A1–A2 | High-end corporate look, keep original content | New type scale, numbered sections, dark engineering-grid sections, original palette and Inter kept |
| A3 | Multi-page | 11 pages: Home, Fleet, 4 model pages, Infrastructure, TCO & Financing, Case Studies, Company, Contact; Fleet dropdown menu |
| A4–A6 | Motion, transitions, hovers, graphics | GSAP + Lenis motion library, page-to-page view transitions with photo morph, SVG corridor map, spec bars, live cost chart (see DESIGN.md → Motion) |
| A7 | Graphic resources | One stock photo added (solar array, Unsplash); everything else is drawn in SVG/CSS |
| A8 | Don't stray from the original | Only page titles, menu/button labels and section numbers are new; recheck confirmed |
| B1–B8 | Phone header overflow, shared layout, test-drive deep links, footer sitemap, noindex, docs | All done |
| D1–D3 | Card-to-page morph, big key specs, dark spotlight plan cards | All done |

Designer's review fixes: blank buttons (reset specificity), see-through coverflow cards, marquee Pause overlap, two invented headings replaced with original wording, duplicate Company photo.
Recheck fixes: see QA-REPORT.md → Revision 1.

**Mock brand (owner, 2026-12-17):** "Your Company Name" replaced with Luntian Electric Mobility, new SVG leaf-and-bolt logo and favicon (`public/favicon.svg`); emails moved to the mock domain luntianmobility.ph.

**Still waiting on the client:** real brand name and logo, real contacts, offices, prices and case studies (all still the original sample content).

**Not site changes:** none.

**Browser note:** page transitions animate in Chrome, Edge and Safari 18.2+; Firefox navigates normally.

## Sample content to replace
Mock brand (Luntian Electric Mobility, logo, luntianmobility.ph emails), phone numbers, emails, addresses, people and quotes, model prices and specs, case-study figures. Photo sources for the original stock images were not recorded (see CREDITS.md).
