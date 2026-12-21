import { consentCopy, quoteForm } from "@/content";
import {
  notifyGmail,
  notifyTelegram,
  sendZohoConfirmation,
  updateSheetStatuses,
  verifyTurnstile,
  writeSheet,
} from "@/lib/quote-deliver";
import { sheetsConfigured, turnstileConfigured } from "@/lib/quote-env";
import {
  marketSegment,
  parseLeadInput,
  validateLead,
  type QuoteLead,
} from "@/lib/quote-lead";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 8;

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function settle(
  task: () => Promise<"skipped" | "sent">,
): Promise<"skipped" | "sent" | "failed"> {
  try {
    return await task();
  } catch {
    return "failed";
  }
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, delivered: false, message: "Please wait before sending another request." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, delivered: false, message: "Unable to read this request." },
      { status: 400 },
    );
  }

  const input = parseLeadInput(body);
  if (!input) {
    return Response.json(
      { ok: false, delivered: false, message: "Unable to read this request." },
      { status: 400 },
    );
  }

  const invalid = validateLead(input);
  if (invalid) {
    return Response.json({ ok: false, delivered: false, message: invalid }, { status: 400 });
  }

  if (turnstileConfigured()) {
    const passed = await verifyTurnstile(input.turnstileToken, ip);
    if (!passed) {
      return Response.json(
        { ok: false, delivered: false, message: "Unable to submit this request." },
        { status: 400 },
      );
    }
  }

  if (!sheetsConfigured()) {
    return Response.json(
      { ok: false, delivered: false, message: quoteForm.unavailable },
      { status: 503 },
    );
  }

  const now = new Date().toISOString();
  const lead: QuoteLead = {
    ...input,
    leadId: crypto.randomUUID(),
    submittedAt: now,
    consentTextVersion: consentCopy.version,
    consentAt: now,
    marketSegment: marketSegment(input.country),
  };

  const statuses = {
    sheet: "sent" as "skipped" | "sent" | "failed",
    telegram: "skipped" as "skipped" | "sent" | "failed",
    gmail: "skipped" as "skipped" | "sent" | "failed",
    zoho: "skipped" as "skipped" | "sent" | "failed",
  };

  let updatedRange = "";
  try {
    const written = await writeSheet(lead, statuses);
    if (written.status !== "sent") {
      throw new Error("Sheet write skipped");
    }
    updatedRange = written.updatedRange;
  } catch {
    console.error("Quote sheet write failed", { leadId: lead.leadId });
    return Response.json(
      { ok: false, delivered: false, message: quoteForm.unavailable },
      { status: 503 },
    );
  }

  statuses.telegram = await settle(() => notifyTelegram(lead));
  statuses.gmail = await settle(() => notifyGmail(lead));
  statuses.zoho = await settle(() => sendZohoConfirmation(lead));

  if (statuses.telegram === "failed" || statuses.gmail === "failed" || statuses.zoho === "failed") {
    console.error("Quote notification failed", {
      leadId: lead.leadId,
      telegram: statuses.telegram,
      gmail: statuses.gmail,
      zoho: statuses.zoho,
    });
  }

  try {
    await updateSheetStatuses(lead, statuses, updatedRange);
  } catch {
    console.error("Quote sheet status update failed", { leadId: lead.leadId });
  }

  return Response.json({
    ok: true,
    delivered: true,
    message: quoteForm.received,
  });
}
