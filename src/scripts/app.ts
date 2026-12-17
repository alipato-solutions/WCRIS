import { initMotion } from '../motion/motion';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

const fleetMap: Record<string, any> = JSON.parse($('#wc-fleet')?.textContent || '{}');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: solid after the hero, mobile menu ---------- */
const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('is-solid', scrollY > 60);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const menu = $('[data-menu]');
const openBtn = $<HTMLButtonElement>('[data-menu-open]');
const closeBtn = $<HTMLButtonElement>('[data-menu-close]');
function setMenu(open: boolean) {
  if (!menu) return;
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('open'));
    document.documentElement.classList.add('menu-open');
    closeBtn?.focus();
  } else {
    menu.classList.remove('open');
    document.documentElement.classList.remove('menu-open');
    setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, reduced ? 0 : 600);
  }
  openBtn?.setAttribute('aria-expanded', String(open));
}
openBtn?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => { setMenu(false); openBtn?.focus(); });
$$('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); openBtn?.focus(); } });

/* ---------- Dialogs ---------- */
$$('.dialog-close').forEach((b) => b.addEventListener('click', () => b.closest('dialog')?.close()));
$$<HTMLDialogElement>('dialog').forEach((d) =>
  d.addEventListener('click', (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  }),
);

// Lightbox
const lightbox = $<HTMLDialogElement>('#lightbox-dialog');
$$('[data-lightbox]').forEach((t) =>
  t.addEventListener('click', () => {
    if (!lightbox) return;
    const img = document.createElement('img');
    img.src = t.dataset.lightbox || '';
    img.alt = t.dataset.lightboxTitle || '';
    $('#lightbox-frame')?.replaceChildren(img);
    $('#lightbox-title')!.textContent = t.dataset.lightboxTitle || '';
    $('#lightbox-caption')!.textContent = t.dataset.lightboxCaption || '';
    lightbox.showModal();
  }),
);

// Enquiry dialog
const enquiry = $<HTMLDialogElement>('#enquiry');
const form = $<HTMLFormElement>('#enquiry-form');
const status = $('#form-status');
$$('[data-inquire]').forEach((b) =>
  b.addEventListener('click', () => {
    if (!enquiry || !form || !status) return;
    setMenu(false);
    if (form.hidden) form.reset();
    form.hidden = false;
    status.textContent = '';
    const svc = form.elements.namedItem('service') as HTMLSelectElement | null;
    if (svc && b.dataset.service && [...svc.options].some((o) => o.value === b.dataset.service)) svc.value = b.dataset.service;
    const size = form.elements.namedItem('fleet_size') as HTMLSelectElement | null;
    if (size && b.dataset.fleetBucket) size.value = b.dataset.fleetBucket;
    const route = form.elements.namedItem('route') as HTMLTextAreaElement | null;
    if (route && b.dataset.prefill) route.value = b.dataset.prefill;
    enquiry.showModal();
  }),
);
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  if (submit.disabled || !status) return;
  submit.disabled = true;
  status.textContent = '';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
    const out = await res.json();
    if (!res.ok) throw new Error(out.message || 'Please try again in a moment.');
    status.textContent = 'Thank you. Our fleet advisory team has received your enquiry and will respond within 1 business day.';
    form.hidden = true;
  } catch (err: any) {
    status.textContent = err?.message || 'Could not send your enquiry. Please try again.';
  } finally {
    submit.disabled = false;
  }
});

/* ---------- Spec bars: fill to --v when they enter ---------- */
const bars = $$('[data-bar]');
if (bars.length) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.4 });
  bars.forEach((b) => io.observe(b));
}

/* ---------- Network map: current starts flowing once the routes have drawn ---------- */
$$('.netmap').forEach((map) => {
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return;
    io.disconnect();
    setTimeout(() => map.classList.add('is-live'), reduced ? 0 : 1600);
  }, { threshold: 0.3 });
  io.observe(map);
});

/* ---------- TCO calculator (TCO & Financing page) ---------- */
const units = $<HTMLInputElement>('#calc-units');
const km = $<HTMLInputElement>('#calc-km');
const kwh = $<HTMLInputElement>('#calc-kwh');
if (units && km && kwh) {
  const php = (n: number) => '₱' + Math.round(n).toLocaleString('en-PH');
  const cta = $('#calc-inquire-btn');
  const update = () => {
    const u = Number(units.value), d = Number(km.value), r = Number(kwh.value);
    const totalKm = d * 300 * u;
    const liters = totalKm / 5.2;
    const diesel = liters * 62 + u * 145000;
    const ev = totalKm * 0.52 * r + u * 78000;
    const save = Math.max(0, diesel - ev);
    const five = save * 5;
    $('#out-units')!.textContent = `${u} ${u === 1 ? 'unit' : 'units'}`;
    $('#out-km')!.textContent = `${d} km / day`;
    $('#out-kwh')!.textContent = `₱${r.toFixed(2)} / kWh`;
    $('#res-annual')!.textContent = php(save);
    $('#res-five-year')!.textContent = five >= 1e6 ? `₱${(five / 1e6).toFixed(2)}M` : php(five);
    $('#res-diesel')!.textContent = `${Math.round(liters).toLocaleString('en-PH')} L`;
    $('#res-co2')!.textContent = `${((liters * 2.68) / 1000).toFixed(1)} tonnes`;
    // live diesel vs EV chart
    const max = Math.max(diesel, ev, 1);
    $('#chart-diesel')?.style.setProperty('--v', String(diesel / max));
    $('#chart-ev')?.style.setProperty('--v', String(ev / max));
    const dv = $('#chart-diesel-val'), evv = $('#chart-ev-val');
    if (dv) dv.textContent = php(diesel);
    if (evv) evv.textContent = php(ev);
    [units, km, kwh].forEach((i) => i.style.setProperty('--fill', `${((Number(i.value) - Number(i.min)) / (Number(i.max) - Number(i.min))) * 100}%`));
    if (cta) {
      cta.dataset.prefill = `Custom TCO enquiry: ${u} electric shuttles running ~${d} km/day at ₱${r.toFixed(2)}/kWh (est. ${php(save)}/yr savings).`;
      cta.dataset.fleetBucket = u <= 2 ? '1–2 units' : u <= 5 ? '3–5 units' : u <= 15 ? '6–15 units' : '16+ units';
    }
  };
  [units, km, kwh].forEach((i) => i.addEventListener('input', update));
  update();
}

/* ---------- Test drive form (Contact page) ---------- */
const tdForm = $<HTMLFormElement>('#test-drive-form');
const tdModel = $<HTMLSelectElement>('#td-model');
if (tdForm && tdModel) {
  const tdStatus = $('#test-drive-status')!;
  const img = $<HTMLImageElement>('#td-preview-img');
  const preview = () => {
    const key = tdModel.options[tdModel.selectedIndex]?.dataset.key;
    const set = (id: string, v: string) => { const el = $(id); if (el) el.textContent = v; };
    if (key === 'walkthrough') {
      if (img) { img.src = '/images/client-cabin.jpg'; img.alt = 'Live cabin walkthrough and fleet yard inspection'; }
      set('#td-preview-code', 'COMMISSIONING YARD · FULL WALKTHROUGH');
      set('#td-preview-name', 'Multi-Model Yard Inspection');
      set('#td-spec-seats', '12–22 seats'); set('#td-spec-range', '135–210 km'); set('#td-spec-battery', '48–105 kWh LFP');
      return;
    }
    const m = key ? fleetMap[key] : null;
    if (!m) return;
    if (img) { img.src = `/images/${m.photo}`; img.alt = m.alt; }
    set('#td-preview-code', `${m.code} · ${m.badge.toUpperCase()}`);
    set('#td-preview-name', m.name);
    set('#td-spec-seats', m.seats.split(' (')[0]);
    set('#td-spec-range', m.range.replace(' (A/C on)', ''));
    set('#td-spec-battery', m.battery.split(' (')[0]);
  };
  const wanted = new URLSearchParams(location.search).get('model');
  if (wanted) {
    const opt = [...tdModel.options].find((o) => o.dataset.key === wanted);
    if (opt) tdModel.value = opt.value;
  }
  tdModel.addEventListener('change', preview);
  preview();
  const date = $<HTMLInputElement>('#td-date');
  if (date) date.min = new Date().toISOString().split('T')[0];

  tdForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(tdForm);
    const submit = tdForm.querySelector<HTMLButtonElement>('[type="submit"]')!;
    if (submit.disabled) return;
    submit.disabled = true;
    tdStatus.classList.remove('is-error');
    tdStatus.textContent = '';
    try {
      const res = await fetch(tdForm.action, { method: 'POST', body: data });
      const out = await res.json();
      if (!res.ok) throw new Error(out.message || 'Please check your booking details and try again.');
      tdForm.hidden = true;
      const msg = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = 'Booking Request Received — ';
      const text = document.createTextNode(
        `Your request for "${data.get('service')}" (${data.get('model')}) on ${data.get('preferred_date')} at ${data.get('visit_location')} has been logged. Our fleet engineer will confirm within 4 business hours.`,
      );
      const again = document.createElement('button');
      again.type = 'button';
      again.className = 'tlink';
      again.textContent = 'Schedule another test drive or unit inspection';
      again.addEventListener('click', () => { tdForm.reset(); tdForm.hidden = false; tdStatus.textContent = ''; preview(); });
      msg.append(strong, text, document.createElement('br'), again);
      tdStatus.replaceChildren(msg);
    } catch (err: any) {
      tdStatus.classList.add('is-error');
      tdStatus.textContent = err?.message || 'Could not submit your booking request. Please try again.';
    } finally {
      submit.disabled = false;
    }
  });
}

/* ---------- Motion ---------- */
initMotion({ headerOffset: 96 });
