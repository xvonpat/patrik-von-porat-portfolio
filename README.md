# vonporat.com

Personal creative hub for **Patrik von Porat — guitarist, visual artist and systems-minded creator**.

[Visit vonporat.com](https://vonporat.com)

## Overview

vonporat.com brings Patrik's creative and analytical work together in one place:

- Music and guitar work (35+ years)
- Active projects: Realmforged and Ashwrithe
- Graphite drawing and visual practice
- Tattoo practice
- Miniatures and 3D printing
- Websites and digital experiments
- Lean Six Sigma, Power BI, process improvement, and systems thinking
- Long-form writing and behind-the-scenes documentation

The conceptual bridge between these disciplines is:

> **Observe → Structure → Create → Refine**

The site is a curated, evolving overview of selected work and active projects. It is not intended to be an exhaustive archive, a traditional CV, or a generic portfolio template.

## Technology

The platform is built on:

- **Next.js (App Router, Turbopack)** — public application, routes, rendering, and metadata
- **Three.js (WebGL)** — interactive 3D digital sculpture background engine with selectable themes
- **Payload CMS (v3.85+)** — private administration, rich-text editing, site settings globals, and structured publishing
- **Supabase / PostgreSQL** — persistent CMS data, settings, and media storage
- **Vercel** — hosting, deployment automation, Vercel Analytics, and Speed Insights
- **GitHub** — source control and automated deployment pipeline
- **Google Search Console** — indexing and search performance review

The repository is authoritative for exact dependencies, scripts, schemas, and runtime configuration.

## Public Navigation & Site Status

Current implemented navigation order (in `src/components/Navbar.js`):

```text
Home · Projects · Music · Art · Gallery · Blog · About · Contact
```

### Current Website Status

The public site was checked on 2026-12-12. Approval dates and outstanding issues are tracked in [PLANS.md](./docs/ai/PLANS.md).

| Page / Route | Status | Notes |
| --- | --- | --- |
| **Home** (`/`) | Approved & locked | Hero over the selectable WebGL background (`harmonic-nexus` default), Selected Work carousel, Explore by discipline, How I Work, Currently, Journal preview, closing exit. |
| **Projects** (`/projects`) | Approved & locked | Featured Work shows 3D House Model, StatLab, Home Control Panel and DMAIC Companion. Broader Practice covers DMAIC Companion, Home Control Panel and vonporat.com. |
| **Case studies** | Live | [StatLab](https://www.vonporat.com/projects/statlab), [Home Control Panel](https://www.vonporat.com/projects/home-control-panel) and [DMAIC Companion](https://www.vonporat.com/projects/dmaic-companion). The house model opens the [3D House gallery](https://www.vonporat.com/gallery?category=3d-house). |
| **Music** (`/music`) | Approved & locked | Realmforged & Ashwrithe priority, verified discography, Freternia/Cromonic legacy history. |
| **Art** (`/art`) | Approved & locked | Physical Craft and build logs, Traditional Studies, Tattoo Practice and a lightbox. |
| **Gallery** (`/gallery`) | Approved & locked | CMS collections for 3D Prints, Summer 2026 and 3D House, with a static fallback. |
| **About** (`/about`) | Approved & locked | Editorial hero with portrait, Core Facts, background and pull quote, image triptych, How I Work matrix, capabilities, closing. |
| **Contact** (`/contact`) | Approved & locked | Email and copyable address, LinkedIn, X and Instagram. The X handle differs from the shared label. |
| **Blog index** (`/blog`) | Under review | Journal with a lead story, nine CMS categories including 3D Modelling and Learning, and text cards for posts without images. |
| **Blog post** (`/blog/[slug]`) | Outside review | Individual article rendering templates. |
| **Global consistency audit** | In progress | The navigation order and footer text matched across 29 pages. Visual checks remain open. |
| **Final QA & performance audit** | Pending | All 18 published articles now have matching canonical paths after [two corrections](./docs/ai/PLANS.md#production-check). Eight articles are missing from the sitemap. Full accessibility and mobile checks remain open. |

## Content Ownership

- **Blog** is the primary CMS-driven public section (`posts` and `categories` collections).
- **Gallery** is CMS-driven (`gallery-images`, `gallery-albums`, `gallery-categories`) with static fallback data in the repository.
- **Site Settings** offers six homepage themes in the working tree. Harmonic Nexus is the default. The Unfinished was selected when The Butcher was added to the connected database on 2026-12-13. See the [technical reference](./docs/ai/TECHNICAL_SYSTEM.md) for all six options and preview links.
- **Home, Music, Art, Projects, About, and Contact** remain repository-managed by default.
- New Payload collections or broader CMS migrations require an observed maintenance need and explicit approval.
- Draft and private content must never be exposed publicly.

## Local Development

### Prerequisites

- Node.js (LTS recommended)
- `npm` (matching package-lock.json)
- Environment variables configured in `.env` (never commit real secret values)

### Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run ESLint check
npm run lint

# Build for production
npm run build
```

## Security Rules

Never place real credentials, passwords, service tokens, API keys, or connection strings in this README, source code, committed environment files, screenshots, logs, or documentation.

If a secret is found in tracked files:
1. Do not repeat its value.
2. Rotate it through the provider immediately.
3. Update environment stores.
4. Remove the exposed value from tracked files.

## Project Documentation

AI agents and contributors must read [`AGENTS.md`](./AGENTS.md) before making changes.

Detailed documentation in [`docs/ai/`](./docs/ai/):

- [`PROJECT_CONTEXT.md`](./docs/ai/PROJECT_CONTEXT.md) — Purpose, identity, audience, and content pillars
- [`SITE_ARCHITECTURE.md`](./docs/ai/SITE_ARCHITECTURE.md) — Routes, page responsibilities, content ownership, and data flow
- [`DESIGN_SYSTEM.md`](./docs/ai/DESIGN_SYSTEM.md) — Obsidian Noir visual system, design tokens, and interaction rules
- [`CONTENT_GUIDE.md`](./docs/ai/CONTENT_GUIDE.md) — Voice, approved messaging, page copy, CTAs, and terminology
- [`TECHNICAL_SYSTEM.md`](./docs/ai/TECHNICAL_SYSTEM.md) — Technical architecture, Payload CMS, Supabase, and operations
- [`QUALITY_STANDARDS.md`](./docs/ai/QUALITY_STANDARDS.md) — Acceptance criteria, verification checklists, and Definition of Done
- [`DECISIONS.md`](./docs/ai/DECISIONS.md) — Durable decision log (active and historical records)
- [`PLANS.md`](./docs/ai/PLANS.md) — Execution planning standards and status tracking

## License and Reuse

This repository contains personal branding, writing, artwork, media, and project material belonging to Patrik von Porat and associated projects. Do not reuse creative assets or content without permission.
