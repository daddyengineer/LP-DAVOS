/**
 * Central content for the TICAR Davos landing page.
 * Frame copy comes from desktop 131:230 and mobile 141:242.
 * Recorded build decisions override unresolved scaffold flags.
 */

export const publication = {
  prices: true,
  permitFees: true,
  depositAndBalance: true,
  bookingDeadline: true,
  quoteSla: true,
  contacts: true,
  legalPages: false,
  sClassFleet: false,
  howItWorksDesktop: true,
  howItWorksMobile: false,
  heroIllustration: true,
} as const;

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
} as const;

export const consentCopy = {
  version: "2026-12-21",
  title: "Cookies for analytics and ads",
  body: "Analytics and ads stay off unless you accept. Rejecting still lets you request a quote.",
  accept: "Accept",
  reject: "Reject",
  settings: "Cookie settings",
  cookiePolicy: "Cookie Policy",
  privacyPolicy: "Privacy Policy",
} as const;

export const seo = {
  title: "Mercedes V-Class Chauffeur Davos, 18–22 Jan 2027 | TICAR",
  description:
    "Dedicated Mercedes V-Class and chauffeur for delegations in Davos, 18–22 January 2027. Min. 3 days, full-week packages, Zurich & Geneva airport transfers.",
  ogImage: {
    src: "/images/v-class.png",
    alt: "Black Mercedes V-Class in winter mountain scenery",
    width: 1080,
    height: 1350,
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
  links: [
    { href: anchors.packages, label: "Packages" },
    { href: anchors.prices, label: "Prices" },
    { href: anchors.fleet, label: "Fleet" },
    { href: anchors.permits, label: "Permits" },
    { href: anchors.howItWorks, label: "How it works", desktopOnly: true },
    { href: anchors.faq, label: "FAQ" },
  ],
  quoteCta: "Request a Quote",
  whatsappCta: "Chat on WhatsApp",
  menuLabel: "Menu",
} as const;

export const urgency = {
  desktop:
    "Davos, 18–22 January 2027 · Limited V-Class availability · Book by 8 January 2027",
  mobile:
    "Davos, 18–22 Jan 2027 · Limited V-Class availability · Book by 8 Jan 2027",
} as const;

export const hero = {
  kicker: "TICAR · POWERED BY TRAVELKIF",
  h1Lead: "Your Executive Van, Sedan & Chauffeur for Economic Forum.",
  h1Date: "18–22 January 2027",
  subheadLead: "Delegation Mobility, Engineered for Precision.",
  subhead:
    "Dedicated Mercedes V-Class and executive chauffeur allocations for US and Asian delegations, spanning Zurich and Geneva airport transfers, 3-day engagements, and full-week programs. Transparent written quotes; confirmed by invoice.",
  trust:
    "Powered by Travelkif · Written quotes in CHF · Permits itemized separately · Payment by invoice",
  illustration: {
    src: "/images/road-to-davos.png",
    alt: "Road to Davos illustration for 18–22 January 2027",
    width: 1728,
    height: 910,
  },
} as const;

export const prices = {
  daily: "CHF 1,350",
  dailyLabel: "CHF 1,350 / day",
  extraHour: "CHF 150",
  extraKm: "CHF 3.50",
  fullWeek: "CHF 7,900",
  extraDay: "CHF 1,350",
  zrh: "CHF 890",
  gva: "CHF 1,750",
  permitVehicle: "CHF 300",
  permitChauffeur: "CHF 150",
} as const;

export const facts = {
  heading: "At a glance",
  items: [
    {
      label: "Event",
      value:
        "World Economic Forum Annual Meeting, Davos, Switzerland, 18–22 January 2027.",
    },
    {
      label: "Vehicle",
      value: "Mercedes V-Class with chauffeur, up to 6 passengers.",
    },
    {
      label: "Minimum booking",
      value: "3 days for chauffeur-at-disposal.",
    },
    {
      label: "Daily chauffeur",
      value: "CHF 1,350 per day (up to 12 hours, 100 km included). Prices include VAT.",
    },
    {
      label: "Full-week package (18–22 Jan)",
      value: "CHF 7,900, incl. two Zurich Airport transfers. Prices include VAT.",
    },
    {
      label: "Airport transfers",
      value:
        "Fixed one-way corridor allocations into Davos cover Zurich (ZRH, ~160 km, 2–2.5 hours, CHF 890) and Geneva (GVA, ~420 km, ~5 hours, CHF 1,750) under normal traffic conditions, and schedules should incorporate extra transit buffers during major event weeks. Prices include VAT.",
    },
    {
      label: "Davos permits",
      value: "Billed separately, CHF 300 per vehicle and CHF 150 per chauffeur.",
    },
    {
      label: "Payment",
      value: "Settlement is processed via wire transfer against an official invoice.",
    },
  ],
} as const;

export const packages = {
  heading: "Davos Packages, Built for Scale",
  footnote:
    "All prices in CHF, per vehicle, and include VAT. Davos permits are billed separately: vehicle permit CHF 300 per vehicle and chauffeur permit CHF 150 per chauffeur. Extra hours, extra km and other airports are listed in your written quote. Your booking is confirmed by invoice.",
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
        "Extra hours: CHF 150 per hour · Extra km: CHF 3.50 per km",
      ],
      price: "CHF 1,350 / day",
      priceNote: "incl. VAT, excl. permits",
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
        "Optional extra day on 17 January: CHF 1,350",
      ],
      price: "CHF 7,900",
      priceNote: "per vehicle, incl. VAT, excl. permits",
      featured: true,
    },
    {
      id: "transfer",
      eyebrow: "AIRPORT TRANSFERS",
      title: "Zurich or Geneva Airport to Davos",
      lead: "Arrival Precision, Pre-Staged.",
      body: "V-Class corridor transfer with continuous flight telemetry and personal meet & greet at arrivals, eliminating terminal guesswork from minute one.",
      inclusions: [
        "Zurich Airport to Davos: CHF 890 per vehicle, one way",
        "Geneva Airport to Davos: CHF 1,750 per vehicle, one way",
        "Return transfers: same price per direction",
      ],
      price: "from CHF 890",
      priceNote: "per vehicle, one way, incl. VAT, excl. permits",
      featured: false,
    },
  ],
} as const;

export const rateCard = {
  heading: "Rate Card · CHF, Per V\u2011Class Allocation · Prices include VAT",
  columns: ["Service", "Price (CHF)", "Included", "Notes"] as const,
  rows: [
    {
      service: "Daily chauffeur in Davos (min. 3 days)",
      price: "1,350 / day",
      included: "Up to 12 h, 100 km per day",
      notes: "Extra hour CHF 150; extra km CHF 3.50",
    },
    {
      service: "Full-week package, 18–22 January",
      price: "7,900",
      included: "5 days × 12 h, 100 km/day, 2 ZRH transfers",
      notes: "Extra day 17 Jan +CHF 1,350",
    },
    {
      service: "Zurich Airport → Davos transfer",
      price: "890 one way",
      included: "Meet & greet, flight tracking",
      notes: "Return same price",
    },
    {
      service: "Geneva Airport → Davos transfer",
      price: "1,750 one way",
      included: "Meet & greet, flight tracking",
      notes: "Return same price",
    },
    {
      service: "Davos vehicle permit",
      price: "300 per vehicle",
      included: "–",
      notes: "Billed separately",
    },
    {
      service: "Davos chauffeur permit",
      price: "150 per chauffeur",
      included: "–",
      notes: "Billed separately",
    },
  ],
} as const;

export const fleet = {
  eyebrow: "FLEET",
  heading: "Why the V-Class Leads",
  image: {
    src: "/images/v-class.png",
    alt: "Black Mercedes V-Class in winter mountain scenery",
    width: 1080,
    height: 1350,
  },
  bullets: [
    "Space for up to 6 passengers",
    "Up to 5 suitcases",
    "Comfortable cabin for working or briefing between meetings",
    "Winter-equipped for Alpine roads",
    "Wi-Fi & water on board",
  ],
} as const;

export const permits = {
  heading: "Davos permits and access, explained",
  lead: "Precision Access When Davos Locks Down.",
  body: "From 17 January (18:00) through 22 January (18:00), enforced security zones restrict uncredentialed vehicles; pre-aligned credentials, stickers, and staging plans keep your delegation moving on schedule.",
  bullets: [
    "Davos permits are billed separately and itemized in your quote and invoice: vehicle permit CHF 300 per vehicle and chauffeur permit CHF 150 per chauffeur. We arrange the permits for you.",
    "A permit does not guarantee access to every security zone. Access depends on the badges and accreditation held by your delegation.",
    "Where access is restricted, your chauffeur drops you at the nearest permitted point agreed in advance.",
    "Participant badges and accreditation are issued only by the event organizer.",
  ],
  feesTitle: "Permit fees (billed separately)",
  fees: [
    { label: "Vehicle permit", value: "CHF 300 / vehicle" },
    { label: "Chauffeur permit", value: "CHF 150 / chauffeur" },
  ],
  feesNote: "Itemized in your quote and invoice.",
  image: {
    src: "/images/permits.png",
    alt: "Davos vehicle permit placard and chauffeur permit badge",
    width: 1344,
    height: 756,
  },
} as const;

export const howItWorks = {
  eyebrow: "HOW IT WORKS",
  heading: "Request a Quote → Quote → Invoice",
  intro:
    "No card checkout. Every booking is confirmed by invoice and paid by bank transfer.",
  steps: [
    {
      n: 1,
      title: "Send your request.",
      body: "Dates, airports and flight numbers, delegation size, hotel in Davos.",
    },
    {
      n: 2,
      title: "Receive a written quote",
      body: "within 2 hours, in CHF, with the vehicle, schedule, extra-hour and extra-km rates, and Davos permits listed separately.",
    },
    {
      n: 3,
      title: "Confirm your quote.",
      body: "We send an invoice. Pay the 50% deposit by bank transfer to secure your V-Class.",
    },
    {
      n: 4,
      title: "Pay the balance",
      body: "by bank transfer before 11 January 2027.",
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
      icon: "/icons/van.svg",
      iconWidth: 32,
      iconHeight: 32,
    },
    {
      title: "Built for international delegations",
      body: "Support for clients travelling from the US and Asia.",
      icon: "/icons/globe.svg",
      iconWidth: 32,
      iconHeight: 32,
    },
    {
      title: "Clear pricing in CHF",
      body: "Written quotes with permits itemized separately.",
      icon: "/icons/chf.svg",
      iconWidth: 22,
      iconHeight: 21,
      framed: true,
    },
    {
      title: "Official invoicing",
      body: "Payment by bank transfer against invoice, suitable for companies and institutions.",
      icon: "/icons/invoice.svg",
      iconWidth: 32,
      iconHeight: 32,
    },
    {
      title: "Experienced private transport operator in Europe",
      body: "Powered by Travelkif (Travel Kif SAS).",
      icon: "/icons/lock.svg",
      iconWidth: 22,
      iconHeight: 22,
      framed: true,
    },
    {
      title: "Discretion",
      body: "Your schedule and guest details stay confidential.",
      icon: "/icons/discretion.svg",
      iconWidth: 24,
      iconHeight: 24,
      framed: true,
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
  step2Label: "Step 2 of 2 · Trip details",
  contactGroup: "1. Contact",
  serviceGroup: "2. Service",
  travelGroup: "3. Travel details",
  additionalGroup: "4. Additional",
  continueLabel: "Continue",
  backLabel: "Back",
  submitLabel: "Request a Quote",
  contactChannels: ["Email", "WhatsApp", "Phone"] as const,
  services: [
    { id: "daily", label: "Daily chauffeur (min. 3 days)" },
    { id: "full-week", label: "Full-week package" },
    { id: "transfer", label: "Airport transfer" },
    { id: "multiple", label: "Multiple vehicles" },
  ] as const,
  airports: [
    "Zurich (ZRH)",
    "Geneva (GVA)",
    "Other",
    "Already in Davos",
  ] as const,
  languages: ["English", "French", "German", "Italian", "Spanish", "Other"] as const,
  placeholders: {
    fullName: "Jane Doe",
    company: "Organization name",
    jobTitle: "e.g. Executive Assistant, Travel Manager",
    country: "Select country",
    email: "name@company.com",
    phone: "+1  ·  Phone number",
    arrivalAirport: "Zurich (ZRH) / Geneva (GVA) / Other / Already in Davos",
    arrivalDateTime: "dd/mm/yyyy  ·  hh:mm",
    arrivalFlight: "e.g. LX 17 (for flight tracking)",
    departure: "Airport  ·  dd/mm/yyyy  ·  Flight",
    serviceDates: "Start date  →  End date (min. 3 days for disposal)",
    number: "Number",
    vClass: "1",
    hotel: "e.g. Davos, Klosters, Bad Ragaz",
    language: "Select",
    notes: "Programme, special requests…",
  },
  labels: {
    fullName: "Full name *",
    company: "Company / organization *",
    jobTitle: "Job title",
    country: "Country of organization *",
    email: "Business email *",
    phone: "Phone / WhatsApp *",
    channel: "Preferred contact channel",
    services: "Service needed *",
    arrivalAirport: "Arrival airport *",
    arrivalDate: "Arrival date *",
    arrivalTime: "Arrival time *",
    arrivalFlight: "Arrival flight number",
    departureAirport: "Departure airport",
    departureDate: "Departure date",
    departureFlight: "Departure flight number",
    serviceStart: "Service start date *",
    serviceEnd: "Service end date *",
    delegationSize: "Delegation size (passengers) *",
    suitcases: "Number of large suitcases",
    vClass: "Number of V-Class needed *",
    hotel: "Hotel / address in Davos or nearby",
    language: "Preferred chauffeur language",
    notes: "Additional notes",
  },
  permitNote:
    "Davos permits (CHF 300 per vehicle, CHF 150 per chauffeur) are billed separately and will be itemized in your quote.",
  privacyConsent:
    "I agree that TICAR / Travel Kif SAS may process my data to respond to this request, as described in the Privacy Policy.",
  marketingConsent: "Send me occasional updates and offers (optional).",
  footnote:
    "No card details required. We reply with a written quote in CHF; your booking is confirmed by invoice.",
  unavailable:
    "This form is not connected to the quote inbox yet. Your details were not sent.",
  received:
    "Thank you. We received your request and will reply with a written quote in CHF within 2 hours.",
  submitError: "Your details were not sent. Please try again.",
} as const;

export const faq = {
  heading: "Frequently asked questions",
  items: [
    {
      question:
        "When is the World Economic Forum Annual Meeting in Davos in 2027?",
      answer:
        "The Annual Meeting takes place in Davos, Switzerland, from 18 to 22 January 2027. Many delegations arrive on Sunday 17 January.",
    },
    {
      question: "Which vehicle do you provide?",
      answer:
        "We provide a Mercedes V-Class with a professional chauffeur. Capacity is up to 6 passengers and up to 5 suitcases.",
    },
    {
      question: "What is the minimum booking?",
      answer:
        "Chauffeur-at-disposal bookings have a minimum of 3 days. Single airport transfers can be booked separately.",
    },
    {
      question: "How much does a V-Class chauffeur in Davos cost during the event?",
      answer:
        "Daily chauffeur service costs CHF 1,350 per day, including up to 12 hours and 100 km. Extra hours are CHF 150 per hour and extra km CHF 3.50 per km. The full-week package (18–22 January) is CHF 7,900 and includes two Zurich Airport transfers. All prices are in CHF, per vehicle, include VAT, and exclude Davos permits.",
    },
    {
      question: "What are Davos permits and are they included?",
      answer:
        "During the event, vehicles and chauffeurs operating in Davos need permits. Permits are billed separately: CHF 300 per vehicle and CHF 150 per chauffeur. They are itemized in your quote and invoice. A permit does not guarantee entry into every security zone.",
    },
    {
      question: "Can the chauffeur drop us directly at the Congress Centre?",
      answer:
        "Access depends on security zones and the accreditation held by your delegation. Where access is restricted, your chauffeur uses the nearest permitted drop-off point agreed in advance. Participant badges are issued only by the event organizer.",
    },
    {
      question: "How much is a transfer from Zurich or Geneva Airport to Davos?",
      answer:
        "Zurich Airport to Davos is CHF 890 per vehicle, one way, about 160 km and typically 2 to 2.5 hours in normal conditions. Geneva Airport to Davos is CHF 1,750 per vehicle, one way, about 420 km and around 5 hours. During event week, snow, traffic and checkpoints can add time. These prices include VAT. Davos permits are billed separately.",
    },
    {
      question: "How far in advance should we book?",
      answer:
        "As early as possible. Vehicles and chauffeurs are in high demand during event week. Please send your request by 8 January 2027.",
    },
    {
      question: "Can you handle several vehicles for a delegation?",
      answer:
        "Yes. Tell us your delegation size and programme, and we will prepare a proposal and a single invoice for multiple V-Class vehicles, subject to availability.",
    },
    {
      question: "How do I book and pay?",
      answer:
        "Send a quote request. We reply with a written quote in CHF within 2 hours. Once you accept it, we send an invoice: a 50% deposit by bank transfer confirms your booking, and the balance is due 7 days before the event, by 11 January 2027. There is no online card payment.",
    },
    {
      question: "Can we receive an invoice for our organization?",
      answer:
        "Yes. Billing entity, billing address and any PO or invoice requirements are collected before the invoice is issued. They are not collected on this public quote form.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Cancellation is free until 7 days before the event. After that, the terms stated in your quote and invoice apply. Full cancellation terms will be published with the Terms & Cancellation page.",
    },
  ],
} as const;

export const closingCta = {
  heading:
    "Secure your private transport for Economic Forum, 18–22 January 2027",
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
  contactLine:
    "Contact: davos@ticar.com · US & CANADA +1 332 296 1375 · Whatsapp + 33 6 03 81 52 34",
  disclaimer:
    "TICAR is an independent transport provider, powered by Travel Kif, and is not affiliated with, endorsed by, or an official partner of the World Economic Forum.",
  contacts: {
    email: "davos@ticar.com",
    phoneUsCanada: "+1 332 296 1375",
    whatsapp: "+ 33 6 03 81 52 34",
  },
} as const;

export const unpublishedLegal = {
  privacy: "Privacy Policy",
  cookies: "Cookie Policy",
  terms: "Terms & Cancellation",
  message: "This page is not published yet.",
} as const;
