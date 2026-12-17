# WCRIS demo: QA report

## Revision 1 (2026-12-17)

Independent recheck (read-only sub-agent, live dev server, all 11 pages):
- Real facts: PASS. Every number, price, contact, place and quote matches the original one-page version; the TCO formula is unchanged. New text is limited to UI labels.
- Photos: PASS. No broken images; new photo credited in CREDITS.md.
- AI-looking design: minor FAIL → fixed (CTA band photo repeated on every page; now a different original photo per page).
- Design match vs `_proposals/revision-1-plan.md`: mostly PASS → fixed (Recommended plan first on phones).
- Motion and hovers: PASS. No JS errors, no sideways overflow at 375/1440, view transitions fire, reduced-motion path works.

Fixed after the recheck (round 1):
1. Network map: labels moved clear of nodes and routes; hub label below the hub.
2. Closing CTA band uses a different original photo on each page.
3. Solar band framed inside the page width (no more soft 1200px photo stretched to 1440+).
4. Tap targets: hero dots, coverflow dots and marquee Pause now 44px tall.
5. `.plan.featured` ordered first below 960px.
6. `:focus-visible` / `:focus-within` added to every hover-only effect.
7. Model-page charge bar now reads "longer bar = faster".

Not done, on purpose: odometer on the TCO calculator results (the figures change live as sliders move; a count-up would fight that). DESIGN.md lists the odometer only for static stats.

Own checks: `astro build` OK · 16 captures 0px overflow · scan.mjs no hits · all internal links 200 · calculator, `?model=` prefill, booking submit and enquiry dialog work (test record deleted) · no console errors.
