import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderArt from "@/components/PlaceholderArt";
import Icon from "@/components/Icon";
import { industries } from "@/lib/data";
import { FinalCTAButtons } from "@/components/CTAButtons";

export default function IndustriesPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-pink">
              Industries We Serve
            </div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
              Tailored Printing & Branding Solutions for <span className="text-orange">Every Industry</span>
            </h1>
            <p className="mt-5 max-w-md text-white/70">
              We understand that every industry has unique communication needs. Our printing and branding solutions are crafted to help you make the right impression, every time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-block rounded-md bg-pink px-6 py-3 text-sm font-semibold text-white hover:bg-pink/90"
              >
                Get a Free Quote
              </Link>
              <Link
                href="https://wa.me/919844432945?text=Hi%20MPRINTZ%2C%20I%27d%20like%20a%20quote"
                target="_blank"
                className="inline-block rounded-md border-2 border-green-500 px-6 py-3 text-sm font-semibold text-white hover:bg-green-500/10"
              >
                Chat on WhatsApp
              </Link>
            </div>
          </div>
          <PlaceholderArt
            label="Industry-specific printing solutions"
            icon="Layers"
            className="aspect-[4/3] w-full"
          />
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <div key={industry.slug} className="group rounded-xl border-2 border-border bg-white p-6 shadow-sm transition hover:shadow-md hover:border-pink">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-pink mb-4">
                <Icon name={industry.icon} size={24} />
              </div>
              <h3 className="font-heading text-lg font-bold text-navy mb-2">
                {industry.name}
              </h3>
              <p className="text-sm text-muted mb-4">{industry.description}</p>
              <ul className="space-y-2">
                {industry.services.map((service) => (
                  <li key={service} className="flex items-start gap-2 text-xs text-muted">
                    <span className="text-pink font-bold">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Our Process"
            title="Simple Process, Perfect Results"
            subtitle="From understanding your industry needs to delivering exceptional print solutions."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {[
              { num: "01", label: "Share Requirements", detail: "Tell us what you need" },
              { num: "02", label: "Get Quote", detail: "We provide the best quote" },
              { num: "03", label: "Design & Approve", detail: "We design & confirm" },
              { num: "04", label: "Printing", detail: "High-quality printing" },
              { num: "05", label: "Quality Check", detail: "100% quality check" },
              { num: "06", label: "Delivery", detail: "Safe & on-time delivery" },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-pink text-white font-heading font-bold">
                  {step.num}
                </div>
                <h4 className="font-heading text-sm font-bold text-navy mb-1">{step.label}</h4>
                <p className="text-xs text-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Let&apos;s Create Something Amazing Together!
          </h2>
          <p className="mt-3 text-white/70">
            We&apos;re here to help you with the best printing & branding solutions tailored to your industry and business needs.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <FinalCTAButtons />
          </div>
        </div>
      </section>
    </>
  );
}
