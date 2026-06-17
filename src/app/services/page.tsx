import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";
import { FinalCTAButtons } from "@/components/CTAButtons";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | M Printz",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
            Services
          </div>
          <h1 className="font-heading text-4xl font-extrabold">
            Printing Solutions For Every Stage Of Your Business
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          title="What We Print"
          subtitle="Flagship corporate services, plus everyday print essentials."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.slug}
              className={`flex flex-col gap-4 rounded-xl border p-6 shadow-sm ${
                s.flagship ? "border-2 border-orange/30 bg-surface" : "border-border bg-paper"
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-orange">
                <Icon name={s.icon} size={22} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-navy">{s.name}</h3>
                <p className="mt-1 text-sm font-medium text-orange-dark">{s.benefit}</p>
                <p className="mt-2 text-sm text-muted">{s.description}</p>
              </div>
              <Link
                href="/quote"
                className="mt-auto text-sm font-semibold text-navy underline-offset-4 hover:underline"
              >
                Request a quote &#8594;
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-heading text-3xl font-bold">Don&#x2019;t See What You Need?</h2>
          <p className="mt-3 text-white/70">
            We take on custom print jobs every week &#8212; just ask.
          </p>
          <div className="mt-8 flex justify-center">
            <FinalCTAButtons />
          </div>
        </div>
      </section>
    </>
  );
}
