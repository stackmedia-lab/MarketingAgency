# Fabrica® Agency — Next.js + Sanity CMS

A modern agency website inspired by **fabrica.framer.media** with content/page architecture inspired by **rs-media-next-js-jvkd.vercel.app**.

Built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Sanity CMS** (with mock fallback so it runs out-of-the-box).

## Pages

- `/` — Animated hero, clients marquee, projects grid, stats, services, testimonials, CTA
- `/about` — Studio story & principles
- `/services` — Full service catalog
- `/projects` — All case studies
- `/projects/[slug]` — Case study detail
- `/blog` — Journal index
- `/blog/[slug]` — Article detail
- `/contact` — Inquiry form
- `/studio` — Embedded Sanity Studio (CMS)

## Quick start

```bash
npm install
npm run dev
```

The site works immediately using mock data. Visit http://localhost:3000.

## Connecting Sanity CMS

1. Install the Sanity CLI globally:
   ```bash
   npm install -g sanity@latest
   ```
2. Create a new Sanity project:
   ```bash
   sanity init
   ```
   - Choose **Create new project**
   - Dataset: **production**
   - Output path: **current directory** (skip schema scaffolding — schemas are already included)
3. Copy `.env.example` to `.env.local` and fill in your project ID:
   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
4. Run the studio (embedded in the Next app):
   ```bash
   npm run dev
   # then visit http://localhost:3000/studio
   ```
5. Optionally deploy the standalone studio:
   ```bash
   npm run sanity:deploy
   ```

### CORS

In **sanity.io/manage** → API → CORS origins, add:
- `http://localhost:3000`
- Your Vercel preview & production URLs (e.g. `https://*.vercel.app` and your custom domain)

## Deploying to Vercel

```bash
git init
git add .
git commit -m "Initial commit"
# push to GitHub
```
Then import the repo in Vercel:
- **Framework**: Next.js (auto-detected)
- **Build command**: `next build`
- Add env vars from `.env.example`
- Deploy ✨

## Tech

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS + custom design tokens (dark theme + acid-green accent)
- Framer Motion (hero stagger, scroll reveals, marquee, magnetic buttons, smooth cursor, animated counters)
- Sanity v3 (embedded studio at `/studio`) + mock data fallback
- next/font for **Instrument Serif** (display) + **Inter** (sans)

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run sanity:dev` | Standalone Sanity Studio dev |
| `npm run sanity:deploy` | Deploy hosted Studio |

