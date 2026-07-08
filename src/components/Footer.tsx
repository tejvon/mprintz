import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { business, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="font-heading text-lg font-extrabold text-white">
            <span className="text-pink">M</span><span className="text-orange">PRINTZ</span>
          </div>
          <p className="mt-3 max-w-xs text-sm">
            Your one-stop solution for all printing, branding, signage and promotional needs. Delivering premium quality and on-time delivery since {business.since}.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wide text-white/50">
            Navigate
          </div>
          <nav className="mt-3 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-orange">
                {link.label}
              </Link>
            ))}
            <Link href="/quote" className="text-sm hover:text-orange">
              Quote Request
            </Link>
          </nav>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wide text-white/50">
            Contact
          </div>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href={business.phoneHref} className="flex items-center gap-2 hover:text-pink">
              <Phone size={15} /> {business.phoneDisplay}
            </a>
            <a href={`tel:${business.secondaryPhone}`} className="flex items-center gap-2 hover:text-pink">
              <Phone size={15} /> {business.secondaryPhone}
            </a>
            <a
              href={`mailto:${business.email}`}
              className="flex items-center gap-2 hover:text-pink"
            >
              <Mail size={15} /> {business.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {business.address}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/40">
        &#xA9; {new Date().getFullYear()} M Printz. All rights reserved. Demo site by TEJVON
        Technologies.
      </div>
    </footer>
  );
}
