"use client";

import { useState } from "react";
import { services } from "@/lib/data";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-xl border border-orange/30 bg-surface p-8 text-center">
        <h3 className="font-heading text-lg font-bold text-navy">
          Quote request received.
        </h3>
        <p className="mt-2 text-sm text-muted">
          This is a demo form (no backend wired up yet). In the live site, you&#x2019;d get a
          reply within 2 hours, as promised in our process section.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-6 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-navy" htmlFor="q-name">
            Name
          </label>
          <input
            id="q-name"
            required
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy" htmlFor="q-phone">
            Phone / WhatsApp
          </label>
          <input
            id="q-phone"
            required
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="q-service">
          What do you need printed?
        </label>
        <select
          id="q-service"
          required
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="q-details">
          Quantity &amp; details
        </label>
        <textarea
          id="q-details"
          rows={4}
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          placeholder="e.g. 200 employee ID cards, double-sided, need by next Friday"
        />
      </div>
      <button
        type="submit"
        className="mt-2 rounded-md bg-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-dark"
      >
        Get My Quote
      </button>
      <p className="text-center text-xs text-muted">
        Prefer to talk? Use the WhatsApp button in the corner &#8212; usually faster.
      </p>
    </form>
  );
}
