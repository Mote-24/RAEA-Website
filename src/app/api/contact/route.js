import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema, fieldErrors } from "@/lib/contact-schema";

/* POST /api/contact
   200 {ok:true} · 400 {ok:false, error, fields?} · 429 rate-limited · 500 provider failure */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/* In-memory, per server instance. Good enough to stop a single bot hammering
   the form; it resets on cold start and isn't shared across instances. Move to
   Vercel KV / Upstash if real abuse shows up. */
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function clientIp(req) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd && fwd.split(",")[0].trim()) || req.headers.get("x-real-ip") || "unknown";
}

const json = (body, status = 200) => NextResponse.json(body, { status });

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Request body must be JSON." }, 400);
  }
  if (!body || typeof body !== "object") {
    return json({ ok: false, error: "Request body must be a JSON object." }, 400);
  }

  // Honeypot filled: pretend it worked, send nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return json({ ok: true });
  }

  if (rateLimited(clientIp(req))) {
    return json(
      { ok: false, error: "Too many messages from this connection. Try again in a few minutes." },
      429
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, error: "Some fields need fixing.", fields: fieldErrors(parsed.error) },
      400
    );
  }
  const { name, email, topic, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "ihsraea@gmail.com";
  const from = process.env.CONTACT_FROM || "RAEA <onboarding@resend.dev>";
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return json(
      { ok: false, error: "The message service isn't configured yet. Please email ihsraea@gmail.com directly." },
      500
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      // Visitor goes in reply-to, never from, so Gmail doesn't flag it as spoofed.
      replyTo: email,
      subject: `[RAEA website] ${topic} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}\n\n— Sent from the Contact form on the RAEA website`,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return json({ ok: false, error: "The message couldn't be sent. Please try again in a minute." }, 500);
    }
  } catch (err) {
    console.error("[contact] send failed:", err);
    return json({ ok: false, error: "The message couldn't be sent. Please try again in a minute." }, 500);
  }

  return json({ ok: true });
}
