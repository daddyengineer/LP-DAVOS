/**
 * Central content for the TICAR Davos landing page.
 * Copy is taken from Figma desktop 131:230 and mobile 141:242.
 * Unresolved items stay flagged. Dummy prices are not stored here and must not be rendered.
 */

export const publication = {
  prices: false,
  permitFees: false,
  depositAndBalance: false,
  bookingDeadline: false,
  quoteSla: false,
  contacts: false,
  legalPages: false,
  sClassFleet: false,
  howItWorks: false,
  heroIllustration: false,
} as const;

export type Publication = typeof publication;

export const site = {
  brand: "TICAR",
  legalEntity: "Travel Kif SAS",
  poweredByText: "powered by Travelkif",
  currency: "CHF",
  locale: "en",
  event: {
    name: "World Economic Forum Annual Meeting",
    place: "Davos, Switzerland",
    start: "2027-01-18",
    end: "2027-01-22",
    label: "18–22 January 2027",
  },
  figma: {
    fileKey: "A7jOnbSHG82LPFiUBH9zYx",
    desktop: { nodeId: "131:230", name: "Desktop 1440 — v3 – Hero revisi" },
    mobile: { nodeId: "141:242", name: "Mobile 390 — v5 – Hero ringkas" },
  },
} as const;

export const anchors = {
  packages: "#packages",
  prices: "#prices",
  fleet: "#fleet",
  permits: "#permits",
  howItWorks: "#how-it-works",
  faq: "#faq",
  quote: "#quote",
} as const;

export const nav = {
  desktopLinks: [
    { href: anchors.packages, label: "Packages" },
    { href: anchors.prices, label: "Prices" },
    { href: anchors.fleet, label: "Fleet" },
    { href: anchors.permits, label: "Permits" },
    { href: anchors.howItWorks, label: "How it works", pendingDecision: true },
    { href: anchors.faq, label: "FAQ" },
  ],
  quoteCta: "Request a Quote",
  whatsappCta: "Chat on WhatsApp",
  menuLabel: "Menu",
} as const;

export const urgency = {
  desktop: "Davos, 18–22 January 2027 · Limited V-Class availability",
  mobile: "Davos, 18–22 Jan 2027 · Limited V-Class availability",
  bookingDeadlineNote:
    "Booking deadline text is on the frames and remains unconfirmed. It is withheld until publication.bookingDeadline is true.",
} as const;

export const hero = {
  kicker: "TICAR · POWERED BY TRAVELKIF",
  h1: {
    lead: "Your Executive Van, Sedan & Chauffeur for Economic Forum.",
    date: "18–22 January 2027",
    status: "unresolved" as const,
    note: "Desktop v3 and mobile v5 share this H1. The concept recommends a different H1. Do not treat either as final.",
  },
  subhead: {
    status: "unresolved" as const,
    desktop:
      "Delegation Mobility, Engineered for Precision. Dedicated Mercedes V-Class and executive chauffeur allocations for US and Asian delegations, spanning Zurich and Geneva airport transfers, 3-day engagements, and full-week programs. Transparent written quotes; confirmed by invoice.",
    mobile:
      "Dedicated Mercedes V-Class & executive chauffeurs for US and Asian delegations — ZRH/GVA transfers, 3-day & full-week programs. Written CHF quotes; invoice payment.",
    note: "Market copy still says US and Asian delegations. Project markets are United States, Singapore, and Western Europe. Replacement copy is not approved.",
  },
  trust: {
    status: "unresolved" as const,
    desktop:
      "Powered by Travelkif · Written quotes in CHF · Permits itemized separately · Payment by invoice",
    mobile: "Powered by Travelkif · CHF quotes · Payment by invoice",
  },
  illustration: {
    status: "pending-review" as const,
    note: "Hero illustration includes WORLD ECONOMIC FORUM text. Do not ship until brand review.",
  },
} as const;

export const facts = {
  heading: "At a glance",
  items: [
    {
      id: "event",
      label: "Event",
      value:
        "World Economic Forum Annual Meeting, Davos, Switzerland, 18–22 January 2027.",
      containsUnpublishedPrice: false,
    },
    {
      id: "vehicle",
      label: "Vehicle",
      value: "Mercedes V-Class with chauffeur, up to 6–7 passengers.",
      containsUnpublishedPrice: false,
      claimsPending: true,
    },
    {
      id: "minimum",
      label: "Minimum booking",
      value: "3 days for chauffeur-at-disposal.",
      containsUnpublishedPrice: false,
    },
    {
      id: "daily",
      label: "Daily chauffeur",
      value: null,
      containsUnpublishedPrice: true,
    },
    {
      id: "full-week",
      label: "Full-week package (18–22 Jan)",
      value: null,
      containsUnpublishedPrice: true,
    },
    {
      id: "transfers",
      label: "Airport transfers",
      value:
        "Fixed one-way corridor allocations into Davos cover Zurich (ZRH, ~160 km, 2–2.5 hours) and Geneva (GVA, ~420 km, ~5 hours) under normal traffic conditions, and schedules should incorporate extra transit buffers during major event weeks.",
      containsUnpublishedPrice: true,
      note: "Frame copy also includes dummy transfer amounts. Those amounts are omitted until prices are published.",
    },
    {
      id: "permits",
      label: "Davos permits",
      value: "Billed separately.",
      containsUnpublishedPrice: true,
    },
    {
      id: "payment",
      label: "Payment",
      value: "Settlement is processed via wire transfer against an official invoice.",
      containsUnpublishedPrice: false,
    },
  ],
} as const;

export const packages = {
  heading: "Davos Packages, Built for Scale",
  footnote:
    "All prices in CHF, per vehicle. Davos permits are billed separately. Extra hours, extra km and other airports are listed in your written quote. Your booking is confirmed by invoice.",
  cards: [
    {
      id: "daily",
      eyebrow: "CHAUFFEUR AT DISPOSAL · MIN. 3 DAYS",
      title: "Daily Chauffeur in Davos",
      lead: "Up to 12 Hours of Dedicated Standby Every Day.",
      body: "Your V-Class and chauffeur stay staged across hotels, board meetings, side events, and late dinners—so your principals never wait on dispatch",
      inclusions: [
        "Minimum 3 days",
        "Up to 12 hours per day, 100 km per day included",
      ],
      priceNote: "excl. permits",
      featured: false,
    },
    {
      id: "full-week",
      eyebrow: "FULL-WEEK DAVOS PACKAGE",
      title: "Full-Week Package, 18–22 January",
      badge: "Most popular for delegations",
      lead: "Own Your Entire Forum Week, Zero Handoffs.",
      body: "Lock in one dedicated V-Class and chauffeur from your Zurich Airport arrival to final departure, protecting confidential briefings and every transition.",
      inclusions: [
        "5 days (18–22 January) × up to 12 hours per day",
        "100 km per day included",
        "Includes 1 arrival transfer Zurich Airport → Davos and 1 departure transfer Davos → Zurich Airport",
      ],
      priceNote: "per vehicle, excl. permits",
      featured: true,
    },
    {
      id: "transfer",
      eyebrow: "AIRPORT TRANSFERS",
      title: "Zurich or Geneva Airport to Davos",
      lead: "Arrival Precision, Pre-Staged.",
      body: "V-Class corridor transfer with continuous flight telemetry and personal meet & greet at arrivals, eliminating terminal guesswork from minute one.",
      inclusions: ["Return transfers: same price per direction"],
      priceNote: "per vehicle, one way, excl. permits",
      featured: false,
      claimsPending: ["flight tracking", "meet and greet"],
    },
  ],
} as const;

export const rateCard = {
  heading: "Rate Card · CHF, Per V-Class Allocation",
  columns: ["Service", "Price (CHF)", "Included", "Notes"] as const,
  rows: [
    {
      id: "daily",
      service: "Daily chauffeur in Davos (min. 3 days)",
      included: "Up to 12 h, 100 km per day",
      notes: "Extra hour and extra km rates listed in the written quote",
    },
    {
      id: "full-week",
      service: "Full-week package, 18–22 January",
      included: "5 days × 12 h, 100 km/day, 2 ZRH transfers",
      notes: "Optional extra day on 17 January",
    },
    {
      id: "zrh",
      service: "Zurich Airport → Davos transfer",
      included: "Meet & greet, flight tracking",
      notes: "Return same price",
      claimsPending: true,
    },
    {
      id: "gva",
      service: "Geneva Airport → Davos transfer",
      included: "Meet & greet, flight tracking",
      notes: "Return same price",
      claimsPending: true,
    },
    {
      id: "vehicle-permit",
      service: "Davos vehicle permit",
      included: "–",
      notes: "Billed separately",
    },
    {
      id: "chauffeur-permit",
      service: "Davos chauffeur permit",
      included: "–",
      notes: "Billed separately",
    },
  ],
} as const;

export const fleet = {
  vClass: {
    eyebrow: "FLEET",
    heading: "Why the V-Class Leads",
    bullets: [
      "Space for up to 6–7 passengers",
      "6 Medium Suitcases",
      "Comfortable cabin for working or briefing between meetings",
      "Winter-equipped for Alpine roads",
      "Wi-Fi & water on board",
    ],
    claimsPending: true,
  },
  sClass: {
    eyebrow: "FLEET",
    heading: "What Sets the S-Class Apart",
    bullets: [
      "Space for up to 3 passengers",
      "2 Large Suitcases",
      "Turn every gap between meetings into a solo sanctuary of focus and privacy.",
      "Winter-equipped for Alpine roads",
      "Water on board",
    ],
    pendingDecision: true,
    photoShowsPlate: true,
  },
} as const;

export const permits = {
  heading: "Davos permits and access, explained",
  lead: "Precision Access When Davos Locks Down.",
  body: "From 17 January (18:00) through 22 January (18:00), enforced security zones restrict uncredentialed vehicles; pre-aligned credentials, stickers, and staging plans keep your delegation moving on schedule.",
  bullets: [
    "Davos permits are billed separately and itemized in your quote and invoice.",
    "A permit does not guarantee access to every security zone. Access depends on the badges and accreditation held by your delegation.",
    "Where access is restricted, your chauffeur drops you at the nearest permitted point agreed in advance.",
    "Participant badges and accreditation are issued only by the event organizer.",
  ],
  arrangeClaimPending: true,
  feesCardTitle: "Permit fees (billed separately)",
  feesNote: "Itemized in your quote and invoice.",
} as const;

export const howItWorks = {
  pendingDecision: true,
  desktopVisible: true,
  mobileVisible: false,
  eyebrow: "HOW IT WORKS",
  heading: "Request a Quote → Quote → Invoice",
  intro: "No card checkout. Every booking is confirmed by invoice and paid by bank transfer.",
  steps: [
    {
      n: 1,
      title: "Send your request.",
      body: "Dates, airports and flight numbers, delegation size, hotel in Davos.",
    },
    {
      n: 2,
      title: "Receive a written quote",
      body: "A written quote in CHF, with the vehicle, schedule, extra-hour and extra-km rates, and Davos permits listed separately.",
      slaPending: true,
    },
    {
      n: 3,
      title: "Confirm your quote.",
      body: "We send an invoice. Payment is by bank transfer.",
      depositPending: true,
    },
    {
      n: 4,
      title: "Pay the balance",
      body: "Pay the balance by bank transfer.",
      dueDatePending: true,
    },
    {
      n: 5,
      title: "Meet your chauffeur.",
      body: "Chauffeur name, contact and pickup point sent before arrival.",
    },
  ],
} as const;

export const whyTicar = {
  heading: "Why book with TICAR",
  reasons: [
    {
      title: "Dedicated V-Class",
      body: "One vehicle and chauffeur for your group, never shared.",
      claimsPending: true,
    },
    {
      title: "Built for international delegations",
      body: "Support for clients travelling from the US and Asia.",
      status: "unresolved" as const,
    },
    {
      title: "Clear pricing in CHF",
      body: "Written quotes with permits itemized separately.",
    },
    {
      title: "Official invoicing",
      body: "Payment by bank transfer against invoice, suitable for companies and institutions.",
    },
    {
      title: "Experienced private transport operator in Europe",
      body: "Powered by Travelkif (Travel Kif SAS).",
    },
    {
      title: "Discretion",
      body: "Your schedule and guest details stay confidential.",
    },
  ],
} as const;

export const delegations = {
  heading: "Built for Sovereign, Institutional & Enterprise Mandates",
  body: "Coordinating several vehicles, tight schedules and protocol requirements? Tell us your delegation size and programme. We prepare a single proposal and invoice for your organization.",
  cta: "Request a Delegation Quote",
} as const;

export const quoteForm = {
  heading: "Request your Davos Private Chauffeur quote",
  intro: "Tell us about your trip. We reply with a written quote in CHF.",
  step1Label: "Step 1 of 2 · About you & service",
  contactGroup: "1. Contact",
  serviceGroup: "2. Service",
  continueLabel: "Continue",
  fields: [
    { id: "fullName", label: "Full name *", required: true },
    { id: "company", label: "Company / organization *", required: true },
    { id: "jobTitle", label: "Job title", required: false },
    { id: "country", label: "Country of organization *", required: true },
    { id: "email", label: "Business email *", required: true },
    { id: "phone", label: "Phone / WhatsApp *", required: true },
  ],
  contactChannels: ["Email", "WhatsApp", "Phone"] as const,
  services: [
    "Daily chauffeur (min. 3 days)",
    "Full-week package",
    "Airport transfer",
    "Multiple vehicles",
  ] as const,
} as const;

export const faq = {
  heading: "Frequently asked questions",
  items: [
    {
      id: "when",
      question:
        "When is the World Economic Forum Annual Meeting in Davos in 2027?",
      answer:
        "The Annual Meeting takes place in Davos, Switzerland, from 18 to 22 January 2027. Many delegations arrive on Sunday 17 January.",
      containsUnpublishedPrice: false,
    },
    {
      id: "vehicle",
      question: "Which vehicle do you provide?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "minimum",
      question: "What is the minimum booking?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "cost",
      question: "How much does a V-Class chauffeur in Davos cost during the event?",
      answer: null,
      containsUnpublishedPrice: true,
    },
    {
      id: "permits",
      question: "What are Davos permits and are they included?",
      answer: null,
      containsUnpublishedPrice: true,
    },
    {
      id: "congress",
      question: "Can the chauffeur drop us directly at the Congress Centre?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "transfer-cost",
      question: "How much is a transfer from Zurich or Geneva Airport to Davos?",
      answer: null,
      containsUnpublishedPrice: true,
    },
    {
      id: "advance",
      question: "How far in advance should we book?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "several",
      question: "Can you handle several vehicles for a delegation?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "book-pay",
      question: "How do I book and pay?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "invoice",
      question: "Can we receive an invoice for our organization?",
      answer: null,
      containsUnpublishedPrice: false,
    },
    {
      id: "cancellation",
      question: "What is your cancellation policy?",
      answer: null,
      containsUnpublishedPrice: false,
      legalPending: true,
    },
  ],
} as const;

export const closingCta = {
  heading: "Secure your private transport for Economic Forum, 18–22 January 2027",
  body: "Availability is limited during event week. Send your request today, receive a written quote in CHF, and confirm by invoice.",
  primary: "Request a Quote",
  secondary: "WhatsApp / SMS / Email",
} as const;

export const footer = {
  legalLinks: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/terms", label: "Terms & Cancellation" },
    { href: "/contact", label: "Contact" },
  ],
  entityLine:
    "TICAR, powered by Travelkif · Travel Kif SAS · SIREN 834 298 242 · TVA FR52834298242",
  entityPendingKbisCheck: true,
  disclaimer:
    "TICAR is an independent transport provider, powered by Travel Kif, and is not affiliated with, endorsed by, or an official partner of the World Economic Forum.",
  contacts: {
    confirmed: false,
    email: "davos@ticar.com",
    phoneUsCanada: "+1 332 296 1375",
    whatsapp: "+ 33 6 03 81 52 34",
    note: "Frame contacts are not confirmed for go-live.",
  },
} as const;

export function getPublicFacts() {
  return facts.items.filter((item) => !item.containsUnpublishedPrice && item.value);
}

export const content = {
  publication,
  site,
  anchors,
  nav,
  urgency,
  hero,
  facts,
  packages,
  rateCard,
  fleet,
  permits,
  howItWorks,
  whyTicar,
  delegations,
  quoteForm,
  faq,
  closingCta,
  footer,
} as const;

export type Content = typeof content;
