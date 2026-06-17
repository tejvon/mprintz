import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Request a Quote | M Printz",
};

export default function QuotePage() {
  return (
    <>
      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
            Quote Request
          </div>
          <h1 className="font-heading text-4xl font-extrabold">Get A Free Quote</h1>
          <p className="mt-3 text-white/70">
            Tell us what you need &#8212; most quotes go out within 2 hours.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading align="left" title="What Happens Next" />
          <div className="mt-6 flex flex-col gap-5">
            {processSteps.map((step, i) => (
              <div key={step.step} className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy">{step.step}</div>
                  <div className="text-xs text-muted">{step.detail}</div>
                  <div className="mt-0.5 text-xs font-semibold text-orange-dark">{step.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <QuoteForm />
      </section>
    </>
  );
}
