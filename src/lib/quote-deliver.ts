import { createSign } from "node:crypto";
import {
  gmailConfigured,
  quoteEnv,
  sheetsConfigured,
  telegramConfigured,
  turnstileConfigured,
  zohoConfigured,
} from "@/lib/quote-env";
import { sheetRow, type QuoteLead } from "@/lib/quote-lead";

type Status = "skipped" | "sent" | "failed";

function base64url(value: string | Buffer) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function googleAccessToken(scope: string, clientEmail: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64url(
    JSON.stringify({
      iss: clientEmail,
      scope,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const jwt = `${header}.${claim}.${base64url(signer.sign(privateKey))}`;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!response.ok) throw new Error("Google token request failed");
  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("Google token missing");
  return data.access_token;
}

export async function verifyTurnstile(token: string, ip: string) {
  if (!turnstileConfigured()) return true;
  if (!token) return false;
  const env = quoteEnv();
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: env.turnstileSecretKey,
      response: token,
      remoteip: ip,
    }),
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return data.success === true;
}

async function sheetsToken() {
  const env = quoteEnv();
  return googleAccessToken(
    "https://www.googleapis.com/auth/spreadsheets",
    env.sheetsClientEmail,
    env.sheetsPrivateKey,
  );
}

export async function writeSheet(lead: QuoteLead, statuses: Record<string, Status>) {
  if (!sheetsConfigured()) return { status: "skipped" as const, updatedRange: "" };
  const env = quoteEnv();
  const token = await sheetsToken();
  const range = encodeURIComponent(`${env.sheetsTabName}!A1`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${env.sheetsSpreadsheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [sheetRow(lead, statuses)] }),
  });
  if (!response.ok) throw new Error("Sheet append failed");
  const data = (await response.json()) as { updates?: { updatedRange?: string } };
  return { status: "sent" as const, updatedRange: data.updates?.updatedRange ?? "" };
}

export async function updateSheetStatuses(
  lead: QuoteLead,
  statuses: Record<string, Status>,
  updatedRange: string,
) {
  if (!sheetsConfigured() || !updatedRange) return;
  const env = quoteEnv();
  const token = await sheetsToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${env.sheetsSpreadsheetId}/values/${encodeURIComponent(updatedRange)}?valueInputOption=RAW`;
  const response = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [sheetRow(lead, statuses)] }),
  });
  if (!response.ok) throw new Error("Sheet status update failed");
}

export async function notifyTelegram(lead: QuoteLead) {
  if (!telegramConfigured()) return "skipped" as const;
  const env = quoteEnv();
  const text = [
    `Davos quote ${lead.leadId}`,
    `Time: ${lead.submittedAt}`,
    `Company: ${lead.company}`,
    `Country: ${lead.country}`,
    `Service: ${lead.services.join(", ")}`,
    `Dates: ${lead.serviceStart} to ${lead.serviceEnd}`,
    `V-Class: ${lead.vClass}`,
    `Channel: ${lead.channel}`,
  ].join("\n");
  const response = await fetch(
    `https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.telegramChatId, text }),
    },
  );
  if (!response.ok) throw new Error("Telegram send failed");
  return "sent" as const;
}

async function gmailAccessToken() {
  const env = quoteEnv();
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.gmailClientId,
      client_secret: env.gmailClientSecret,
      refresh_token: env.gmailRefreshToken,
      grant_type: "refresh_token",
    }),
  });
  if (!response.ok) throw new Error("Gmail token request failed");
  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("Gmail token missing");
  return data.access_token;
}

export async function notifyGmail(lead: QuoteLead) {
  if (!gmailConfigured()) return "skipped" as const;
  const env = quoteEnv();
  const subject = `[Davos 2027] Quote request – ${lead.company} – ${lead.country}`;
  const body = [
    `Lead: ${lead.leadId}`,
    `Company: ${lead.company}`,
    `Country: ${lead.country}`,
    `Service: ${lead.services.join(", ")}`,
    `Dates: ${lead.serviceStart} to ${lead.serviceEnd}`,
    `V-Class: ${lead.vClass}`,
    `Channel: ${lead.channel}`,
  ].join("\n");
  const mime = [
    `To: ${env.gmailNotifyTo}`,
    `Subject: ${subject}`,
    "Content-Type: text/plain; charset=utf-8",
    "",
    body,
  ].join("\r\n");
  const token = await gmailAccessToken();
  const response = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw: base64url(mime) }),
    },
  );
  if (!response.ok) throw new Error("Gmail send failed");
  return "sent" as const;
}

export async function sendZohoConfirmation(lead: QuoteLead) {
  if (!zohoConfigured()) return "skipped" as const;
  const env = quoteEnv();
  const text = [
    `Hello ${lead.fullName},`,
    "",
    "We received your Davos quote request.",
    `Company: ${lead.company}`,
    `Service: ${lead.services.join(", ")}`,
    `Dates: ${lead.serviceStart} to ${lead.serviceEnd}`,
    "",
    "We reply with a written quote in CHF within 2 hours.",
    "Your booking is confirmed only after you accept the quote and the invoice is issued.",
  ].join("\n");
  const response = await fetch("https://cpaas.zoho.com/v1.1/email", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Zoho-enczapikey ${env.zohoApiKey}`,
    },
    body: JSON.stringify({
      from: { address: env.zohoFromEmail, name: "TICAR" },
      to: [{ email_address: { address: lead.email, name: lead.fullName } }],
      subject: "We received your Davos quote request",
      textbody: text,
    }),
  });
  if (!response.ok) throw new Error("Zoho confirmation failed");
  return "sent" as const;
}
