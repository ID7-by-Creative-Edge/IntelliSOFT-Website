import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const FIELDS = ["name", "phone", "email", "organisation", "role", "country", "source", "message"] as const;
const MAX = { name: 120, phone: 40, email: 160, organisation: 160, role: 120, country: 80, source: 120, message: 4000 } as const;

const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;
const MAX_TRACKED_IPS = 10_000;

// Best-effort per-instance rate limit; swap for a shared store if deployed across instances.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > MAX_TRACKED_IPS) {
    for (const [key, times] of hits) if (now - (times.at(-1) ?? 0) > RATE_WINDOW_MS) hits.delete(key);
  }
  return false;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  // Caddy appends the real client IP, so the last entry is the one it saw, not whatever the client sent.
  const ip = req.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean).at(-1) ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const eventId = randomUUID();
  // Honeypot filled: pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website) return NextResponse.json({ ok: true, eventId });

  const lead = Object.fromEntries(FIELDS.map((f) => [f, clean(body[f], MAX[f])])) as Record<(typeof FIELDS)[number], string>;
  // `message` may legitimately contain newlines
  lead.message = typeof body.message === "string" ? body.message.trim().slice(0, MAX.message) : "";
  // Newsletter form only sends an email. Fill name/message so it passes the check below and lands in the inbox like a normal lead.
  const newsletter = body.kind === "newsletter";
  if (newsletter) {
    lead.name = "Newsletter subscriber";
    lead.message = "Please add this address to the newsletter.";
  }
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email) || !lead.message) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  // Skip empty fields (only the contact form sends country/source). Always print message, even if blank.
  const text = [
    `New website enquiry (${eventId})`,
    "",
    ...FIELDS.filter((f) => lead[f] || f === "message").map((f) => `${f}: ${lead[f]}`),
    "",
    `page: ${clean(body.page, 200)}`,
    `attribution: ${JSON.stringify(body.attribution ?? {}).slice(0, 2000)}`,
  ].join("\n");

  // Some forms ask for a different inbox (audience pages -> LEAD_AUDIENCE_EMAIL). The client sends a key,
  // never the address itself, so the address is never exposed in the page.
  const RECIPIENTS: Record<string, string | undefined> = { audience: process.env.LEAD_AUDIENCE_EMAIL };
  const requestedRecipient = typeof body.recipient === "string" ? body.recipient : "";
  const toEmail = RECIPIENTS[requestedRecipient] ?? process.env.LEAD_TO_EMAIL ?? "";

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !toEmail) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[lead] SMTP not configured, logging instead:\n" + text);
      return NextResponse.json({ ok: true, eventId });
    }
    console.error("[lead] SMTP not configured");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      // Name sent in the SMTP greeting (EHLO). Without it nodemailer uses the server's hostname, and if that has no dot
      // it falls back to "[127.0.0.1]", which Google's SMTP relay rejects with "421 4.7.0 Try again later".
      name: smtpGreetingName(),
    });
    await transport.sendMail({
      from: LEAD_FROM_EMAIL ?? toEmail,
      to: toEmail,
      replyTo: lead.email,
      subject: newsletter ? `Newsletter sign-up: ${lead.email}` : `Website enquiry from ${lead.name}`,
      text,
    });
    return NextResponse.json({ ok: true, eventId });
  } catch (err) {
    console.error("[lead] send failed:", (err as Error).message);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}

// SMTP_HELO_NAME if set, else the site's own hostname (e.g. intellisoftkenya.com), else nodemailer's default.
function smtpGreetingName(): string | undefined {
  if (process.env.SMTP_HELO_NAME) return process.env.SMTP_HELO_NAME;
  try {
    const host = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "").hostname;
    return host.includes(".") ? host : undefined;
  } catch {
    return undefined;
  }
}
