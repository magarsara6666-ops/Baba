"use client";
import { useRef, useState, useEffect } from "react";
import {
  CheckCircle2,
  LockKeyhole,
  LoaderCircle,
  ArrowUpRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";
import { consultationSchema } from "@/lib/consultation";
import { track } from "@/lib/analytics";
import { z } from "zod";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, LockKeyhole, LoaderCircle, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

export function ConsultationForm() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [subscriptionFailed, setSubscriptionFailed] = useState(false);
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "loading") return;
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      consent: data.get("consent") === "on",
      marketingConsent: data.get("marketingConsent") === "on",
      website: String(data.get("website") ?? ""),
    };
    setState("loading");
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(result.data),
      });
      const responseBody = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!response.ok) throw new Error(responseBody?.error ?? "Please try again.");
      setState("success");
      const metaPixel = (window as MetaPixelWindow).fbq;
      if (typeof metaPixel === "function") metaPixel("track", "Lead");
      track("consultation_form_submit", { method: result.data.method });
      return;
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Please try again.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={42} />
        <h2>Thank you for your request!</h2>
        <p>Your consultation request has been received for follow-up. Please check your email for confirmation.</p>
        <p>This is not a confirmed appointment.</p>
        {subscriptionFailed && <p>Your consultation request was sent, but we could not subscribe you to clinic updates.</p>}
        <Button className="btn btn-primary" onClick={() => setState("idle")}>Send another request</Button>
      </div>
    );
  }

  return (
    <form className="consultation-form" onSubmit={submit} aria-busy={state === "loading"}>
      <div className="form-intro">
        <span className="eyebrow">LET’S START A CONVERSATION</span>
        <h2>Request a Free Consultation</h2>
        <p>Share your name and email so our team can contact you. Please discuss medical details directly with the clinic.</p>
      </div>
      <fieldset className="form-section" disabled={state === "loading"}>
        <legend>Your contact details</legend>
        <div className="form-grid">
          <div className="full">
            <label htmlFor="name">Full name <span>*</span></label>
            <Input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" />
          </div>
          <div className="full">
            <label htmlFor="email">Email address <span>*</span></label>
            <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </div>
        </div>
      </fieldset>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input name="consent" type="checkbox" required disabled={state === "loading"} />
        <span>I agree to be contacted by {clinic.name} regarding my consultation request. <a href="/privacy-policy">Privacy Policy</a></span>
      </label>
      <label className="consent">
        <input name="marketingConsent" type="checkbox" disabled={state === "loading"} />
        <span>I would also like to receive clinic news and updates by email (optional). I can unsubscribe anytime.</span>
      </label>
      {state === "error" && <p className="form-error" role="alert">We could not confirm your submission. Please try again or contact the clinic directly.</p>}
      <Button disabled={state === "loading"} className="btn btn-primary form-submit" type="submit">
        {state === "loading" ? <><LoaderCircle className="spin" /> Sending your request…</> : <>Request Free Consultation <ArrowUpRight size={18} /></>}
      </Button>
      <p className="form-help"><LockKeyhole size={14} /> Your request is for follow-up, not a confirmed appointment.</p>
    </form>
  );
}
