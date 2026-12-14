import { consultationSchema } from "@/lib/consultation";
import { clinic } from "@/lib/clinic";
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return Response.json(
      { error: "This request is not allowed." },
      { status: 403 },
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return Response.json(
      { error: "Unsupported request format." },
      { status: 415 },
    );
  const raw = await request.text();
  if (raw.length > 10000)
    return Response.json({ error: "Request too large." }, { status: 413 });
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = consultationSchema.safeParse(data);
  if (!parsed.success)
    return Response.json(
      { error: "Please check the required fields." },
      { status: 400 },
    );
  try {
    const { website: _website, ...payload } = parsed.data;
    void _website;
    const webhookUrl = process.env.CONSULTATION_WEBHOOK_URL;
    const webhookToken = process.env.CONSULTATION_WEBHOOK_TOKEN;
    const submittedAt = new Date().toISOString();
    const mailerLiteToken = process.env.MAILERLITE_API_TOKEN;
    const mailerLiteGroup = process.env.MAILERLITE_GROUP_ID ?? "206755916341576771";
    if (mailerLiteToken) {
      try {
        const mailerLiteResponse = await fetch(
          "https://connect.mailerlite.com/api/subscribers",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${mailerLiteToken}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              email: payload.email,
              fields: {
                name: payload.name,
                phone: payload.phone,
                company: `${payload.sex}, age ${payload.age}, ${payload.address}`,
                problem: payload.problem,
                preferred_contact_method: payload.method,
                preferred_consultation_time: payload.time,
              },
              groups: [mailerLiteGroup],
            }),
            signal: AbortSignal.timeout(10000),
          },
        );
        if (!mailerLiteResponse.ok)
          console.error("MailerLite subscriber sync failed", mailerLiteResponse.status);
      } catch (error) {
        console.error("MailerLite subscriber sync failed", error);
      }
    }
    const usesWebhook = Boolean(webhookUrl && webhookToken);
    const resendKey = process.env.RESEND_API_KEY;
    const response = usesWebhook
      ? await fetch(webhookUrl!, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${webhookToken!}`,
          },
          body: JSON.stringify({
            ...payload,
            source: "website",
            submittedAt,
          }),
          signal: AbortSignal.timeout(10000),
        })
      : resendKey
        ? await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              from: "Deepsara Clinic <consultation@send.magarsara.com>",
              to: [clinic.email],
              subject: "New Free Consultation Request — Deepsara Clinic",
              text: [
                `Name: ${payload.name}`,
                `Age: ${payload.age}`,
                `Sex: ${payload.sex}`,
                `Address: ${payload.address}`,
                `Phone: ${payload.phone}`,
                `Email: ${payload.email}`,
                `Problem / Concern: ${payload.problem}`,
                `Preferred contact method: ${payload.method}`,
                `Preferred consultation time: ${payload.time}`,
                `Submitted at: ${submittedAt}`,
              ].join("\\n"),
            }),
            signal: AbortSignal.timeout(10000),
          })
        : await fetch(`https://formsubmit.co/ajax/${clinic.email}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: clinic.websiteUrl,
            Referer: `${clinic.websiteUrl}/book-consultation`,
          },
          body: JSON.stringify({
            _subject: "New Free Consultation Request — Deepsara Clinic",
            _template: "table",
            _captcha: "false",
            _url: `${clinic.websiteUrl}/book-consultation`,
            name: payload.name,
            age: payload.age,
            sex: payload.sex,
            address: payload.address,
            phone: payload.phone,
            email: payload.email || "Not provided",
            problem: payload.problem,
            preferred_contact_method: payload.method,
            preferred_consultation_time: payload.time,
            consent_to_contact: "Yes",
            submitted_at: submittedAt,
          }),
          signal: AbortSignal.timeout(10000),
        });
    if (usesWebhook || resendKey) {
      if (!response.ok) throw new Error("delivery");
    } else {
      const result = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;
      const delivered =
        response.ok &&
        (result?.success === true || result?.success === "true");
      if (!delivered) {
        if (result?.message && /activat/i.test(result.message))
          return Response.json(
            {
              error:
                "Email delivery is waiting for one-time activation. Please call or WhatsApp the clinic while activation is completed.",
            },
            { status: 503 },
          );
        throw new Error("delivery");
      }
    }
    return Response.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      {
        error:
          "We could not email your request. Please try again or call or WhatsApp the clinic directly.",
      },
      { status: 502 },
    );
  }
}
