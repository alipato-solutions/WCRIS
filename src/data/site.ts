import { fleetModels } from './catalog';

/** Shared site facts. All values come from the original one-page demo (sample content until the client sends real details). */
export const site = {
  name: 'Luntian Electric Mobility',
  phone: '+63 (02) 8541-3820',
  email: 'fleet@luntianmobility.ph',
  compliance: 'EVIDA RA 11697 Compliant · Commercial EV Fleet Supplier',
  blurb:
    'Enterprise supplier of commercial electric shuttle mini buses, turnkey depot DC charging infrastructure, and SLA-backed fleet lifecycle support in the Philippines.',
};

export const nav = [
  {
    href: '/fleet',
    label: 'Fleet',
    children: fleetModels.map((m) => ({ href: `/fleet/${m.key}`, label: m.name, code: m.code, note: m.badge, photo: m.photo })),
  },
  { href: '/infrastructure', label: 'Infrastructure' },
  { href: '/tco-financing', label: 'TCO & Financing' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/company', label: 'Company' },
] as const;

export const footerPages = [
  { href: '/', label: 'Overview' },
  { href: '/fleet', label: 'Fleet Portfolio' },
  { href: '/infrastructure', label: 'Charging Infrastructure' },
  { href: '/tco-financing', label: 'TCO Estimator & Financing' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/company', label: 'Company & FAQ' },
  { href: '/contact', label: 'Book a Test Drive' },
];

/** Numbers parsed from the catalog strings, for the spec graphics. */
export function modelNumbers(m: (typeof fleetModels)[number]) {
  const n = (s: string) => Number((s.match(/[\d.]+/) || ['0'])[0]);
  return {
    seats: n(m.seats),
    battery: n(m.battery),
    range: n(m.range),
    charge: n(m.fastCharge),
    motor: n(m.motor),
  };
}

export const fleetMax = (() => {
  const all = fleetModels.map(modelNumbers);
  return {
    seats: Math.max(...all.map((a) => a.seats)),
    battery: Math.max(...all.map((a) => a.battery)),
    range: Math.max(...all.map((a) => a.range)),
    charge: Math.max(...all.map((a) => a.charge)),
    motor: Math.max(...all.map((a) => a.motor)),
  };
})();
