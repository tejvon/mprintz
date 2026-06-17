import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { business } from "@/lib/data";

export function PrimaryCTAGroup() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link
        href="/quote"
        className="rounded-md bg-orange px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-orange-dark"
      >
        Get Free Quote
      </Link>
      <a
        href={business.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
      >
        <MessageCircle size={16} /> WhatsApp Now
      </a>
    </div>
  );
}

export function FinalCTAButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-white/90"
      >
        <Phone size={16} /> Call Now
      </a>
      <a
        href={business.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      <Link
        href="/quote"
        className="flex items-center justify-center gap-2 rounded-md bg-orange px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-dark"
      >
        Request Quote
      </Link>
    </div>
  );
}
