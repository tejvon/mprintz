import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderArt from "@/components/PlaceholderArt";
import TrustBar from "@/components/TrustBar";
import { FinalCTAButtons } from "@/components/CTAButtons";
import { business, whyChooseUs } from "@/lib/data";

export const metadata: Metadata = {
  title: "About MPRINTZ | Premium Printing Partner Since " + business.since,
  description: "Learn about MPRINTZ - Printing. Quality. Trust. Your trusted printing partner delivering excellence since " + business.since,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
            About Us
          </div>
          <h1 className="font-heading text-4xl font-extrabold">
            <span className="text-pink">Our Story.</span>
            <br />
            <span className="text-blue">Your</span>
            <span className="text-orange"> Trust.</span>
          </h1>
          <p className="mt-4 text-white/70">
            MPRINTZ is built on a passion for perfect printing and a commitment to deliver quality you can trust. With state-of-the-art technology, skilled craftsmanship, and a customer-first approach, we turn ideas into stunning printed realities.
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <PlaceholderArt label="The M Printz production floor" icon="Settings2" className="aspect-[4/3]" />
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="Built On A Passion For Printing. Committed To Your Success."
          />
          <p className="mt-4 text-muted">
            MPRINTZ was founded in {business.since} with a simple belief — great printing builds stronger connections. With state-of-the-art technology, skilled craftsmanship, and a customer-first approach, we deliver excellence in every detail.
          </p>
          <p className="mt-4 text-muted">
            Whether you&apos;re a growing startup, an established corporation, educational institution, or retail business, we treat every project with precision and care. From a single business card to large-scale campaigns, MPRINTZ ensures your vision becomes a stunning reality.
          </p>
          <p className="mt-4 text-muted">
            <strong className="text-pink">Printing. Quality. Trust.</strong> — Not just our tagline, but our promise to every client.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Our Standards" title="Why Teams Trust Us With Their Brand" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => {
              const colors = ["text-pink", "text-orange", "text-blue", "text-yellow", "text-purple"];
              return (
                <div key={item.title} className="rounded-xl border border-border bg-paper p-6 transition hover:border-pink/50">
                  <CheckCircle2 size={20} className={colors[idx % colors.length]} />
                  <h3 className="mt-3 font-heading text-base font-bold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-heading text-3xl font-bold">Want To See If We&#x2019;re A Fit?</h2>
          <p className="mt-3 text-white/70">Reach out and we&#x2019;ll respond within hours.</p>
          <div className="mt-8 flex justify-center">
            <FinalCTAButtons />
          </div>
        </div>
      </section>
    </>
  );
}
