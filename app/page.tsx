import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Activity,
  HeartPulse,
  MessagesSquare,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Actions, Action } from "@/components/actions";
import {
  ServiceGrid,
  CTASection,
  Journey,
  Benefits,
  TreatmentComfort,
  SectionHeading,
  ConsultationPhoto,
  TrustStrip,
  BlogGrid,
} from "@/components/shared";
import { FAQAccordion } from "@/components/faq";
import { ConsultationForm } from "@/components/consultation-form";
import { seo } from "@/lib/seo";
import { clinic } from "@/lib/clinic";
export const metadata = seo(
  "Laser Clinic Nepal | Medical & Surgical Care | Deepsara",
  "DEEPSARA Laser Clinic offers medical and surgical care for all ages, serving Nepal, India, Malaysia and the Middle East. Book your consultation today.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-clinic-name">
              <span className="tiny-line" />
              DEEPSARA MULTISPECIALITY AND LASER CLINIC
            </span>
            <h1>
              <span className="hero-title-main">
                Advanced Laser Treatment
              </span>
              <span className="hero-title-sub">
                <span className="hero-under">Under</span>
                Professional Guidance
              </span>
            </h1>
            <p className="hero-lead">
              Get professional consultation and modern treatment options for
              varicose veins, fistula/fissure, and piles/hemorrhoids.
            </p>
            <p className="hero-support">
              Have questions about your symptoms? Start with a free consultation
              call and speak privately with our team about the appropriate next
              steps.
            </p>
            <Actions />
            <div className="hero-secondary">
              <Action kind="whatsapp" />
              <span>
                <Check size={16} />A conversation, without pressure.
              </span>
            </div>
          </div>
          <Link
            className="hero-image-wrap"
            href="/about#about-doctor"
            aria-label="About Dr Deepak Thapa Magar"
          >
            <ConsultationPhoto />
            <div className="hero-image-label doctor-identity">
              <span className="label-icon">
                <Stethoscope />
              </span>
              <div>
                <strong>Dr Deepak Thapa Magar</strong>
                <span>MBBS, MS, MCh</span>
                <span>General, Thoracic &amp; Vascular Surgeon</span>
              </div>
            </div>
            <span className="hero-image-corner" aria-hidden="true">
              +
            </span>
          </Link>
        </div>
        <TrustStrip />
      </section>
      <section className="section container">
        <div className="section-header-row">
          <SectionHeading
            eyebrow="SPECIALIZED CARE, THOUGHTFULLY DELIVERED"
            title="Our Specialized Treatments"
            text="Professional consultation and modern treatment options tailored to individual patient needs."
          />
          <Link className="text-link" href="/services">
            Explore all services
            <ArrowUpRight size={19} />
          </Link>
        </div>
        <ServiceGrid />
        <TreatmentComfort />
      </section>
      <section className="section soft">
        <div className="container concern-layout">
          <div>
            <span className="eyebrow">YOU DESERVE TO BE HEARD</span>
            <h2>
              Don’t Keep Ignoring
              <br />
              Your Symptoms
            </h2>
            <p>
              Some health concerns can be uncomfortable or difficult to discuss.
              Our team aims to provide a private, respectful environment where
              you can talk about your concerns and understand the available
              options.
            </p>
            <Action>Talk to Our Team</Action>
          </div>
          <div className="concern-grid">
            {[
              [
                Activity,
                "Visible or uncomfortable veins",
                "Heaviness, swelling or concerns about enlarged veins.",
              ],
              [
                HeartPulse,
                "Piles / hemorrhoid symptoms",
                "Questions about itching, swelling or bowel discomfort.",
              ],
              [
                ShieldCheck,
                "Fistula / fissure concerns",
                "Pain, discharge or persistent discomfort you would like to discuss.",
              ],
            ].map(([icon, title, text]) => {
              const Icon = icon as typeof Activity;
              return (
                <article key={String(title)}>
                  <Icon />
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CTASection />
      <section
        id="consultation-form"
        className="section home-consultation-section"
        aria-labelledby="home-consultation-heading"
      >
        <div className="container booking-layout">
          <div className="home-consultation-copy">
            <div className="booking-icon" aria-hidden="true">
              <MessagesSquare size={35} />
            </div>
            <span className="eyebrow">BOOK DIRECTLY FROM THIS PAGE</span>
            <h2 id="home-consultation-heading">
              Request Your Free Consultation
            </h2>
            <p>
              Tell us how to contact you and briefly share your concern. Your
              request will be sent securely to the clinic team at
              {" "}
              {clinic.email}.
            </p>
            <ul className="symptom-list">
              {[
                "Choose phone, WhatsApp or email",
                "Share only a brief description of your concern",
                "Receive a response about the appropriate next step",
              ].map((item) => (
                <li key={item}>
                  <Check size={18} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="form-help">
              This request is for an initial consultation callback and does not
              confirm an appointment.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>
      <Journey />
      <Benefits />
      <section className="section container faq-section">
        <SectionHeading
          eyebrow="CLEAR ANSWERS, MORE CONFIDENCE"
          title="A Few Questions You May Have"
          text="You don’t need to have everything figured out before speaking with us."
        />
        <FAQAccordion />
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              eyebrow="INFORMATION FOR YOUR CARE JOURNEY"
              title="Learn. Understand. Feel Prepared."
            />
            <Link className="text-link" href="/blog">
              Visit our patient resources
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <BlogGrid limit={3} />
        </div>
      </section>
      <CTASection
        title="Your First Step Can Be a Simple Conversation."
        text="Talk to a team that listens. Ask your questions and understand your options."
      />
    </>
  );
}
