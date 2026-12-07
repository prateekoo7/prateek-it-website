# Prateek — Freelance IT Solutions

Production-ready bilingual (English + Hindi) website for an independent IT solutions provider. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Run checks and production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Optional Environment Variables

Copy `.env.example` to `.env.local` if you want to configure any optional variables:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `https://yourdomain.in`). Defaults to `https://example.com`.
- `NEXT_PUBLIC_FORM_ENDPOINT` — Optional webhook/form endpoint (such as Formspree or a custom CRM URL). When set, `/api/contact` validates submissions server-side and forwards them there; when unset, `/api/contact` validates cleanly and presents prefilled WhatsApp and email fallback links.
- `NEXT_PUBLIC_GA_ID` — Optional Google Analytics 4 measurement ID (e.g. `G-XXXXXXXXXX`). Google Analytics scripts and CSP permissions are only included when this variable is set.

## Placeholders to Replace Before Going Live

All editable text, pricing, contacts, and links live in `src/content/`:

| Optional Item | Location | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Vercel Env Vars (or `src/content/site.ts`) | Automatically uses Vercel's production URL if unset; set your custom domain when connected |
| `social` links (`github`, `linkedin`, `instagram`, `x`) | `src/content/site.ts` | Left blank until real profile links are added |
| `projects` (`[]`) | `src/content/projects.ts` | Add approved client projects to reveal "Selected work" |
| `testimonials` (`[]`) | `src/content/testimonials.ts` | Add verified client quotes to reveal "Testimonials" |

## Editing Content (`src/content/*.ts`)

- `src/content/site.ts` — Brand name, phone, WhatsApp number, email, social links, navigation, hero copy, 5-step process, and verifiable quality points.
- `src/content/hi.ts` — Natural conversational Hindi copy across all pages, navigation, buttons, planner, services, plans, FAQs, and contact form.
- `src/content/showcase.ts` — Interactive UI showcase entries and local screenshots stored in `public/showcase/`.
- `src/content/services.ts` — Service descriptions, deliverables, tech chips, and SEO metadata for all four services.
- `src/content/pricing.ts` — Package tiers, technical details, exclusions, add-ons, comparison table rows, and scoping/ownership policies.
- `src/content/faq.ts` — Categorized FAQs (auto-synced with `FAQPage` JSON-LD).
- `src/content/glossary.ts` — Plain-language technology explanations.
- `src/content/projects.ts` — Portfolio projects (section stays hidden while empty).
- `src/content/testimonials.ts` — Client testimonials (section stays hidden while empty).

## Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into Vercel (zero custom build configuration required).
3. Set `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORM_ENDPOINT` / `NEXT_PUBLIC_GA_ID`) in Vercel Project Settings → Environment Variables.
4. Deploy. Static marketing pages are prerendered at build time, `opengraph-image` uses `next/og`, `/api/contact` runs as a standard Route Handler, and security headers are applied via `next.config.ts`.
