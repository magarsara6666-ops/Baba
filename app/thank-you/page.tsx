import type { Metadata } from "next";
import { PageHero } from "@/components/shared";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for contacting Deepsara Clinic.",
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <>
      <PageHero
        title="Thank you."
        text="We’ve received your consultation request. Our team will contact you regarding the next steps."
        eyebrow="REQUEST RECEIVED"
      />
      <section className="section container thank-you-page">
        <div className="thank-you-card">
          <h2>Watch this short message from Deepsara</h2>
          <p>
            While you wait for our team, this short video explains what to
            expect next.
          </p>
          <div className="thank-you-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/l0tltZ5yXXE"
              title="Deepsara consultation information video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a className="btn btn-primary" href="/">
            Return to the Deepsara website
          </a>
        </div>
      </section>
    </>
  );
}
