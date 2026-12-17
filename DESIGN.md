# WCRIS demo: design (locked)

Written at Revision 1 (2026-12-17) from the shipped site. Later revisions work inside these tokens, classes and motion picks; change this file only for an approved plan row.

**Look:** quiet-luxury corporate automotive / energy. Deep forest greens, one green accent, white and cool-grey surfaces, big tight display type, hairline dividers, rounded photo cards, dark "engineering grid" sections with a soft green glow.

## Tokens (`src/styles/wcris.css` :root)
- Colours: `--forest-deep #091e17` (dark sections, footer), `--forest #0e3024`, `--forest-2 #12392b`, `--accent #147a52` (buttons, accents on light), `--accent-hover #106342`, `--accent-light #34d399` (accents on dark), `--ink #0f1f1b`, `--paper #fff`, `--surface #f4f7f8`, `--surface-alt #edf2f3`, `--border #dce3e6`, `--border-strong #c5d0d4`, `--muted #52635e`, `--on-dark-muted #a9bdb5`, `--line-dark` (white 10%).
- Type: **Inter** only (300 for big numbers, 400 body, 500–600 headings, 700 brand). Original brand face, kept on purpose. `--fs-hero` clamp 44→100px, `--fs-h2` clamp 34→68px, tracking −0.035 to −0.055em on display sizes. Headings put the second line in `<em>` (green).
- Space: `--sec` clamp 88→160px section padding; `.wrap` max 1360px with 20–56px gutters.
- Radii: media/cards 22px, big panels 26–32px, controls pill (999px).

## Brand
Mock brand **Luntian Electric Mobility**: 42px rounded tile (green gradient #1c9c69 → #0b4a33) with a white leaf outline and a mint (#6ee7b7) charge-bolt vein; wordmark "Luntian" Inter 600, −0.035em, "ELECTRIC MOBILITY" 8.5px tracked 0.24em. Mark tilts −8° on hover. Same mark is the favicon.

## Section grammar
- `.sec` (white), `.sec.surface` (grey), `.on-dark` (forest) + `.grid-bg` + `.glow` for dark sections. Never two dark sections in a row except hero → sectors strip.
- Every section opens with `<Eyebrow num="0n" label="…">` (number, growing line, label), then an `.h2` with `data-split`, and usually `.split-2` (heading left, `.lead` right).
- Inner pages open with `<PageHero>` (dark, faded photo, crumbs, two-line title). Every page except Contact ends with `<CtaBand>`.
- Buttons: `.btn .btn-primary .btn-sweep` (main), `.btn-ghost` (on dark), `.btn-dark` (on light). Links: `.tlink`.

## Pages
`/` Home · `/fleet` · `/fleet/[key]` (eshuttle-22, metro-18, executive-16, campus-12) · `/infrastructure` · `/tco-financing` · `/case-studies` · `/company` (overview, numbers, offices, FAQ) · `/contact` (test-drive booking, offices). Menu: Fleet (dropdown of 4 models) · Infrastructure · TCO & Financing · Case Studies · Company · "Book a Test Drive" button.

## Motion (library `src/motion`, markers)
Base on every page: Hero intro (`data-intro-lines`, `data-intro`), Scroll reveal (`data-reveal`), Word reveal (`data-split`), Line grow (`data-grow` in eyebrows), hovers.css, Hide-on-scroll header (`data-hide-on-scroll`), Progress bar (`data-progress`), Lenis smooth scroll.
Picks:
1. **Odometer** (`data-odometer`): stats on Home/Company, key specs on model pages, 62% on Home.
2. **Line draw (SVG)** (`data-draw`, `data-draw-pop`): `NetworkMap` (Home, Infrastructure); a dashed "current" flows after drawing (`.netmap.is-live`).
3. **Zoom-out band** (`data-zoom-out`): Home only, after the overview. The site's one scene transition.
4. **Carousel: coverflow**: Home fleet row. **Carousel: fade** (7s, segmented progress dots): Home hero.
5. **Scroll timeline** (`ol[data-timeline]`): Infrastructure four phases.
6. **Clip reveal** (`data-clip`): large photos on inner pages and Home case tiles.
7. **Glow border** (`.glow-border`): the Recommended financing plan only. **Cursor spotlight** (`data-spotlight`): calculator results and plan cards (≤7% white).
Also: Polite marquee (sectors, with Pause), Parallax on CTA and solar band photos, spec bars (`data-bar`, own script) on model pages, live diesel-vs-EV chart in the calculator.
Page transitions: native cross-document View Transitions (`@view-transition`), header pinned (`view-transition-name: site-header`), model photos morph between cards and model hero (`view-transition-name: model-<key>`). Chrome/Edge/Safari 18.2+; Firefox navigates normally.
All of it is off under `prefers-reduced-motion` (carousels still work, no autoplay).
