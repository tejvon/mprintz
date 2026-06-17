# M Printz — Premium Website Demo

A Next.js 16 (App Router, TypeScript, Tailwind CSS v4) demo website for **M Printz**, a printing business in Whitefield, built from the project's PRD and a psychology-of-persuasion review of that PRD.

## Pages

- `/` — Home (hero, trust bar, services, featured work, why-us, corporate banner, process, reviews, final CTA)
- `/about` — Our Story + why teams trust us
- `/services` — Full service catalog (flagship services highlighted)
- `/portfolio` — Featured work gallery
- `/contact` — Contact methods, map, contact form
- `/quote` — Quote request form

All copy, reviews, and portfolio captions are realistic placeholder content. Swap in real business details, photography, and testimonials before going live.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Push to GitHub

This project is already a git repo with an initial commit. To push it to your own GitHub repository:

```bash
# 1. Create an empty repo on GitHub (no README/license — this project already has one)
# 2. From this project folder:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

If you'd rather deploy straight to Vercel: import the GitHub repo at vercel.com/new — no extra config needed, it's a standard Next.js app.

## Notes

- Fonts (Inter, Montserrat) load via a Google Fonts `<link>` tag rather than `next/font`, so the build has no external network dependency.
- Contact and quote forms are front-end only (no backend wired up) — they show a confirmation state on submit. Wire them to email/CRM/WhatsApp API before launch.
