# amitupadhyay.com

Personal portfolio for **Amit Upadhyay** — AI Systems Architect designing production-grade AI and distributed systems on Azure and .NET.

**Live site →** [amitupadhyay.com](https://amitupadhyay.com)

---

## What's inside

| Page | Purpose |
| --- | --- |
| `/` | Positioning ("I architect systems and build them"), flagship system map of aiwisdom.dev, shipped systems with problem / trade-off, engineering principles tied to real decisions |
| `/projects` | Case studies: problem, constraints, design, trade-off, lesson for each product |
| `/about` | Background, specialisations, career |
| `/writing` | Latest aiwisdom.dev articles (RSS, SSR + edge-cached) |
| `/contact` | Enquiry form backed by `/api/contact` (Zoho SMTP) |

Content lives in `src/data/`:

- `projects.ts` — case-study content used by `/` and `/projects`
- `aiwisdom.ts` — aiwisdom.dev subsystems and headline figures (rounded down, e.g. `45+`, so they stay true)

Rendering: all pages except `/writing`, `/rss.xml` and `/api/contact` are prerendered at build time.

Environment variables: `PUBLIC_CLARITY_ID` (optional; Clarity is skipped when unset), `ZOHO_SMTP_*`, `CONTACT_*`, `BLOCKED_EMAIL_DOMAINS`, `BLOCKED_EMAILS`.

---

## Built with

- [Astro](https://astro.build) — static site generator
- [Tailwind CSS](https://tailwindcss.com) — utility-first styling
- [Vercel](https://vercel.com) — deployment and hosting
- SVG icons sourced from [devicons](https://devicon.dev)

---

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Deployment

GitHub Actions builds and checks every PR (`ci.yml`). A merge to `main` builds on GitHub, runs the
pre-deploy gate and uploads the prebuilt output to Vercel with the CLI (`vercel-production.yml`).
Vercel Git deployments and previews are off. Setup and run modes: [.github/workflows/README.md](.github/workflows/README.md).

Branches: `feature/<topic>` or `bug/<topic>` from `main`, merged by PR.
