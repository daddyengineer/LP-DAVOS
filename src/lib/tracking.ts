import { readConsent } from "@/lib/consent";

export type TrackingConfig = {
  umamiWebsiteId: string;
  umamiScriptUrl: string;
  adsId: string;
  adsConversionLabel: string;
  adsWhatsappConversionLabel: string;
};

let activeTrackingConfig: TrackingConfig | null = null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    umami?: {
      track: (event: string, data?: Record<string, string>) => void;
    };
  }
}

function present(value: string) {
  return value.trim().length > 0;
}

function loadScript(src: string, attrs: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src.replace(/"/g, "")}"]`)) return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  for (const [key, value] of Object.entries(attrs)) {
    script.setAttribute(key, value);
  }
  document.head.appendChild(script);
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

export function applyConsentMode(granted: boolean) {
  ensureGtag();
  const state = granted ? "granted" : "denied";
  window.gtag?.("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500,
  });
  window.gtag?.("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
}

export function syncTracking(config: TrackingConfig) {
  activeTrackingConfig = config;
  const consent = readConsent();
  const analyticsAllowed = Boolean(consent?.analytics);
  const adsAllowed = Boolean(consent?.ads);

  if (analyticsAllowed && present(config.umamiWebsiteId) && present(config.umamiScriptUrl)) {
    loadScript(config.umamiScriptUrl, {
      defer: "true",
      "data-website-id": config.umamiWebsiteId,
    });
  }

  if (adsAllowed && present(config.adsId)) {
    applyConsentMode(true);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.adsId)}`);
    window.gtag?.("js", new Date());
    window.gtag?.("config", config.adsId);
  } else if (present(config.adsId) && consent && !adsAllowed) {
    applyConsentMode(false);
  }
}

export function trackEvent(name: string) {
  const consent = readConsent();
  if (!consent?.analytics) return;
  window.umami?.track(name);
}

function fireAdsConversion(adsId: string, label: string) {
  try {
    const consent = readConsent();
    if (!consent?.ads) return;
    if (!present(adsId) || !present(label)) return;
    if (typeof window.gtag !== "function") return;
    window.gtag("event", "conversion", {
      send_to: `${adsId}/${label}`,
    });
  } catch {
    // Conversion must never break the quote form or WhatsApp click.
  }
}

export function trackAdsWhatsappConversion() {
  fireAdsConversion(
    activeTrackingConfig?.adsId ?? "",
    activeTrackingConfig?.adsWhatsappConversionLabel ?? "",
  );
}
