import { quoteForm } from "@/content";

export type QuoteLeadInput = {
  fullName: string;
  company: string;
  jobTitle: string;
  country: string;
  email: string;
  phone: string;
  channel: string;
  services: string[];
  arrivalAirport: string;
  arrivalDate: string;
  arrivalTime: string;
  arrivalFlight: string;
  departureAirport: string;
  departureDate: string;
  departureFlight: string;
  serviceStart: string;
  serviceEnd: string;
  delegationSize: string;
  suitcases: string;
  vClass: string;
  hotel: string;
  language: string;
  notes: string;
  privacy: boolean;
  marketing: boolean;
  honeypot: string;
  turnstileToken: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  gclid: string;
  landingPath: string;
  referrer: string;
};

export type QuoteLead = QuoteLeadInput & {
  leadId: string;
  submittedAt: string;
  consentTextVersion: string;
  consentAt: string;
  marketSegment: "United States" | "Singapore" | "Other";
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const serviceIds = new Set<string>(quoteForm.services.map((service) => service.id));

function daysBetween(start: string, end: string) {
  const startDate = new Date(`${start}T00:00:00Z`);
  const endDate = new Date(`${end}T00:00:00Z`);
  return Math.round((endDate.getTime() - startDate.getTime()) / 86400000) + 1;
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseLeadInput(body: unknown): QuoteLeadInput | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const services = Array.isArray(data.services)
    ? data.services.filter((item): item is string => typeof item === "string")
    : [];
  return {
    fullName: text(data.fullName),
    company: text(data.company),
    jobTitle: text(data.jobTitle),
    country: text(data.country),
    email: text(data.email),
    phone: text(data.phone),
    channel: text(data.channel) || "Email",
    services,
    arrivalAirport: text(data.arrivalAirport),
    arrivalDate: text(data.arrivalDate),
    arrivalTime: text(data.arrivalTime),
    arrivalFlight: text(data.arrivalFlight),
    departureAirport: text(data.departureAirport),
    departureDate: text(data.departureDate),
    departureFlight: text(data.departureFlight),
    serviceStart: text(data.serviceStart),
    serviceEnd: text(data.serviceEnd),
    delegationSize: text(data.delegationSize),
    suitcases: text(data.suitcases),
    vClass: text(data.vClass),
    hotel: text(data.hotel),
    language: text(data.language),
    notes: text(data.notes),
    privacy: data.privacy === true,
    marketing: data.marketing === true,
    honeypot: text(data.honeypot),
    turnstileToken: text(data.turnstileToken),
    utmSource: text(data.utmSource),
    utmMedium: text(data.utmMedium),
    utmCampaign: text(data.utmCampaign),
    utmContent: text(data.utmContent),
    utmTerm: text(data.utmTerm),
    gclid: text(data.gclid),
    landingPath: text(data.landingPath),
    referrer: text(data.referrer),
  };
}

export function validateLead(input: QuoteLeadInput) {
  if (input.honeypot) return "Unable to submit this request.";
  if (!input.fullName) return "Enter your full name.";
  if (!input.company) return "Enter your company or organization.";
  if (!input.country) return "Select the country of your organization.";
  if (!emailPattern.test(input.email)) return "Enter a valid business email.";
  if (!input.phone) return "Enter a phone or WhatsApp number.";
  if (input.services.length === 0 || input.services.some((id) => !serviceIds.has(id))) {
    return "Select at least one service.";
  }
  if (!input.arrivalAirport) return "Select an arrival airport.";
  if (!input.arrivalDate) return "Enter the arrival date.";
  if (!input.arrivalTime) return "Enter the arrival time.";
  if (input.arrivalAirport !== "Already in Davos" && !input.arrivalFlight) {
    return "Enter the arrival flight number.";
  }
  if (!input.serviceStart) return "Enter the service start date.";
  if (!input.serviceEnd) return "Enter the service end date.";
  if (input.serviceEnd < input.serviceStart) {
    return "The end date must be on or after the start date.";
  }
  const disposal = input.services.includes("daily") || input.services.includes("full-week");
  if (disposal && daysBetween(input.serviceStart, input.serviceEnd) < 3) {
    return "Chauffeur-at-disposal needs a minimum of 3 days.";
  }
  if (!input.delegationSize || Number(input.delegationSize) < 1) {
    return "Enter the delegation size.";
  }
  if (!input.vClass || Number(input.vClass) < 1) {
    return "Enter the number of V-Class vehicles.";
  }
  if (!input.privacy) return "Please agree to data processing for this request.";
  return null;
}

export function marketSegment(country: string): QuoteLead["marketSegment"] {
  if (country === "United States") return "United States";
  if (country === "Singapore") return "Singapore";
  return "Other";
}

export function sheetRow(lead: QuoteLead, statuses: Record<string, string>) {
  return [
    lead.leadId,
    lead.submittedAt,
    lead.fullName,
    lead.company,
    lead.jobTitle,
    lead.country,
    lead.email,
    lead.phone,
    lead.channel,
    lead.services.join(", "),
    lead.arrivalAirport,
    lead.arrivalDate,
    lead.arrivalTime,
    lead.arrivalFlight,
    lead.departureAirport,
    lead.departureDate,
    lead.departureFlight,
    lead.serviceStart,
    lead.serviceEnd,
    lead.delegationSize,
    lead.suitcases,
    lead.vClass,
    lead.hotel,
    lead.language,
    lead.notes,
    String(lead.privacy),
    String(lead.marketing),
    lead.consentTextVersion,
    lead.consentAt,
    lead.utmSource,
    lead.utmMedium,
    lead.utmCampaign,
    lead.utmContent,
    lead.utmTerm,
    lead.gclid,
    lead.landingPath,
    lead.referrer,
    lead.marketSegment,
    statuses.sheet,
    statuses.telegram,
    statuses.gmail,
    statuses.zoho,
  ];
}
