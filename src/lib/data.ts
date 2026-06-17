export const business = {
  name: "M Printz",
  tagline: "Premium Printing Solutions For Businesses, Startups And Professionals.",
  location: "Whitefield",
  since: 2019,
  rating: 4.6,
  reviewCount: 280,
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref: "https://wa.me/919876543210?text=Hi%20M%20Printz%2C%20I%27d%20like%20a%20quote",
  email: "hello@mprintz.example",
  address: "12 Whitefield Main Road, Bengaluru, Karnataka 560066",
  mapEmbedQuery: "Whitefield, Bengaluru",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  name: string;
  benefit: string;
  description: string;
  flagship?: boolean;
  icon: string;
};

export const services: Service[] = [
  {
    slug: "corporate-printing",
    name: "Corporate Printing",
    benefit: "Look credible in front of every client",
    description:
      "End-to-end branded print collateral for growing companies — letterheads, kits, and presentation materials that match your brand guidelines exactly.",
    flagship: true,
    icon: "Building2",
  },
  {
    slug: "id-cards",
    name: "ID Cards",
    benefit: "Issue staff and student IDs in one batch",
    description:
      "Durable PVC employee and student ID cards with photo, barcode, or QR options — bulk batches turned around fast for schools and offices.",
    flagship: true,
    icon: "BadgeCheck",
  },
  {
    slug: "large-format-printing",
    name: "Large Format Printing",
    benefit: "Get noticed at events and storefronts",
    description:
      "Banners, standees, and signage printed at full resolution for launches, exhibitions, and storefronts — ready to hang on delivery.",
    flagship: true,
    icon: "Maximize",
  },
  {
    slug: "business-cards",
    name: "Business Cards",
    benefit: "Make the first handshake count",
    description: "Premium-stock business cards with matte, gloss, or textured finishes.",
    icon: "CreditCard",
  },
  {
    slug: "brochures",
    name: "Brochures",
    benefit: "Explain your offer in one fold",
    description: "Multi-fold brochures for product catalogs, school prospectuses, and service guides.",
    icon: "BookOpen",
  },
  {
    slug: "flyers",
    name: "Flyers",
    benefit: "Spread the word fast and cheap",
    description: "Single-page flyers for promotions, events, and announcements.",
    icon: "FileText",
  },
  {
    slug: "posters",
    name: "Posters",
    benefit: "Command attention from across the room",
    description: "High-resolution posters for classrooms, retail, and campaigns.",
    icon: "Image",
  },
  {
    slug: "stickers",
    name: "Stickers",
    benefit: "Brand every package and product",
    description: "Custom die-cut and sheet stickers for packaging and merchandise.",
    icon: "Sticker",
  },
  {
    slug: "pvc-cards",
    name: "PVC Cards",
    benefit: "Durable cards that survive daily use",
    description: "Membership, loyalty, and access cards built to last.",
    icon: "IdCard",
  },
];

export const flagshipServices = services.filter((s) => s.flagship);
export const otherServices = services.filter((s) => !s.flagship);

export const whyChooseUs = [
  {
    title: "Premium Print Quality",
    detail: "Color-accurate output checked against your brand reference before every run.",
    icon: "Sparkles",
  },
  {
    title: "Quick Turnaround",
    detail: "Most standard orders ready within 24–48 hours; rush options available.",
    icon: "Clock",
  },
  {
    title: "Free Reprint Guarantee",
    detail: "If a defect is ours, we reprint it free — no back and forth.",
    icon: "ShieldCheck",
  },
  {
    title: "Personalized Support",
    detail: "One point of contact from quote to delivery, not a ticket queue.",
    icon: "Headset",
  },
  {
    title: "Experienced Team",
    detail: "Since 2019, serving 280+ businesses, schools, and institutions across Whitefield.",
    icon: "Users",
  },
  {
    title: "Modern Equipment",
    detail: "Digital and offset presses maintained for consistent, sharp output.",
    icon: "Settings2",
  },
];

export const processSteps = [
  { step: "Share Requirement", detail: "Tell us what you need over WhatsApp, call, or the quote form.", time: "2 minutes" },
  { step: "Receive Quote", detail: "Get a clear, itemized quote back.", time: "Within 2 hours" },
  { step: "Approve Design", detail: "Review a proof before anything goes to print.", time: "Same day" },
  { step: "Print & Deliver", detail: "We print and deliver or notify you for pickup.", time: "24–48 hours" },
];

export type Review = {
  name: string;
  segment: "Corporate" | "Retail";
  org: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Arjun Mehta",
    segment: "Corporate",
    org: "IT Operations Lead, a Whitefield-based startup",
    rating: 5,
    text: "M Printz delivered 200 employee ID cards a full day ahead of schedule for our office move. Quality was spot on and the team confirmed every detail before printing.",
  },
  {
    name: "Sister Mary Thomas",
    segment: "Corporate",
    org: "Administrator, a Whitefield school",
    rating: 5,
    text: "We've used M Printz for three years of admission brochures and prospectuses. Reliable, on-brand, and they never miss the start-of-term deadline.",
  },
  {
    name: "Priya Raghavan",
    segment: "Retail",
    org: "Event Organizer",
    rating: 5,
    text: "Needed 30 standees for a weekend conference with two days' notice. They made it happen and the print quality looked premium, not rushed.",
  },
  {
    name: "Karthik S.",
    segment: "Retail",
    org: "Individual customer",
    rating: 4,
    text: "Good pricing on personal stationery and quick pickup. Friendly staff who explained paper options clearly.",
  },
];

export const portfolioItems = [
  { title: "Corporate Identity Kit", category: "Corporate Printing", description: "Letterhead, envelopes, and folder set for a 40-person IT firm." },
  { title: "School Admission Brochure", category: "Brochures", description: "Tri-fold prospectus for a Whitefield secondary school." },
  { title: "Employee ID Batch", category: "ID Cards", description: "180 PVC ID cards with QR access codes, issued in one batch." },
  { title: "Product Launch Standees", category: "Large Format Printing", description: "Six 6-foot standees for a retail product launch." },
  { title: "Startup Business Cards", category: "Business Cards", description: "Matte-finish cards for a 12-person SaaS team." },
  { title: "Campus Event Posters", category: "Posters", description: "A2 posters for a college cultural fest." },
];
