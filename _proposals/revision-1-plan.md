# WCRIS demo: Revision 1 plan (2026-12-17)

**Source of the request:** the owner, in chat (2026-12-17), not a client chat. Main points: make it look like a high-end corporate site, split it into several pages, add more motion, smooth transitions, hovers and graphics, keep to the current page's content.

**Starting point:** one long page (`src/pages/index.astro`, 898 lines; `src/data/catalog.ts`; `src/styles/site.css`). It was not made with `create-demo-webpage`, so there is no DESIGN.md, PRODUCT.md or HANDOFF-NOTES.md yet. The locked design for this revision is what the page uses today: Inter, deep forest greens (`--forest-deep #091e17`, `--forest #0e3024`), accent green `#147a52` / `#34d399`, white and cool-grey surfaces, pill buttons, rounded photo cards.

**Problems found on the current page:** at 375px the header's "Request Proposal" button and menu icon push the page to 416px wide, so the phone header is cut off. The hero carousel swaps photos with no transition and doesn't play on its own. Apart from the native `<details>` accordions, nothing on the page animates.

---

## Part A: what the owner asked

| # | Owner said (short) | What it means | Where | Kind | Planned change |
|---|---|---|---|---|---|
| A1 | "more like a high end … corporate page … as expensive as possible" | It looks like a good template. It should look like a premium automotive or energy brand. | Whole site, `site.css` | layout | **Quiet-luxury corporate look**, same colours and font: larger display headings (up to about 88px at 1440, 600 weight, tighter `-0.04em` tracking, green `<em>` accent kept); more space (section padding about 160px desktop / 88px phone); hairline 1px dividers instead of heavy card boxes; numbered section markers ("01 / Fleet"); full-bleed photo bands between sections; dark forest sections with a faint engineering-grid pattern and a soft green glow. Phone: the same moves at a smaller scale, one column, 44px tap targets. |
| A2 | "create multi pages" | Split the long page into a site with a menu | `src/pages/*`, new `src/layouts/Site.astro` | new section(s) | **Pages:** `/` Home · `/fleet` Fleet · `/fleet/eshuttle-22`, `/fleet/metro-18`, `/fleet/executive-16`, `/fleet/campus-12` (one page per model) · `/infrastructure` Charging & Infrastructure · `/tco-financing` TCO & Financing · `/case-studies` · `/company` (overview, stats, offices, FAQ) · `/contact` (test drive booking + enquiry). **Menu:** Fleet (dropdown with the 4 models), Infrastructure, TCO & Financing, Case Studies, Company, plus a "Book a Test Drive" button. Phone: full-screen menu that opens with a circle reveal, with the model list folded under Fleet. |
| A3 | "add some demo content, but don't stray from the original source" | Fill the new pages with content, without inventing facts | Model pages, page intros | copy | **Model pages** use only what's already in `catalog.ts` for that model: summary, 4 highlights, 7 specs, price, lease, photo. They add a spec-bar graphic and a "compare with the other 3" strip built from the same table. **Each page opens** with a short intro taken from the current section text (for example, Infrastructure opens with "Vehicles, Chargers & Single-Vendor SLAs."). No new numbers, names, places or claims. |
| A4 | "more transition, smooth transition" | Smooth movement between pages and while scrolling | Layout, `site.js` | motion | **Page transitions** with Astro View Transitions (`<ClientRouter />`): the old page fades and lifts away and the new one rises in (about 450ms). A fleet card's photo **morphs into the model page's hero** (`transition:name`). **Smooth scroll** with Lenis (library `smooth.ts`). Reduced motion turns all of it off. |
| A5 | "animation, hover effects" | Motion on scroll and on hover everywhere | All pages | motion | Base on every page: Hero intro (`data-intro-*`), Scroll reveal (`data-reveal`), Word reveal (`data-split`) on headings, Hide-on-scroll header, Progress bar. **Hovers:** photos zoom slowly inside their frames (`.frame`), cards lift with a green hairline glow (`.lift`), a light sweeps across the main buttons (`.btn-sweep`), link underlines slide in (`.tlink`), arrows nudge, nav items get a sliding underline, and the Fleet dropdown fades and drops in. A `:focus-visible` style matches each hover. |
| A6 | "more graphics" | Drawn graphics, not only photos | Home, Infrastructure, TCO, model pages | motion / layout | **1. Corridor map** (SVG, Line draw `data-draw` + `data-draw-pop`): a route drawn through the places the page already names (Hermosa–Bataan, Clark–Pampanga, BGC, Makati, Cavite, Sta. Rosa–Laguna). **2. Energy-flow diagram** (SVG, built in code): Solar → ESS → Mobile charger → Pilot hubs → App, with current pulsing along the lines; it sits above the client's own diagram image, which stays in the lightbox. **3. Spec bars** on model pages (range, battery, seats, charge time, scaled against the largest model). **4. Live TCO chart:** diesel and EV yearly cost bars that move with the calculator sliders. **5.** A faint grid pattern and glow on dark sections, plus a pulsing "charging" dot on the hero place label. |
| A7 | "find some resources for graphics, or add some animations" | Use outside assets where they help | Infrastructure page | photo/video | Use the library photo `_library/images/industrial-engineering/solution-solar-array.jpg` (free, already vetted) for the Cavite Solar & ESS band, credited. All other graphics are drawn in SVG/CSS, so nothing is AI-made or paid. Animations are copied from `_library/animations` (GSAP + Lenis, which get added to `package.json`). |
| A8 | "use only the content inside the current page" | Rule for the whole revision | All | word rule | All copy is reused or shortened from the current page. Only page titles, menu labels, button labels ("View E-Shuttle 22") and section numbers are new. |

### Motion picks (4–7 rule; mood: trusted corporate + automotive)
1. **Odometer** (`data-odometer`): stats band (140+, 210 km, ₱1.8M, 98.4%) and TCO results.
2. **Line draw (SVG)** (`data-draw`): corridor map, energy-flow lines, section-number underlines.
3. **Zoom-out band** (`data-zoom-out`): the single scene transition on the site, on Home after the hero (fleet-hub photo).
4. **Carousel: coverflow** (`data-carousel="coverflow"`): the 4 models on Home ("car models" is its listed fit).
5. **Scroll timeline** (`ol[data-timeline]`): Four-Phase Fleet Onboarding.
6. **Clip reveal** (`data-clip`): big photos on each page.
7. **Glow border** (`.glow-border`): the "Recommended" Green Fleet Financing plan only.

Hero: **Carousel: fade** with a slow Ken Burns zoom and autoplay every 7s. A progress line shows the timing, and the carousel pauses on hover or focus. That makes two carousel types, which is within the limit. The sector list becomes a **Polite marquee** with a Pause button, the trust-first-safe kind. No loud effects (scramble, skew, image trail).

---

## Part B: what I'm reading into it

| # | Follows from | Planned change |
|---|---|---|
| B1 | A1 (bug) | Fix the phone header overflow: the button folds into the menu below 740px, and the bar fits at 375px. |
| B2 | A4 | Hero carousel: crossfade plus autoplay (as above). The pause and the arrows stay keyboard-accessible. |
| B3 | A2 | One shared `Site.astro` layout (top bar, header, footer, enquiry dialog, lightbox), so every page matches. Each page gets its own `<title>` and description. |
| B4 | A2 | "Book Test Drive" buttons everywhere link to `/contact#test-drive`. The "Inspect datasheet" pop-up is replaced by links to the model pages, and the model page's "Book a test drive" button pre-selects that model in the form (`?model=`). The enquiry dialog and `/api/enquiries` keep working from every page. |
| B5 | A2 | The footer becomes a sitemap of the new pages and models. "Back to top" uses smooth scroll. |
| B6 | Hard rule | Add `<meta name="robots" content="noindex">` to every page, since it's a demo (see C3). |
| B7 | Skill records | Create `DESIGN.md` (tokens, page list, motion picks), `PRODUCT.md` and `HANDOFF-NOTES.md` (Revision 1), so later revisions have a locked design. |
| B8 | A4 | Scripts re-run after each page change (`astro:page-load`), so the calculator, forms, carousels and motion keep working after navigating. |

---

## Part C: questions and gaps

| # | Question | My recommendation |
|---|---|---|
| C1 | The page shows **"YOUR LOGO / YOUR COMPANY NAME"** and `fleet@yourcompany.ph`. Should it say **WCRIS**, or is it a deliberate white-label mockup? | Keep it as is. I won't invent a name, logo or email. If you send the real name and logo, I'll swap them in everywhere. |
| C2 | Phone numbers, addresses, people and quotes are sample content on the current page. | Keep them word for word. They'll be listed as "sample content to replace" in the hand-off notes. |
| C3 | Add `noindex`? The current page doesn't have it. | Yes, until the client approves and you launch. |
| C4 | Is the page list in A2 right? 8 pages + 4 model pages. A leaner option is Home, Fleet (+ models), Infrastructure, TCO & Financing, Contact, with Case Studies and Company folded into Home. | The full list. It reads as a bigger corporate site, which is the point. |
| C5 | **Mock first?** There's no design canvas for this client. | Yes, a lighter version: I build **Home + one model page** first, send you 1440 and 375 screenshots (⏸ STOP 2), then roll the same look out to the other pages. |

---

## Part D: designer's notes

| # | Note |
|---|---|
| D1 | **Signature moment: card-to-page morph.** Clicking a fleet card makes its photo grow into the model page's full-width hero while the rest cross-fades. It's the one transition people will remember. Phone: same morph. Browsers without View Transitions get a plain fade. |
| D2 | **Big specs as type.** The model page hero puts the 3 key numbers huge and light (for example "210 km · 105 kWh · 22 seats") beside the photo, counting up once with Odometer. Phone: a 3-column row under the photo. |
| D3 | **Dark "spotlight" plan cards.** The financing cards become dark forest panels, with a soft cursor-following highlight on desktop (Cursor spotlight, ≤8% white). Phone: no spotlight; the cards stack with the Recommended one first. |

---

⏸ STOP 1: Please read the plan. Reply "go" to apply all of it, or tell me what to change: e.g. "skip A7", "C1: use WCRIS", "C4: lean version", "D3 no", "no mock". I won't change anything until you say go.
