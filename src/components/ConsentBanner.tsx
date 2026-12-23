"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { consentCopy } from "@/content";
import {
  CONSENT_STORAGE_KEY,
  openConsentSettings,
  readConsent,
  writeConsent,
} from "@/lib/consent";
import {
  syncTracking,
  trackAdsWhatsappConversion,
  trackEvent,
  type TrackingConfig,
} from "@/lib/tracking";
import styles from "./consent.module.css";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("ticar:consent", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("ticar:consent", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getConsentSnapshot() {
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? "";
}

function getServerConsentSnapshot() {
  return "__pending__";
}

function subscribeHydrated() {
  return () => {};
}

function getHydratedSnapshot() {
  return true;
}

function getServerHydratedSnapshot() {
  return false;
}

export function ConsentBanner({
  umamiWebsiteId,
  umamiScriptUrl,
  adsId,
  adsConversionLabel,
  adsWhatsappConversionLabel,
}: TrackingConfig) {
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    getHydratedSnapshot,
    getServerHydratedSnapshot,
  );
  const stored = useSyncExternalStore(
    subscribe,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const pending = stored === "__pending__";
  const hasChoice = Boolean(stored) && stored !== "__pending__";
  const open = !pending && (!hasChoice || settingsOpen);

  useEffect(() => {
    const nextConfig = {
      umamiWebsiteId,
      umamiScriptUrl,
      adsId,
      adsConversionLabel,
      adsWhatsappConversionLabel,
    };
    if (readConsent()) syncTracking(nextConfig);

    const reopen = () => setSettingsOpen(true);
    const onConsent = () => {
      setSettingsOpen(false);
      syncTracking(nextConfig);
    };
    window.addEventListener("ticar:consent-open", reopen);
    window.addEventListener("ticar:consent", onConsent);
    return () => {
      window.removeEventListener("ticar:consent-open", reopen);
      window.removeEventListener("ticar:consent", onConsent);
    };
  }, [umamiWebsiteId, umamiScriptUrl, adsId, adsConversionLabel, adsWhatsappConversionLabel]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href === "#quote" || href.endsWith("#quote")) trackEvent("request_quote_click");
      if (href.includes("wa.me")) {
        trackEvent("whatsapp_click");
        trackAdsWhatsappConversion();
      }
      if (href.startsWith("mailto:")) trackEvent("email_click");
      if (href.startsWith("tel:")) trackEvent("phone_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function choose(accepted: boolean) {
    writeConsent(accepted, accepted);
    syncTracking({
      umamiWebsiteId,
      umamiScriptUrl,
      adsId,
      adsConversionLabel,
      adsWhatsappConversionLabel,
    });
    setSettingsOpen(false);
  }

  if (!hydrated || pending) return null;

  if (!open) {
    return (
      <button className={styles.settings} type="button" onClick={openConsentSettings}>
        {consentCopy.settings}
      </button>
    );
  }

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-body"
    >
      <p id="consent-title" className={styles.title}>
        {consentCopy.title}
      </p>
      <p id="consent-body" className={styles.body}>
        {consentCopy.body}{" "}
        <Link href="/cookies">{consentCopy.cookiePolicy}</Link>
        {" · "}
        <Link href="/privacy">{consentCopy.privacyPolicy}</Link>
      </p>
      <div className={styles.actions}>
        <button className={styles.reject} type="button" onClick={() => choose(false)}>
          {consentCopy.reject}
        </button>
        <button className={styles.accept} type="button" onClick={() => choose(true)}>
          {consentCopy.accept}
        </button>
      </div>
    </div>
  );
}
