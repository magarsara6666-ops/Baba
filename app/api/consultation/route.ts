import { z } from "zod";
import { consultationSchema } from "@/lib/consultation";

const inputSchema = consultationSchema.extend({
  requestId: z.string().uuid(),
});

const clinicEmail = "deepsaraclinic@magarsara.com";
const from = "Deepsara Clinic <consultation@send.magarsara.com>";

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
  if (!parsed.success)
    return json({ error: "Please check all required fields and your consent." }, 400);

  const { requestId, ...submission } = parsed.data;
  const { name, email, phone, age, sex, address, problem, method, time } = submission;
  if (/[\r\n]/.test(name) || /[\r\n]/.test(email))
    return json({ error: "Please enter valid contact details." }, 400);

  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow("ip:" + ip, 10) || !allow("email:" + email.toLowerCase(), 3))
    return json({ error: "Too many requests. Please wait a minute and try again." }, 429);

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey)
    return json({ error: "Email service is not ready. Please contact the clinic directly." }, 503);

  // The patient-intake details are sent only to the clinic's stated inbox.
  // The visitor confirmation contains no clinical details, and nothing is sent to MailerLite.
  const clinicMessage = [
    "A visitor requested a free consultation. Please contact them regarding next steps.",
    "",
    "Patient details",
    "Name: " + name,
    "Phone: " + phone,
    "Age: " + age,
    "Sex: " + sex,
    "Address: " + address,
    "Email: " + email,
    "",
    "Consultation details",
    "Problem / concern: " + problem,
    "Preferred contact method: " + method,
    "Preferred consultation time: " + time,
    "",
    "Consent to be contacted for this consultation: Yes",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + resendKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "consultation/" + requestId,
      },
      body: JSON.stringify([
        {
          from,
          to: [clinicEmail],
          reply_to: email,
          subject: "New Free Consultation Request — Deepsara Clinic",
          text: clinicMessage,
        },
        {
          from,
          to: [email],
          reply_to: clinicEmail,
          subject: "Thank you for contacting Deepsara Clinic",
          text: "Hello " + name + ",\n\nThank you for requesting a free consultation with Deepsara Multispeciality and Laser Clinic. Our team will contact you regarding next steps. This message is an acknowledgement, not a confirmed appointment. Please discuss any medical details directly with the clinic.\n\nDeepsara Clinic",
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

  return json({ success: true });
}
