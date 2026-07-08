import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderArt from "@/components/PlaceholderArt";
import Icon from "@/components/Icon";
import ReviewCard from "@/components/ReviewCard";
import { PrimaryCTAGroup, FinalCTAButtons } from "@/components/CTAButtons";
import {
  business,
  flagshipServices,
  otherServices,
  whyChooseUs,
  processSteps,
  reviews,
  portfolioItems,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
              <span className="text-blue">Printing Solutions</span>
              <br />
              <span className="text-pink">That Speak</span>
              <span className="text-orange"> For</span>
              <br />
              <span className="text-yellow">Your Brand</span>
            </h1>
            <p className="mt-5 max-w-md text-white/70">{business.tagline}</p>
            <div className="mt-8">
              <PrimaryCTAGroup />
            </div>
          </div>
          <PlaceholderArt
            label="Premium product showcase — corporate kit, ID cards &amp; large format print"
            icon="Sparkles"
            className="aspect-[4/3] w-full"
          />
        </div>
      </section>

      {/* SECTION 2 — TRUST BAR */}
      <TrustBar />

      {/* SECTION 3 — SERVICES */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="What We Print"
          title="Printing Solutions Built For How You Work"
          subtitle="From a single business card to a full corporate rollout — flagship services first."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipServices.map((s) => (
            <div
              key={s.slug}
              className="flex flex-col gap-4 rounded-xl border-2 border-pink/30 bg-surface p-6 shadow-sm transition hover:border-pink/60 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-pink">
                <Icon name={s.icon} size={22} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-navy">{s.name}</h3>
                <p className="mt-1 text-sm font-medium text-pink">{s.benefit}</p>
                <p className="mt-2 text-sm text-muted">{s.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((s) => (
            <div
              key={s.slug}
              className="flex items-start gap-3 rounded-lg border border-border p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-navy">
                <Icon name={s.icon} size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold text-navy">{s.name}</div>
                <div className="text-xs text-muted">{s.benefit}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 — FEATURED WORK */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Portfolio" title="Our Work Speaks For Itself" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.slice(0, 6).map((item) => (
              <div key={item.title} className="flex flex-col gap-3">
                <PlaceholderArt label={item.category} icon="Image" className="aspect-[4/3]" />
                <div>
                  <div className="text-sm font-semibold text-navy">{item.title}</div>
                  <div className="text-xs text-muted">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="text-sm font-semibold text-navy underline-offset-4 hover:underline"
            >
              View Full Portfolio &#8594;
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY CHOOSE M PRINTZ */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="Why M Printz"
          title="Six Reasons Growing Businesses Choose Us"
          subtitle="Built to remove every reason to hesitate before you commit."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, idx) => {
            const colors = ["text-pink", "text-orange", "text-blue", "text-yellow", "text-purple"];
            return (
              <div key={item.title} className="flex flex-col gap-3 rounded-xl border border-border p-6 transition hover:border-pink/50 hover:shadow-md">
                <Icon name={item.icon} size={22} className={colors[idx % colors.length]} />
                <h3 className="font-heading text-base font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-muted">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6 — CORPORATE PRINTING */}
      <section className="bg-navy py-20 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
              Corporate Printing
            </div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Trusted Printing Partner For Growing Businesses
            </h2>
            <ul className="mt-6 flex flex-col gap-3 text-white/80">
              {[
                "Employee ID Cards",
                "Company Brochures",
                "Marketing Kits",
                "Corporate Branding Materials",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-orange" /> {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-md bg-pink px-6 py-3 text-sm font-semibold text-white hover:bg-pink/90"
            >
              Talk To Our Corporate Team
            </Link>
          </div>
          <PlaceholderArt
            label="Corporate branding kit &amp; employee ID batch"
            icon="Building2"
            className="aspect-[4/3] w-full"
          />
        </div>
      </section>

      {/* SECTION 7 — PROCESS */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="How It Works"
          title="From Idea To Delivery In Four Simple Steps"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <div key={step.step} className="relative rounded-xl border border-border p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-navy">{step.step}</h3>
              <p className="mt-1 text-sm text-muted">{step.detail}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-orange">
                {step.time}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8 — GOOGLE REVIEWS */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Social Proof"
            title="What Our Customers Say"
            subtitle={`${business.rating}★ average from ${business.reviewCount}+ Google reviews.`}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Ready To Bring Your Ideas To Life?
          </h2>
          <p className="mt-3 text-white/70">
            Tell us what you need and get a clear quote back within hours.
          </p>
          <div className="mt-8 flex justify-center">
            <FinalCTAButtons />
          </div>
        </div>
      </section>
    </>
  );
}
