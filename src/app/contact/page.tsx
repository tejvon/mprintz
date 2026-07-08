import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact MPRINTZ | Get Your Quote Today",
  description: "Get in touch with MPRINTZ for printing solutions. Call, WhatsApp, email, or visit us. We reply within hours.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
            Let's Talk
          </div>
          <h1 className="font-heading text-4xl font-extrabold">
            <span className="text-orange">Let&apos;s Print</span>
            <br />
            <span className="text-pink">Something Great</span>
            <span className="text-blue"> Together</span>
          </h1>
          <p className="mt-3 text-white/70">
            Have a project in mind? We&apos;d love to hear from you. Let&apos;s create something amazing.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <SectionHeading align="left" title="Reach Us Directly" />
          <div className="mt-6 flex flex-col gap-4">
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-border p-4 transition hover:border-pink hover:bg-pink/5"
            >
              <MessageCircle className="text-[#25D366]" />
              <div>
                <div className="text-sm font-semibold text-navy">WhatsApp</div>
                <div className="text-xs text-muted">Usually replies within minutes</div>
              </div>
            </a>
            <a
              href={business.phoneHref}
              className="flex items-center gap-3 rounded-lg border border-border p-4 transition hover:border-pink hover:bg-pink/5"
            >
              <Phone className="text-navy" />
              <div>
                <div className="text-sm font-semibold text-navy">{business.phoneDisplay}</div>
                <div className="text-xs text-muted">Mon–Sat, 9:30 AM – 7:30 PM</div>
              </div>
            </a>
            <a
              href={`mailto:${business.email}`}
              className="flex items-center gap-3 rounded-lg border border-border p-4 transition hover:border-pink hover:bg-pink/5"
            >
              <Mail className="text-navy" />
              <div>
                <div className="text-sm font-semibold text-navy">{business.email}</div>
                <div className="text-xs text-muted">For quotes & partnerships</div>
              </div>
            </a>
            <div className="flex items-center gap-3 rounded-lg border border-border p-4">
              <MapPin className="text-navy" />
              <div>
                <div className="text-sm font-semibold text-navy">{business.address}</div>
                <div className="text-xs text-muted">Walk-ins welcome</div>
              </div>
            </div>
          </div>

          <div className="mt-6 aspect-video w-full overflow-hidden rounded-lg border border-border">
            <iframe
              title="M Printz location map"
              className="h-full w-full"
              loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                business.mapEmbedQuery
              )}&output=embed`}
            />
          </div>
        </div>

        <div>
          <SectionHeading align="left" title="Send A Message" />
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
