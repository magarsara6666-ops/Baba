import { z } from "zod";

const inputSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
  marketingConsent: z.boolean().default(false),
  website: z.string().max(0).optional(),
  requestId: z.string().uuid(),
});

const clinicEmail = "deepsaraclinic@magarsara.com";
const from = "Deepsara Clinic <consultation@send.magarsara.com>";
const groupId = "206755916341576771";

// Best-effort per-instance limits. No patient details are logged.
const attempts = new Map<string, { count: number; until: number }>();
function allow(key: string, max: number) {
  const now = Date.now();
  if (attempts.size > 2000) {
    for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
    if (attempts.size > 2000) return false;
  }
  const prev = attempts.get(key);
  if (!prev || prev.until <= now) {
    attempts.set(key, { count: 1, until: now + 60_000 });
    return true;
  }
  if (prev.count >= max) return false;
  prev.count++;
  return true;
}

function json(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return json({ error: "This request is not allowed." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json({ error: "Unsupported request format." }, 415);

  let raw: string;
  let body: unknown;
  try {
    raw = await request.text();
    if (raw.length > 4096) return json({ error: "Request too large." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Please check your name, email and consent." }, 400);

  const { name, email, marketingConsent, requestId } = parsed.data;
  if (/[\r\n]/.test(name)) return json({ error: "Please enter a valid name." }, 400);
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow("ip:" + ip, 10) || !allow("email:" + email.toLowerCase(), 3))
    return json({ error: "Too many requests. Please wait a minute and try again." }, 429);

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return json({ error: "Email service is not ready. Please contact the clinic directly." }, 503);

  try {
    // Batch acceptance and idempotency prevent a partial or duplicate send on retries.
    const response = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + resendKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "consultation/" + requestId,
      },
      body: JSON.stringify([
        {
          from, to: [clinicEmail], reply_to: email,
          subject: "New consultation request — Deepsara Clinic",
          text: "A visitor has requested a consultation.\n\nName: " + name + "\nEmail: " + email + "\n\nPlease contact the visitor directly to arrange next steps. Do not request clinical information over unsecured email.",
        },
        {
          from, to: [email], reply_to: clinicEmail,
          subject: "Thank you for contacting Deepsara Clinic",
          text: "Hello " + name + ",\n\nThank you for requesting a consultation with Deepsara Multispeciality and Laser Clinic. Our team will contact you to arrange next steps. This message is an acknowledgement, not a confirmed appointment. Please do not send medical information by unsecured email.\n\nDeepsara Clinic",
        },
      ]),
      signal: AbortSignal.timeout(12000),
    });
    const accepted = await response.json().catch(() => null) as { data?: Array<{ id?: string }> } | null;
    if (!response.ok || accepted?.data?.length !== 2 || !accepted.data.every(item => item.id))
      return json({ error: "We could not send your request. Please try again or contact the clinic directly." }, 502);
  } catch {
    return json({ error: "Email delivery failed. Please try again or contact the clinic directly." }, 502);
  }

  // Marketing consent is optional and separate. Never send clinical details,
  // phone numbers, addresses or consultation preferences to MailerLite.
  let marketingSubscribed = false;
  if (marketingConsent && process.env.MAILERLITE_API_TOKEN) {
    try {
      const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.MAILERLITE_API_TOKEN,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, fields: { name }, groups: [groupId] }),
        signal: AbortSignal.timeout(8000),
      });
      marketingSubscribed = response.ok;
    } catch {
      // A marketing signup failure must not cause a second consultation email.
    }
  }
  return json({ success: true, marketingSubscribed });
}
