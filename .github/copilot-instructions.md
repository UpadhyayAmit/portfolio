# portfolio — Agent Instructions

Personal portfolio site for Amit Upadhyay (amitupadhyay.com) — AI Systems Architect positioning, project showcase, and writing hub linking out to aiwisdom.dev. Sibling site to `swatiupadhyay` (same Astro+Tailwind+Vercel stack).

## Build & Dev

```bash
npm install
npm run dev        # astro dev — http://localhost:4321
npm run build        # astro build → dist/
npm run preview
```

## Stack

Astro 5 (`output: 'server'`, `@astrojs/vercel` adapter — needed for `/api/contact`), Tailwind **v3** (`tailwind.config.mjs`, not v4's `@theme` syntax), `@astrojs/sitemap`, `@astrojs/rss`, nodemailer.

## Conventions

- **No central content file** (unlike sibling `swatiupadhyay`) — each page (`src/pages/*.astro`) defines its own content arrays inline in the frontmatter (`projects`, `capabilities`, `timeline`, `contactLinks`, etc.). Edit the specific page file for copy/project changes.
- `src/pages/api/contact.ts` (`export const prerender = false`) uses the same anti-spam pattern as `SutraFlow`/`FairFare`/`swatiupadhyay`: honeypot field, timing check, MX record lookup, domain/email blocklists, spam regex, in-memory rate limit (3 req/10min). Follow this pattern for any new form endpoint.
- `src/pages/rss.xml.js` is a hand-maintained list of project launches (not auto-generated from content) — add a new entry when shipping a new project.
- Reveal-on-scroll animations use a shared `IntersectionObserver` pattern duplicated per page (`.reveal` / `.reveal-delay-N` classes + inline `<script>`) — copy this exact snippet rather than inventing a new animation approach.

<!-- mermaid-ai-skills:start -->
## Mermaid Diagrams

When the user asks to create, edit, or visualize a diagram, follow the
instructions in `.github/instructions/mermaid.instructions.md`.
<!-- mermaid-ai-skills:end -->
