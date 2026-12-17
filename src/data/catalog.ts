export interface FleetModel {
  key: string;
  code: string;
  name: string;
  badge: string;
  tagline: string;
  price: string;
  leaseFrom: string;
  photo: string;
  alt: string;
  seats: string;
  battery: string;
  range: string;
  fastCharge: string;
  motor: string;
  dimensions: string;
  warranty: string;
  summary: string;
  highlights: string[];
}

export const heroSlides = [
  {
    kicker: "COMMERCIAL ELECTRIC FLEET SOLUTIONS · PHILIPPINES",
    title: "Zero-Emission Shuttles.",
    accent: "Engineered for Enterprise.",
    description:
      "Turnkey 12- to 22-seater commercial electric mini buses for Philippine ecozones, corporate estates, and transit operators.\nReduce fleet operating expenses by up to 62% with SLA-backed charging and local after-sales.",
    photo: "hero-shuttle.jpg",
    alt: "Commercial green electric shuttle bus operating along a palm-lined business district avenue",
    place: "Hermosa & Clark Industrial Corridor",
  },
  {
    kicker: "TURNKEY DEPLOYMENT · PEZA ECOZONES & CORPORATIONS",
    title: "Built for Scale.",
    accent: "Backed by Local SLAs.",
    description:
      "From pilot deployments to 30-unit corporate shuttle fleets, every unit is delivered LTO-ready and EVIDA compliant.\nSupported by IP67 LFP batteries, depot DC fast chargers, and 24/7 Luzon field service teams.",
    photo: "fleet-hub.jpg",
    alt: "Fleet of commercial green electric transit buses staged at a corporate depot hub",
    place: "Central Luzon Commissioning Yard",
  },
  {
    kicker: "PASSENGER SAFETY & ESG COMPLIANCE · TROPICAL SPEC",
    title: "Executive Comfort.",
    accent: "Measurable ESG Impact.",
    description:
      "Whisper-quiet, air-conditioned passenger cabins equipped with real-time GPS telematics and automated carbon reporting.\nPurpose-built for continuous multi-shift duty cycles in Philippine urban conditions.",
    photo: "cabin-executive.jpg",
    alt: "Executive air-conditioned shuttle interior with high-back seating and overhead ventilation",
    place: "EV-X16 Executive Configuration",
  },
] as const;

export const sectorBar = [
  "PEZA Industrial Ecozones",
  "Corporate & BPO Campuses",
  "Mixed-Use Townships",
  "Hospitality & Airport Groups",
  "LGU & Transport Cooperatives",
] as const;

export const valueStrip = [
  ["battery", "CATL-Grade LFP Architecture", "3,500+ cycles · Thermal-safe chemistry"],
  ["shield", "EVIDA RA 11697 Compliant", "Priority LTO registration & green plates"],
  ["gauge", "Up to 62% Lower Fleet OpEx", "Verified TCO advantage over Euro-4 diesel"],
  ["wrench", "5-Year / 250,000 km Warranty", "Local spare parts hub & 4-hr Luzon SLA"],
] as const;

export const storyStats = [
  { value: "140+", label: "Commercial electric units commissioned across Luzon & Visayas" },
  { value: "210 km", label: "Validated daily range under continuous tropical A/C load" },
  { value: "₱1.8M", label: "Projected 5-year fuel & maintenance savings per vehicle" },
  { value: "98.4%", label: "Contracted fleet availability across active client depots" },
] as const;

export const fleetModels: FleetModel[] = [
  {
    key: "eshuttle-22",
    code: "EV-E22",
    name: "E-Shuttle 22",
    badge: "Flagship Commercial",
    tagline: "PEZA ecozones, industrial parks & multi-shift employee transport",
    price: "₱3,450,000",
    leaseFrom: "₱89,500 / mo lease",
    photo: "model-hermosa-22.jpg",
    alt: "EV-E22 commercial electric mini bus staged at a terminal",
    seats: "22 seated (+10 standing)",
    battery: "105 kWh LFP (IP67)",
    range: "210 km (A/C on)",
    fastCharge: "75 min (20–80% DC)",
    motor: "120 kW peak / 950 Nm",
    dimensions: "7.0m L × 2.15m W × 2.85m H",
    warranty: "5 yrs / 250,000 km battery",
    summary:
      "Flagship high-capacity low-floor electric shuttle engineered for demanding multi-shift industrial estates and corporate campuses. Wide pneumatic doors minimize dwell times during shift changes, while regenerative braking maximizes range in stop-and-go corridors.",
    highlights: [
      "Low-floor accessibility with fold-out PWD wheelchair ramp",
      "18,000 BTU tropical roof-mounted electric HVAC system",
      "Dual CCS2 DC fast-charging + 22 kW overnight AC compatibility",
      "Enterprise 4G GPS telematics, cabin CCTV & ESG emissions logging",
    ],
  },
  {
    key: "metro-18",
    code: "EV-M18",
    name: "Metro 18",
    badge: "Township & PUV Class 2",
    tagline: "Mixed-use townships, LGUs & modernized transport cooperatives",
    price: "₱2,890,000",
    leaseFrom: "₱74,500 / mo lease",
    photo: "model-metro-18.jpg",
    alt: "EV-M18 urban electric mini bus operating on a city road",
    seats: "18 seated (+8 standing)",
    battery: "82 kWh LFP (IP67)",
    range: "185 km (A/C on)",
    fastCharge: "60 min (20–80% DC)",
    motor: "95 kW peak / 720 Nm",
    dimensions: "6.2m L × 2.08m W × 2.75m H",
    warranty: "5 yrs / 250,000 km battery",
    summary:
      "Purpose-engineered for dense urban feeders, township loops, and PUV modernization fleets. Its compact 6.8-meter turning radius navigates narrow secondary roads while delivering consistent schedule adherence and zero exhaust emissions.",
    highlights: [
      "6.8m compact turning radius for tight urban & township grids",
      "Pre-wired for AFCS tap-card, QR ticketing & passenger counters",
      "IP67 sealed underfloor LFP pack rated to 500 mm flood wading",
      "Reinforced suspension calibrated for Philippine arterial roads",
    ],
  },
  {
    key: "executive-16",
    code: "EV-X16",
    name: "Executive 16",
    badge: "Corporate & Hospitality",
    tagline: "Executive districts, premier hotels, resorts & airport transfers",
    price: "₱3,250,000",
    leaseFrom: "₱84,000 / mo lease",
    photo: "cabin-executive.jpg",
    alt: "EV-X16 executive electric shuttle cabin with reclining leatherette seats",
    seats: "16 executive reclining seats",
    battery: "90 kWh LFP (IP67)",
    range: "200 km (A/C on)",
    fastCharge: "65 min (20–80% DC)",
    motor: "110 kW peak / 840 Nm",
    dimensions: "6.8m L × 2.12m W × 2.80m H",
    warranty: "5 yrs / 250,000 km battery",
    summary:
      "Designed for executive personnel mobility, BPO corporate headquarters, and five-star hospitality groups. Combines acoustic cabin insulation under 62 dB with high-back leatherette seating, per-seat USB-C power, and dedicated luggage capacity.",
    highlights: [
      "High-back reclining seats with 3-point seatbelts & armrests",
      "Individual overhead HVAC louvers, reading lamps & USB-C ports",
      "Dedicated 1.4 m³ rear luggage bay for airport & hotel transfers",
      "Acoustic underbody insulation maintaining cabin noise below 62 dB",
    ],
  },
  {
    key: "campus-12",
    code: "EV-C12",
    name: "Campus 12",
    badge: "Estate Micro-Shuttle",
    tagline: "University campuses, medical complexes & gated business estates",
    price: "₱1,980,000",
    leaseFrom: "₱52,000 / mo lease",
    photo: "model-campus-12.jpg",
    alt: "Compact EV-C12 white electric estate shuttle parked on a campus lane",
    seats: "12 seated (perimeter layout)",
    battery: "48 kWh LFP (IP67)",
    range: "135 km (A/C on)",
    fastCharge: "45 min DC / 5 hr AC",
    motor: "55 kW peak / 420 Nm",
    dimensions: "4.6m L × 1.92m W × 2.55m H",
    warranty: "5 yrs / 180,000 km battery",
    summary:
      "Compact, zero-emission internal transit vehicle built for pedestrian-priority corporate campuses, hospitals, and universities. Operates cleanly off standard commercial 3-phase AC supply without costly utility transformer upgrades.",
    highlights: [
      "Standard 220V/380V commercial AC charging — minimal site civil work",
      "360° surround-view cameras & acoustic pedestrian warning system",
      "Custom corporate fleet livery included on orders of 3+ units",
      "Fastest payback profile for replacing leased internal diesel vans",
    ],
  },
];

export const clientShowcase = [
  {
    tag: "Custom Estate Livery",
    title: "Hermosa Ecozone Industrial Park Spec",
    location: "Hermosa, Bataan",
    photo: "client-hermosa.jpg",
    alt: "Turquoise electric shuttle mini bus configured with Hermosa Ecozone Industrial Park livery and roof HVAC",
    caption:
      "Dedicated ecozone shuttle specification combining an enclosed air-conditioned body, panoramic glazing, and full industrial park corporate livery.",
    studioDark: true,
  },
  {
    tag: "Local Commissioning Unit",
    title: "Pampanga 100% Electric Jeepney",
    location: "Pampanga Facility",
    photo: "client-pampanga.jpg",
    alt: "Pampanga 100% electric jeepney prototype unit inside the commissioning facility",
    caption:
      "Commissioned Philippine showroom build pairing familiar regional jeepney architecture with a zero-emission 100% battery electric drivetrain.",
    studioDark: false,
  },
  {
    tag: "Ergonomics & Safety Audit",
    title: "Passenger Cabin Walkthrough",
    location: "Factory Inspection",
    photo: "client-cabin.jpg",
    alt: "Fleet stakeholders seated inside the enclosed electric shuttle cabin inspecting layout, handrails, and roof air conditioning",
    caption:
      "Live client inspection validating face-to-face bench capacity, overhead tropical A/C distribution, high-visibility yellow stanchions, and standing straps.",
    studioDark: false,
  },
] as const;

export const ecosystemPillars = [
  {
    step: "01",
    title: "Cavite Solar & ESS Hub",
    copy: "Utility-scale solar generation paired with containerized Energy Storage Systems (ESS) stabilizes clean energy supply and reduces grid demand charges.",
  },
  {
    step: "02",
    title: "Life-Hunover Mobile Chargers",
    copy: "Dual-port mobile fast-charging units dispatch directly to terminals and fleet depots for scheduled or emergency on-demand energy delivery.",
  },
  {
    step: "03",
    title: "Strategic Luzon & NCR Pilots",
    copy: "Phased network deployment serving PERJODA, One (1) Cooperative, BGC Taguig, and Makati alongside Bataan and Pampanga corridors.",
  },
  {
    step: "04",
    title: "Connected Fleet App Platform",
    copy: "Centralized mobile and dispatch portal to locate chargers, schedule mobile dispatch, monitor live ETA, and consolidate fleet billing.",
  },
] as const;

export const cabinFeatures = [
  {
    icon: "battery" as const,
    title: "IP67 Flood-Rated LFP Battery Architecture",
    copy: "Thermal-runaway resistant lithium iron phosphate packs sealed to IP67/IP68 standards with real-time isolation monitoring for monsoon reliability.",
  },
  {
    icon: "people" as const,
    title: "Low-Floor Accessibility & Safety Compliance",
    copy: "Anti-slip commercial flooring, high-contrast safety stanchions, emergency roof hatches, and optional PWD boarding ramps on 18–22 seat units.",
  },
  {
    icon: "bolt" as const,
    title: "Independent Tropical HVAC System",
    copy: "Dedicated roof-mounted electric compressor engineered for continuous 38°C ambient heat without combustion idling or cabin fumes.",
  },
  {
    icon: "gauge" as const,
    title: "Enterprise Telematics & ESG Reporting",
    copy: "Automated cloud reporting for route adherence, kWh/km efficiency, predictive diagnostics, and Scope 1 & 2 carbon reduction audits.",
  },
];

export const solutions = [
  {
    title: "Industrial Park & Employee Shift Mobility",
    copy: "Transition multi-shift factory and warehouse shuttles from diesel coasters to electric mini buses. Our engineering team models exact shift headways, depot dwell times, and charging windows across Bataan, Clark, Cavite, and Laguna ecozones.",
    meta: "Target ROI payback: 26–32 months on two-shift industrial operations",
  },
  {
    title: "Township, Campus & LGU Transit Corridors",
    copy: "Operate predictable, high-frequency loops connecting residential towers, commercial hubs, universities, and terminals. Pre-configured for automated fare collection (AFCS), LED route boards, and passenger telemetry.",
    meta: "Qualified under EVIDA RA 11697 for green lanes & priority registration",
  },
  {
    title: "Corporate Headquarters & Hospitality Transfers",
    copy: "Deliver silent, zero-odor shuttle operations for executives, hotel guests, and airport transfers. Custom exterior branding, acoustic cabin trims, and luggage bays are installed prior to handover.",
    meta: "Sub-62 dB cabin acoustics · Supports corporate Net-Zero ESG mandates",
  },
  {
    title: "Turnkey Depot Charging & Solar Microgrids",
    copy: "Single-vendor procurement covering electrical load audits, 22 kW AC overnight wallboxes, 60–120 kW dual-gun CCS2 DC pedestals, and solar-BESS integration with smart load balancing.",
    meta: "Unified SLA covering both rolling stock and charging hardware",
  },
];

export const processSteps = [
  {
    step: "PHASE 01",
    icon: "gauge" as const,
    title: "Route & Feasibility Study",
    copy: "Submit route profiles, daily mileage, and depot electrical capacity. Within 48 hours we deliver a validated range simulation and 5-year TCO model.",
  },
  {
    step: "PHASE 02",
    icon: "building" as const,
    title: "Technical Demo & Commercials",
    copy: "Conduct an on-site executive ride-and-drive, finalize seating and livery specifications, and select capital purchase, bank financing, or lease terms.",
  },
  {
    step: "PHASE 03",
    icon: "bolt" as const,
    title: "Depot Commissioning & LTO",
    copy: "While units undergo PDI and LTO/EVIDA registration, our engineers commission depot chargers and certify your drivers and dispatch staff.",
  },
  {
    step: "PHASE 04",
    icon: "shield" as const,
    title: "Handover & SLA Support",
    copy: "Go live with cloud telematics, stocked local spare parts in Pampanga and Laguna, and mobile service units backed by a 4-hour Luzon response SLA.",
  },
];

export const financingPlans = [
  {
    tag: "CAPEX · LOWEST TCO",
    title: "Direct Capital Purchase",
    price: "From ₱1.98M / unit",
    description:
      "Outright asset ownership with tiered corporate volume rebates starting at 3 units and full realization of EVIDA incentives.",
    perks: [
      "3–5% corporate fleet volume rebate (5+ units)",
      "Complimentary 22 kW AC charger per unit ordered",
      "End-to-end LTO registration & green plate processing",
      "5-year / 250,000 km battery & drivetrain warranty",
    ],
    cta: "Request Capital Quote",
    service: "Request a fleet quote",
    featured: false,
  },
  {
    tag: "RECOMMENDED STRUCTURE",
    title: "Green Fleet Financing",
    price: "20% DP · 36–60 mos",
    description:
      "Structured through accredited Philippine partner banks with preferential green-mobility rates so diesel savings offset monthly debt service.",
    perks: [
      "Preferential green-loan interest via PH partner banks",
      "Consolidated financing for vehicles + depot DC chargers",
      "Flexible tranche drawdowns for phased fleet expansion",
      "Includes 2-year preventive maintenance coverage",
    ],
    cta: "Request Term Sheet",
    service: "Financing & fleet leasing",
    featured: true,
  },
  {
    tag: "OPEX · FLEET-AS-A-SERVICE",
    title: "Full-Service Operating Lease",
    price: "From ₱52,000 / mo",
    description:
      "Predictable 48-month OpEx contract bundling vehicle supply, scheduled preventive maintenance, charger servicing, and uptime SLA.",
    perks: [
      "Zero upfront CapEx · Off-balance-sheet flexibility",
      "Scheduled PMS, wear components & diagnostics included",
      "98% contracted fleet availability with relief unit",
      "End-of-term buyout or fleet refresh options",
    ],
    cta: "Request Lease Proposal",
    service: "Financing & fleet leasing",
    featured: false,
  },
];

export const deployments = [
  {
    client: "Hermosa Ecozone Logistics Park",
    location: "Hermosa, Bataan",
    photo: "hermosa-ecozone.jpg",
    alt: "Roadside sign at the Hermosa Ecozone Industrial Park entrance",
    photographer: "Ramon FVelasquez",
    source: "https://commons.wikimedia.org/wiki/File:Hermosa,Bataanjf2721_01.JPG",
    photoLicense: "3.0",
    fleet: "8 × EV-E22 Shuttles · 4 × 60 kW DC Chargers",
    stat: "59% Energy Cost Reduction",
    quote:
      "Replacing our three-shift diesel coaster fleet with EV-E22 electric shuttles reduced monthly transport expenditure by over ₱480,000 while eliminating shift-change delays and depot emissions.",
    person: "Engr. Marco Villanueva",
    role: "Estate Operations Director",
  },
  {
    client: "Clark Verde Business District",
    location: "Clark Freeport, Pampanga",
    photo: "clark-freeport.jpg",
    alt: "Clark Global City skyline in Pampanga",
    photographer: "Ayamano2021",
    source: "https://commons.wikimedia.org/wiki/File:Clark_Global_City_Skyline.jpg",
    photoLicense: "4.0",
    fleet: "6 × EV-X16 Executive · Solar Canopy Depot",
    stat: "99.2% Schedule Reliability",
    quote:
      "Your team executed our route audit, depot charger permitting, and operator certification in six weeks. Our BPO locators gained silent, reliable inter-building transit backed by live ESG metrics.",
    person: "Clarissa Mendoza",
    role: "VP for Property & Mobility",
  },
  {
    client: "Sta. Rosa Campus & Estate Loop",
    location: "Sta. Rosa, Laguna",
    photo: "santa-rosa-campus.jpg",
    alt: "Polytechnic University of the Philippines sign at the Santa Rosa campus",
    photographer: "Ralffralff",
    source: "https://commons.wikimedia.org/wiki/File:PUP_Santa_Rosa,_Laguna,_Jul_2024.jpg",
    photoLicense: "4.0",
    fleet: "5 × EV-M18 & 3 × EV-C12 Shuttles",
    stat: "112 Tonnes CO₂ Avoided / Yr",
    quote:
      "Even under continuous midday air-conditioning during peak summer months, every EV-M18 completes its 140 km daily loop with more than 25% reserve state-of-charge.",
    person: "Rafael Soriano",
    role: "Director of Campus Services",
  },
];

export const faqs = [
  {
    q: "How is vehicle range validated under full Philippine air-conditioning load?",
    a: "Published range figures (135 km to 210 km) are validated on urban stop-and-go duty cycles at 75% passenger load with roof-mounted A/C running continuously at 22°C. Standard industrial and campus loops averaging 90–150 km/day operate with comfortable daily reserve.",
  },
  {
    q: "What flood protection and safety certifications cover the high-voltage system?",
    a: "All LFP battery packs, traction motors, and power electronics meet IP67/IP68 ingress protection with automated insulation monitoring, rated for continuous monsoon rainfall and up to 500 mm standing water.",
  },
  {
    q: "What depot electrical infrastructure is required for fleet charging?",
    a: "Deployments of 1–3 units typically charge overnight using 22 kW AC wallboxes on an existing 3-phase 380V commercial service panel. Larger fleets or multi-shift operations utilize 60–120 kW dual-gun CCS2 DC chargers with automated load management.",
  },
  {
    q: "Are your commercial mini buses eligible for EVIDA (RA 11697) incentives?",
    a: "Yes. Every model in our fleet is a 100% Battery Electric Vehicle (BEV) qualifying for EVIDA incentives, including priority LTO registration, green plates, number-coding exemption, and reduced MVUC fees. Our compliance desk manages all documentation.",
  },
  {
    q: "What are standard delivery lead times and after-sales SLA commitments?",
    a: "Stocked EV-E22 and EV-M18 units deliver in 3–4 weeks including custom corporate livery and LTO registration; bespoke fleet specifications deliver in 8–12 weeks. Critical spare parts are warehoused in Pampanga and Laguna with a 4-hour Luzon mobile technician SLA.",
  },
  {
    q: "What is the expected service life and warranty coverage on LFP batteries?",
    a: "Our lithium iron phosphate (LFP) packs are rated for 3,500+ full charge cycles (10–12 years of daily commercial operation before 80% state-of-health). Standard warranty is 5 years or 250,000 km, with optional 8-year extended service agreements.",
  },
];

export const whatsappConfig = {
  phoneDigits: "639175550188",
  displayNumber: "+63 917 555 0188",
  defaultMessage:
    "Hello, I would like to inquire about your commercial electric shuttle mini buses and schedule a unit inspection.",
} as const;

export const showrooms = [
  {
    name: "Central Luzon Commissioning & Service Hub",
    address: "Lot 14, Jose Abad Santos Ave., Hermosa–Clark Corridor, Bataan",
    hours: "Mon–Sat · 8:00 AM – 6:00 PM",
    phone: "+63 (47) 842-9104",
    email: "fleet@yourcompany.ph",
    photo: "client-pampanga.jpg",
    alt: "Electric shuttle prototype inside the Central Luzon commissioning showroom",
    tag: "PDI & Yard Walkthroughs",
  },
  {
    name: "Metro Manila Corporate Headquarters",
    address: "11F High Street South Corporate Plaza, BGC, Taguig City",
    hours: "Mon–Fri · 9:00 AM – 6:00 PM (Executive Briefings)",
    phone: "+63 (02) 8541-3820",
    email: "enterprise@yourcompany.ph",
    photo: "corp-hq.jpg",
    alt: "Modern glass corporate headquarters building in Bonifacio Global City",
    tag: "Executive Fleet Advisory",
  },
];
