import { Star } from "lucide-react";
import type { Review } from "@/lib/data";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-paper p-6 shadow-sm">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={i < review.rating ? "fill-orange text-orange" : "text-border"}
          />
        ))}
      </div>
      <p className="text-sm text-muted">&#x201C;{review.text}&#x201D;</p>
      <div className="mt-1 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
          {review.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <div className="text-sm font-semibold text-navy">{review.name}</div>
          <div className="text-xs text-muted">{review.org}</div>
        </div>
      </div>
    </div>
  );
}
