import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderArt from "@/components/PlaceholderArt";
import TrustBar from "@/components/TrustBar";
import { FinalCTAButtons } from "@/components/CTAButtons";
import { business, whyChooseUs } from "@/lib/data";

export const metadata: Metadata = {
  title: "About M Printz | Premium Printing Partner Since " + business.since,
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
            Whitefield&#x2019;s Trusted Printing Partner Since {business.since}
          </h1>
          <p className="mt-4 text-white/70">
            We help businesses, startups, schools, and institutions look as credible on paper
            as they are in person.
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
            title="Built On A Simple Idea: Print Should Make You Look Better, Not Just Cheaper"
          />
          <p className="mt-4 text-muted">
            M Printz started in Whitefield in {business.since} with a focus most local print
            shops skip: treating every order — from a single business card to a 200-piece
            corporate ID batch — with the same attention to color accuracy and finish quality.
          </p>
          <p className="mt-4 text-muted">
            Today we serve corporate teams, startups, SMEs, schools, and colleges across
            Whitefield, alongside retail customers, students, and event organizers who need
            fast, dependable turnaround.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Our Standards" title="Why Teams Trust Us With Their Brand" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-paper p-6">
                <CheckCircle2 size={20} className="text-orange" />
                <h3 className="mt-3 font-heading text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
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
