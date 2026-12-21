import { consentCopy } from "@/content";

export const CONSENT_STORAGE_KEY = "ticar-davos-consent";

export type ConsentChoice = {
  analytics: boolean;
  ads: boolean;
  version: string;
  at: string;
};

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentChoice;
    if (
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.ads !== "boolean" ||
      typeof parsed.version !== "string" ||
      typeof parsed.at !== "string"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean, ads: boolean): ConsentChoice {
  const record: ConsentChoice = {
    analytics,
    ads,
    version: consentCopy.version,
    at: new Date().toISOString(),
  };
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  window.dispatchEvent(new CustomEvent("ticar:consent", { detail: record }));
  return record;
}

export function openConsentSettings() {
  window.dispatchEvent(new Event("ticar:consent-open"));
}
