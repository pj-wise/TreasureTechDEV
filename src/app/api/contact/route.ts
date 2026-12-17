import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { contactSchema, type ContactData } from "@/lib/contact-schema";

/**
 * Lead intake. Delivery (any/all that are configured):
 *  - RESEND_API_KEY (+ CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL) → email via Resend REST API
 *  - CONTACT_WEBHOOK_URL → JSON POST (Zapier, Make, Slack, CRM…)
 * In development with nothing configured, submissions are logged to the console.
 * In production with nothing configured, returns 503 so the UI shows the direct-contact fallback.
 */

const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + 10 * 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

function toText(d: ContactData) {
  return [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "—"}`,
    `Business: ${d.company || "—"}`,
    `Project type: ${d.projectType}`,
    `Services: ${d.services.join(", ") || "—"}`,
    `Budget: ${d.budget || "—"}`,
    `Timeline: ${d.timeline || "—"}`,
    `Language: ${d.locale}`,
    "",
    d.message,
  ].join("\n");
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation", issues: parsed.error.issues.map((i) => ({ path: i.path, message: i.message })) }, { status: 422 });
  }
  const data = parsed.data;
  // Honeypot filled → pretend success, drop silently.
  if (data.website) return NextResponse.json({ ok: true });

  const tasks: Promise<Response>[] = [];
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY && CONTACT_FROM_EMAIL) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL || site.email],
          reply_to: data.email,
          subject: `New inquiry: ${data.projectType} — ${data.name}`,
          text: toText(data),
          html: `<pre style="font:14px/1.5 ui-monospace,monospace;white-space:pre-wrap">${esc(toText(data))}</pre>`,
        }),
      }),
    );
  }
  if (CONTACT_WEBHOOK_URL) {
    tasks.push(fetch(CONTACT_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, website: undefined, receivedAt: new Date().toISOString() }) }));
  }

  if (tasks.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] (no delivery configured — dev log only)\n" + toText(data));
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[contact] No delivery channel configured. Set RESEND_API_KEY + CONTACT_FROM_EMAIL or CONTACT_WEBHOOK_URL.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[contact] delivery failed", results);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
