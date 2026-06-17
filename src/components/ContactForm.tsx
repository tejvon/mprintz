"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-xl border border-orange/30 bg-surface p-8 text-center">
        <h3 className="font-heading text-lg font-bold text-navy">Thanks &#x2014; we got it.</h3>
        <p className="mt-2 text-sm text-muted">
          This is a demo form (no backend wired up yet). In the live site this submits to email
          or a CRM and we reply within hours.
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
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          required
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          placeholder="Your name"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="phone">
          Phone
        </label>
        <input
          id="phone"
          required
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          placeholder="Your phone number"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={4}
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-orange"
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        className="mt-2 rounded-md bg-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-dark"
      >
        Send Message
      </button>
    </form>
  );
}
