"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { countries } from "@/content/countries";
import { quoteForm } from "@/content";
import { readConsent } from "@/lib/consent";
import { trackEvent } from "@/lib/tracking";
import styles from "@/app/landing.module.css";

type ServiceId = (typeof quoteForm.services)[number]["id"];

type FormState = {
  fullName: string;
  company: string;
  jobTitle: string;
  country: string;
  email: string;
  phone: string;
  channel: string;
  services: ServiceId[];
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
};

const emptyForm: FormState = {
  fullName: "",
  company: "",
  jobTitle: "",
  country: "",
  email: "",
  phone: "",
  channel: "Email",
  services: [],
  arrivalAirport: "",
  arrivalDate: "",
  arrivalTime: "",
  arrivalFlight: "",
  departureAirport: "",
  departureDate: "",
  departureFlight: "",
  serviceStart: "",
  serviceEnd: "",
  delegationSize: "",
  suitcases: "",
  vClass: "1",
  hotel: "",
  language: "",
  notes: "",
  privacy: false,
  marketing: false,
  honeypot: "",
};

function daysBetween(start: string, end: string) {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  return Math.round((endDate.getTime() - startDate.getTime()) / 86400000) + 1;
}

export function QuoteForm({
  turnstileSiteKey = "",
  adsId = "",
  adsConversionLabel = "",
}: {
  turnstileSiteKey?: string;
  adsId?: string;
  adsConversionLabel?: string;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [started, setStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    const markDelegation = () => {
      setForm((current) =>
        current.services.includes("multiple")
          ? current
          : { ...current, services: [...current.services, "multiple"] },
      );
    };
    window.addEventListener("ticar:delegation", markDelegation);
    return () => window.removeEventListener("ticar:delegation", markDelegation);
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey) return;
    const existing = document.querySelector('script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      document.head.appendChild(script);
    }
    const timer = window.setInterval(() => {
      const turnstile = (
        window as Window & {
          turnstile?: {
            render: (element: string, options: { sitekey: string; callback: (token: string) => void }) => void;
          };
        }
      ).turnstile;
      const mount = document.getElementById("turnstile-widget");
      if (!turnstile || !mount || mount.childElementCount > 0) return;
      turnstile.render("#turnstile-widget", {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
      });
      window.clearInterval(timer);
    }, 200);
    return () => window.clearInterval(timer);
  }, [turnstileSiteKey, step]);

  const needsDisposal = useMemo(
    () => form.services.includes("daily") || form.services.includes("full-week"),
    [form.services],
  );

  function markStarted() {
    if (started) return;
    setStarted(true);
    trackEvent("quote_form_start");
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    markStarted();
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleService(id: ServiceId) {
    markStarted();
    setForm((current) => ({
      ...current,
      services: current.services.includes(id)
        ? current.services.filter((item) => item !== id)
        : [...current.services, id],
    }));
  }

  function validateStep1() {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!form.company.trim()) next.company = "Enter your company or organization.";
    if (!form.country) next.country = "Select the country of your organization.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid business email.";
    }
    if (!form.phone.trim()) next.phone = "Enter a phone or WhatsApp number.";
    if (form.services.length === 0) next.services = "Select at least one service.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(first)?.scrollIntoView({ block: "center" });
    }
    return Object.keys(next).length === 0;
  }

  function validateStep2() {
    const next: Record<string, string> = {};
    if (!form.arrivalAirport) next.arrivalAirport = "Select an arrival airport.";
    if (!form.arrivalDate) next.arrivalDate = "Enter the arrival date.";
    if (!form.arrivalTime) next.arrivalTime = "Enter the arrival time.";
    if (form.arrivalAirport && form.arrivalAirport !== "Already in Davos" && !form.arrivalFlight.trim()) {
      next.arrivalFlight = "Enter the arrival flight number.";
    }
    if (!form.serviceStart) next.serviceStart = "Enter the service start date.";
    if (!form.serviceEnd) next.serviceEnd = "Enter the service end date.";
    if (form.serviceStart && form.serviceEnd && form.serviceEnd < form.serviceStart) {
      next.serviceEnd = "The end date must be on or after the start date.";
    }
    if (
      needsDisposal &&
      form.serviceStart &&
      form.serviceEnd &&
      daysBetween(form.serviceStart, form.serviceEnd) < 3
    ) {
      next.serviceEnd = "Chauffeur-at-disposal needs a minimum of 3 days.";
    }
    if (!form.delegationSize || Number(form.delegationSize) < 1) {
      next.delegationSize = "Enter the delegation size.";
    }
    if (!form.vClass || Number(form.vClass) < 1) {
      next.vClass = "Enter the number of V-Class vehicles.";
    }
    if (!form.privacy) next.privacy = "Please agree to data processing for this request.";
    if (form.honeypot) next.honeypot = "Unable to submit this request.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(first)?.scrollIntoView({ block: "center" });
    }
    return Object.keys(next).length === 0;
  }

  function onContinue(event: FormEvent) {
    event.preventDefault();
    if (validateStep1()) {
      setStep(2);
      setStatus("");
      trackEvent("quote_form_step_2");
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validateStep2()) return;
    setSubmitting(true);
    setStatus("");
    const params = new URLSearchParams(window.location.search);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          turnstileToken,
          utmSource: params.get("utm_source") ?? "",
          utmMedium: params.get("utm_medium") ?? "",
          utmCampaign: params.get("utm_campaign") ?? "",
          utmContent: params.get("utm_content") ?? "",
          utmTerm: params.get("utm_term") ?? "",
          gclid: params.get("gclid") ?? "",
          landingPath: window.location.pathname,
          referrer: document.referrer,
        }),
      });
      const data = (await response.json()) as { delivered?: boolean; message?: string };
      if (data.delivered) {
        setStatus(data.message || quoteForm.received);
        trackEvent("quote_form_submit");
        try {
          if (
            readConsent()?.ads &&
            adsId.trim() &&
            adsConversionLabel.trim() &&
            typeof window.gtag === "function"
          ) {
            window.gtag("event", "conversion", {
              send_to: `${adsId}/${adsConversionLabel}`,
            });
          }
        } catch {
          // Conversion must never break a successful quote submit.
        }
      } else {
        setStatus(data.message || quoteForm.unavailable);
      }
    } catch {
      setStatus(quoteForm.submitError);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.formCard} onSubmit={step === 1 ? onContinue : onSubmit} noValidate>
      <div>
        <p className={styles.stepLabel}>
          {step === 1 ? quoteForm.step1Label : quoteForm.step2Label}
        </p>
        <div className={styles.progress} aria-hidden="true">
          <div className={`${styles.progressSeg} ${styles.progressOn}`} />
          <div className={`${styles.progressSeg} ${step === 2 ? styles.progressOn : ""}`} />
        </div>
      </div>

      {step === 1 ? (
        <>
          <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className={styles.groupTitle}>{quoteForm.contactGroup}</legend>
            <div className={styles.fieldGrid}>
              <Field
                id="fullName"
                label={quoteForm.labels.fullName}
                value={form.fullName}
                placeholder={quoteForm.placeholders.fullName}
                error={errors.fullName}
                onChange={(value) => update("fullName", value)}
              />
              <Field
                id="company"
                label={quoteForm.labels.company}
                value={form.company}
                placeholder={quoteForm.placeholders.company}
                error={errors.company}
                onChange={(value) => update("company", value)}
              />
              <Field
                id="jobTitle"
                label={quoteForm.labels.jobTitle}
                value={form.jobTitle}
                placeholder={quoteForm.placeholders.jobTitle}
                onChange={(value) => update("jobTitle", value)}
              />
              <div className={styles.field}>
                <label htmlFor="country">{quoteForm.labels.country}</label>
                <select
                  id="country"
                  value={form.country}
                  onChange={(event) => update("country", event.target.value)}
                >
                  <option value="">{quoteForm.placeholders.country}</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                {errors.country ? <p className={styles.fieldError}>{errors.country}</p> : null}
              </div>
              <Field
                id="email"
                type="email"
                label={quoteForm.labels.email}
                value={form.email}
                placeholder={quoteForm.placeholders.email}
                error={errors.email}
                onChange={(value) => update("email", value)}
              />
              <Field
                id="phone"
                type="tel"
                label={quoteForm.labels.phone}
                value={form.phone}
                placeholder={quoteForm.placeholders.phone}
                error={errors.phone}
                onChange={(value) => update("phone", value)}
              />
            </div>
            <fieldset className={styles.choices}>
              <legend className={styles.choiceLegend}>{quoteForm.labels.channel}</legend>
              {quoteForm.contactChannels.map((channel) => (
                <label key={channel} className={styles.choice}>
                  <input
                    type="radio"
                    name="channel"
                    checked={form.channel === channel}
                    onChange={() => update("channel", channel)}
                  />
                  {channel}
                </label>
              ))}
            </fieldset>
          </fieldset>
          <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className={styles.groupTitle}>{quoteForm.serviceGroup}</legend>
            <p className={styles.choiceLegend}>{quoteForm.labels.services}</p>
            <div className={styles.checks} id="services">
              {quoteForm.services.map((service) => (
                <label key={service.id} className={styles.choice}>
                  <input
                    type="checkbox"
                    checked={form.services.includes(service.id)}
                    onChange={() => toggleService(service.id)}
                  />
                  {service.label}
                </label>
              ))}
            </div>
            {errors.services ? <p className={styles.fieldError}>{errors.services}</p> : null}
          </fieldset>
          <button className={`${styles.btn} ${styles.btnNavy} ${styles.btnBlock}`} type="submit">
            {quoteForm.continueLabel}
          </button>
        </>
      ) : (
        <>
          <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className={styles.groupTitle}>{quoteForm.travelGroup}</legend>
            <div className={styles.fieldGrid}>
              <div className={styles.field}>
                <label htmlFor="arrivalAirport">{quoteForm.labels.arrivalAirport}</label>
                <select
                  id="arrivalAirport"
                  value={form.arrivalAirport}
                  onChange={(event) => update("arrivalAirport", event.target.value)}
                >
                  <option value="">{quoteForm.placeholders.arrivalAirport}</option>
                  {quoteForm.airports.map((airport) => (
                    <option key={airport} value={airport}>
                      {airport}
                    </option>
                  ))}
                </select>
                {errors.arrivalAirport ? (
                  <p className={styles.fieldError}>{errors.arrivalAirport}</p>
                ) : null}
              </div>
              <Field
                id="arrivalDate"
                type="date"
                label={quoteForm.labels.arrivalDate}
                value={form.arrivalDate}
                error={errors.arrivalDate}
                onChange={(value) => update("arrivalDate", value)}
              />
              <Field
                id="arrivalTime"
                type="time"
                label={quoteForm.labels.arrivalTime}
                value={form.arrivalTime}
                error={errors.arrivalTime}
                onChange={(value) => update("arrivalTime", value)}
              />
              <Field
                id="arrivalFlight"
                label={
                  form.arrivalAirport && form.arrivalAirport !== "Already in Davos"
                    ? `${quoteForm.labels.arrivalFlight} *`
                    : quoteForm.labels.arrivalFlight
                }
                value={form.arrivalFlight}
                placeholder={quoteForm.placeholders.arrivalFlight}
                error={errors.arrivalFlight}
                onChange={(value) => update("arrivalFlight", value)}
              />
              <div className={styles.field}>
                <label htmlFor="departureAirport">{quoteForm.labels.departureAirport}</label>
                <select
                  id="departureAirport"
                  value={form.departureAirport}
                  onChange={(event) => update("departureAirport", event.target.value)}
                >
                  <option value="">Select airport</option>
                  {quoteForm.airports
                    .filter((airport) => airport !== "Already in Davos")
                    .map((airport) => (
                      <option key={airport} value={airport}>
                        {airport}
                      </option>
                    ))}
                </select>
              </div>
              <Field
                id="departureDate"
                type="date"
                label={quoteForm.labels.departureDate}
                value={form.departureDate}
                onChange={(value) => update("departureDate", value)}
              />
              <Field
                id="departureFlight"
                label={quoteForm.labels.departureFlight}
                value={form.departureFlight}
                onChange={(value) => update("departureFlight", value)}
              />
              <Field
                id="serviceStart"
                type="date"
                label={quoteForm.labels.serviceStart}
                value={form.serviceStart}
                error={errors.serviceStart}
                onChange={(value) => update("serviceStart", value)}
              />
              <Field
                id="serviceEnd"
                type="date"
                label={quoteForm.labels.serviceEnd}
                value={form.serviceEnd}
                error={errors.serviceEnd}
                onChange={(value) => update("serviceEnd", value)}
              />
              <Field
                id="delegationSize"
                type="number"
                label={quoteForm.labels.delegationSize}
                value={form.delegationSize}
                placeholder={quoteForm.placeholders.number}
                error={errors.delegationSize}
                onChange={(value) => update("delegationSize", value)}
              />
              <Field
                id="suitcases"
                type="number"
                label={quoteForm.labels.suitcases}
                value={form.suitcases}
                placeholder={quoteForm.placeholders.number}
                onChange={(value) => update("suitcases", value)}
              />
              <Field
                id="vClass"
                type="number"
                label={quoteForm.labels.vClass}
                value={form.vClass}
                placeholder={quoteForm.placeholders.vClass}
                error={errors.vClass}
                onChange={(value) => update("vClass", value)}
              />
            </div>
            <div style={{ marginTop: 16 }}>
              <Field
                id="hotel"
                label={quoteForm.labels.hotel}
                value={form.hotel}
                placeholder={quoteForm.placeholders.hotel}
                onChange={(value) => update("hotel", value)}
              />
            </div>
          </fieldset>
          <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className={styles.groupTitle}>{quoteForm.additionalGroup}</legend>
            <div className={styles.field}>
              <label htmlFor="language">{quoteForm.labels.language}</label>
              <select
                id="language"
                value={form.language}
                onChange={(event) => update("language", event.target.value)}
              >
                <option value="">{quoteForm.placeholders.language}</option>
                {quoteForm.languages.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="notes">{quoteForm.labels.notes}</label>
              <textarea
                id="notes"
                value={form.notes}
                placeholder={quoteForm.placeholders.notes}
                onChange={(event) => update("notes", event.target.value)}
              />
            </div>
          </fieldset>
          <div className={styles.permitNote}>
            <span aria-hidden="true">ⓘ</span>
            <p style={{ margin: 0 }}>{quoteForm.permitNote}</p>
          </div>
          <div className={styles.checks}>
            <label className={styles.choice} id="privacy">
              <input
                type="checkbox"
                checked={form.privacy}
                onChange={(event) => update("privacy", event.target.checked)}
              />
              <span>
                I agree that TICAR / Travel Kif SAS may process my data to respond to this
                request, as described in the <Link href="/privacy">Privacy Policy</Link>. *
              </span>
            </label>
            {errors.privacy ? <p className={styles.fieldError}>{errors.privacy}</p> : null}
            <label className={styles.choice}>
              <input
                type="checkbox"
                checked={form.marketing}
                onChange={(event) => update("marketing", event.target.checked)}
              />
              {quoteForm.marketingConsent}
            </label>
          </div>
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="companyWebsite">Company website</label>
            <input
              id="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={form.honeypot}
              onChange={(event) => update("honeypot", event.target.value)}
            />
          </div>
          {turnstileSiteKey ? <div id="turnstile-widget" /> : null}
          <div className={styles.formActions}>
            <button
              className={`${styles.btn} ${styles.btnOutline}`}
              type="button"
              onClick={() => {
                setStep(1);
                setStatus("");
              }}
            >
              {quoteForm.backLabel}
            </button>
            <button className={`${styles.btn} ${styles.btnNavy}`} type="submit" disabled={submitting}>
              {quoteForm.submitLabel}
            </button>
          </div>
          {status ? <p className={styles.formStatus}>{status}</p> : null}
          <p className={styles.formFoot}>{quoteForm.footnote}</p>
        </>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  type?: string;
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <p className={styles.fieldError}>{error}</p> : null}
    </div>
  );
}
