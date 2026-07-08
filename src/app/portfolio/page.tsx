import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderArt from "@/components/PlaceholderArt";
import { FinalCTAButtons } from "@/components/CTAButtons";
import { portfolioItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio | MPRINTZ - Our Work Speaks For Itself",
  description: "Explore our portfolio of printing projects. From corporate branding to educational materials, see the quality MPRINTZ delivers.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
            Our Work
          </div>
          <h1 className="font-heading text-4xl font-extrabold">
            <span className="text-pink">Quality</span>
            <span className="text-blue"> In</span>
            <br />
            <span className="text-orange">Every</span>
            <span className="text-yellow"> Detail</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          title="Recent Projects"
          subtitle="A showcase of our best work — corporate branding, educational materials, large-format printing, and more."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
              <PlaceholderArt label={item.category} icon="Image" className="aspect-[4/3]" />
              <div>
                <div className="text-sm font-semibold text-navy">{item.title}</div>
                <div className="text-xs text-muted">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-heading text-3xl font-bold">
            Ready To <span className="text-pink">Impress</span>?
          </h2>
          <p className="mt-3 text-white/70">Let&apos;s create something amazing for your brand.</p>
          <div className="mt-8 flex justify-center">
            <FinalCTAButtons />
          </div>
        </div>
      </section>
    </>
  );
}
