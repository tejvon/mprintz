import { Star, CalendarClock, Zap } from "lucide-react";
import { business } from "@/lib/data";

export default function TrustBar() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 text-center sm:grid-cols-4">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-navy">
            <Star className="fill-orange text-orange" size={18} />
            <span className="font-heading text-xl font-bold">{business.rating}</span>
          </div>
          <span className="text-xs text-muted">Google Rating</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-heading text-xl font-bold text-navy">
            {business.reviewCount}+
          </span>
          <span className="text-xs text-muted">Verified Reviews</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-navy">
            <CalendarClock size={18} />
            <span className="font-heading text-xl font-bold">{business.since}</span>
          </div>
          <span className="text-xs text-muted">In Whitefield Since</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-navy">
            <Zap size={18} className="text-orange" />
            <span className="font-heading text-xl font-bold">24&#8211;48h</span>
          </div>
          <span className="text-xs text-muted">Fast Turnaround</span>
        </div>
      </div>
    </section>
  );
}
