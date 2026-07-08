"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { business, navLinks } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-heading text-xl font-extrabold tracking-tight">
            <span className="text-pink">M</span><span className="text-orange">PRINTZ</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-1.5 text-sm font-semibold text-navy"
          >
            <Phone size={16} />
            {business.phoneDisplay}
          </a>
          <Link
            href="/quote"
            className="rounded-md bg-pink px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-pink/90"
          >
            Get Free Quote
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <a href={business.phoneHref} className="text-sm font-semibold text-navy">
              {business.phoneDisplay}
            </a>
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="rounded-md bg-pink px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Get Free Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
