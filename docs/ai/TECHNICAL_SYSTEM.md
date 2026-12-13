# vonporat.com — Technical System

Public site reviewed on 2026-12-12.

## Purpose

This document describes the technical architecture, operational boundaries, diagnostics, and development procedures for vonporat.com.

It is grounded in the actual codebase implementation and package configuration.

- `AGENTS.md` contains mandatory rules and current page statuses.
- `SITE_ARCHITECTURE.md` defines routes, page responsibilities, and content ownership.
- `QUALITY_STANDARDS.md` defines QA and verification workflows.
- The repository is authoritative for exact dependencies, file paths, scripts, and runtime behavior.

## Platform overview

| Layer | Technology | Details |
| --- | --- | --- |
| Frontend framework | Next.js 16.2.6 | App Router, Turbopack, React 19.2.4 |
| 3D Graphics engine | Three.js (WebGL) | Interactive 3D digital sculpture background engine with selectable themes |
| CMS engine | Payload CMS v3.85+ | Lexical rich-text editor, Postgres adapter, Local API, Globals |
| Database | Supabase / PostgreSQL | Persistent data storage for Payload CMS collections and site settings |
| Media storage | S3-compatible Supabase Storage | Payload `@payloadcms/storage-s3` plugin |
| Styling | Tailwind CSS v4 | PostCSS plugin, CSS theme variables |
| Hosting & Analytics | Vercel | Automatic deployments on `main`, Vercel Analytics, Speed Insights |
| Source control | GitHub | `xvonpat/patrik-von-porat-portfolio` |
| Search performance | Google Search Console | Indexing, sitemap, and canonical URL monitoring |

## System relationship

```mermaid
flowchart TD
    U["Visitor"] --> W["Next.js Application (App Router)"]
    A["Authenticated Editor"] --> P["Payload CMS Admin (/admin)"]
    P --> DB["Supabase PostgreSQL"]
    P --> MS["Supabase S3 Storage"]
    P --> S["SiteSettings Global"]
    S --> DB
    W --> DB
    W --> MS
    GH["GitHub (main)"] --> VC["Vercel Deployment Pipeline"]
    VC --> W
    W --> VA["Vercel Analytics"]
    W --> SC["Google Search Console"]
```

## Repository is authoritative

Before performing technical work, inspect the repository rather than relying on assumptions:
- Package manager and lockfile (`package-lock.json` &rarr; `npm`)
- Next.js and Payload versions in `package.json`
- Next.js route tree in `src/app/(app)/`
- Payload configuration in `payload.config.ts`, collections in `src/collections/`, and globals in `src/globals/`
- Database and storage adapter configurations
- Environment-variable names in `.env` and call sites
- Available scripts in `package.json`

## Content ownership boundary

### CMS-driven (Payload CMS)
- **`posts` collection**: Blog articles, titles, slugs, excerpts, rich-text body, category, published status, publish dates, and cover media.
- **`categories` collection** supplies the public blog filters. The 2026-12-12 list was `Music`, `Visual Art`, `Making`, `Technology`, `Process`, `Personal`, `Projects`, `3D Modelling`, `Learning`.
- **`gallery-categories`, `gallery-albums`, `gallery-images` collections**: The `/gallery` page content.
- **`admin-links` collection**: Shortcut links shown in the admin.
- **`media` collection**: Uploaded images and media records.
- **`users` collection**: Authenticated administrative users.
- **`site-settings` global** controls the homepage sculpture through Appearance and the `homepageBackground` field. The available options and database requirements appear below.

### Repository-managed (Static code)
- Homepage structure and copy (`src/app/(app)/page.js`)
- Projects page and case studies (`src/app/(app)/projects/`)
- Music page (`src/app/(app)/music/page.js`)
- Art page and client lightbox (`src/app/(app)/art/`)
- Gallery layout and static fallback data (`src/app/(app)/gallery/`); the content itself is CMS-driven
- About page (`src/app/(app)/about/page.js`)
- Contact page (`src/app/(app)/contact/page.js`, `src/components/ContactLinks.js`)
- Navigation and Footer components (`src/components/`)
- Interactive 3D WebGL sculpture engine (`src/components/digital-sculpture/`)
- Static assets and logos (`public/images/`)

Do not introduce dual ownership where the same value can be edited in both code and CMS without an explicit synchronization design.

## Public routes & navigation

Current implemented navigation order (in `src/components/Navbar.js`):

```text
Home (/) · Projects (/projects) · Music (/music) · Art (/art) · Gallery (/gallery) · Blog (/blog) · About (/about) · Contact (/contact)
```

Verified public routes:
- `/` combines a static composition with the selected background and the latest posts.
- `/projects` shows a four-card carousel, Broader Practice and Behind the Work.
- `/projects/statlab`, `/projects/home-control-panel` and `/projects/dmaic-companion` are static case studies. StatLab and Home Control Panel share `src/components/ShotLightbox.js`.
- `/music` covers current projects, selected releases and band contributions.
- `/art` presents Physical Craft, Traditional Studies and Tattoo Practice, with a client-side lightbox.
- `/gallery` uses the Payload gallery collections and a static fallback. The house model opens `/gallery?category=3d-house`.
- `/blog` lists articles and filters from Payload `posts` and `categories`.
- `/blog/[slug]` renders a single published post for public readers.
- `/about` contains the personal narrative, studio portrait and core facts.
- `/contact` provides email, LinkedIn, X and Instagram links.
- `src/app/sitemap.js` and `src/app/robots.js` generate `/sitemap.xml` and `/robots.txt`.

## Private and administrative boundaries

- `/admin`: private Payload CMS administration panel, with password or Google sign-in (`GoogleLoginButton`). The local Studio overview shows recent posts, gallery images and albums. It reads five records per visible collection with Payload access checks and links to the current theme. The sidebar retains Payload’s collection groups, account and logout controls. Use Ctrl+K or Cmd+K outside text editors to find pages and creation actions.
- `/admin/appearance` manages homepage previews, theme selection and the public Liquid Glass setting. Admin shortcut glass uses its own reduced-motion-aware provider.
- `/admin/analytics` loads Vercel analytics on demand. Gallery metrics, the sitemap and the Workbench remain at `/admin/gallery-metrics`, `/admin/sitemap` and `/admin/workbench`.
- All five custom views use `src/components/studio/StudioTemplate.js`. It redirects guests to the login page and checks Payload admin permission before rendering any view content. Keep data loading inside the protected component tree.
- `/api/preview`, `/api/exit-preview`: Next.js draft mode for previewing unpublished posts.
- `/api/oauth/google` (+ `/callback`): Google OAuth sign-in for the admin.
- `/api/workbench/*` (`config`, `generate`, `suggest`, `save-draft`): admin-only AI drafting of blog posts via the OpenAI API; drafts are saved unpublished.
- `/admin/` and `/api/` are disallowed in `robots`.
- Authentication endpoints, service routes, and database credentials must never be exposed publicly.
- Never weaken access control or authentication to simplify implementation.

## Payload CMS configuration

### Collection schema: `posts`
The `posts` collection (`src/collections/Posts.ts`) defines:

| Field | Type | Purpose |
| --- | --- | --- |
| `title` | Text | Article title (required). |
| `slug` | Text | Route slug; auto-generated from title if empty. |
| `category` | Relationship | References an entry in the `categories` collection. See [content ownership](#content-ownership-boundary) for the public filters. |
| `publishedDate` | Date | Publication date; auto-set to current time when published if empty. |
| `tags` | Array | Topic tags; auto-suggested from keywords if empty. |
| `status` | Select | `draft` or `published`. |
| `featured` | Checkbox | Featured status for editorial prioritization. |
| `featuredImage` | Upload | Relationship to `media` collection. |
| `excerpt` | Textarea | Summary; auto-generated from first paragraph if empty. |
| `content` | RichText | Lexical rich-text body. |
| `seo` | Group | `seoTitle`, `metaDescription`, `ogImage`, and `canonicalUrl` (auto-populated with fallbacks). |

### Global schema: `site-settings`
The `site-settings` Global (`src/globals/SiteSettings.ts`) controls site-wide runtime configurations:

| Field | Type | Options / Purpose |
| --- | --- | --- |
| `homepageBackground` | Select | `harmonic-nexus` (default), `the-unfinished`, `the-butcher`, `obsidian-monolith`, `obsidian-shard`, `contour-flow`. |

- The Appearance view (`src/components/BackgroundThemeDashboardCard.js`) lets editors preview a theme in a new tab or save it as the active theme.
- The homepage query (`src/app/(app)/page.js`) fetches the active theme via the Payload Local API with a 60-second revalidation window (`revalidate = 60`), with query-parameter overrides supported for immediate testing (`?theme=nexus`, `?theme=unfinished`, `?theme=butcher`, `?theme=monolith`, `?theme=obsidian`, `?theme=flow`).

On 2026-12-12 the public homepage passed `obsidian-shard` to `DigitalSculpture`. The local component initializes `data-theme` from the supplied theme and resolves any query override on mount.

On 2026-12-13 the connected database received `20261213_001000_add_sculpture_themes` and `20261213_003000_retire_homepage_themes`. The latter changes only retired selections to Harmonic Nexus. PostgreSQL retains legacy enum labels so older deployments can read them. The same day, `20261213_005000_add_the_butcher` added only the `the-butcher` enum value. The saved selection remained `the-unfinished`. Payload and the Appearance view offer the six options above. Old preview links fall back to Harmonic Nexus.

### Local Liquid Glass work

The 2026-12-12 working tree includes `site-settings.enableLiquidGlass` (default `false`), the Appearance toggle, `LiquidGlassProvider` and optional WebGL2 rendering for navigation, cards and buttons. This setting is independent of `homepageBackground`. A migration file named `20261210_223500_add_enable_liquid_glass.ts` exists locally. The public check found no Liquid Glass markers in page HTML or the homepage's linked scripts and styles. Migration execution and production deployment remain unverified.

### Blog query behavior
- `/blog` requests up to 100 published posts ordered by descending `publishedDate` and up to 100 categories ordered by `createdAt`. Home requests the three latest published posts.
- Draft posts remain private and are excluded from public sitemaps and listings.
- Featured images resolve to populated media URLs.
- Missing posts or invalid slugs trigger a custom not-found state.

### Sitemap and public metadata

- `src/app/sitemap.js` combines 11 fixed URLs with the first result set from a published-post query. It does not iterate through additional result pages. On 2026-12-12 the sitemap included the ten newest of 18 listed posts.
- **Production.** The article route uses a stored `seo.canonicalUrl` before falling back to the current slug. Two stale CMS values were corrected on 2026-12-12. The [production check](./PLANS.md#production-check) verified all 18 canonical paths. Review the canonical field when changing a slug, especially if a custom destination is set.
- **Post edits.** The `beforeValidate` hook in `src/collections/Posts.ts` regenerates a blank canonical or an unchanged self-link matching the previous slug on a rename. It recognizes the site's default absolute URL and the relative `/blog/<slug>` form. Custom destinations are preserved. Run `node --test tests/post-canonical.test.mjs` to exercise the hook without touching a database.
- Public requests to the bare domain redirected to `www.vonporat.com` with HTTP 307. The sitemap and canonical URLs use the bare domain. The preferred host needs confirmation.
- Gallery requests `noindex, nofollow` in `src/app/(app)/gallery/page.js` while the sitemap includes it. Its metadata lacks `og:image`.

### Gallery data

The page requests up to 100 published categories, 100 published albums and 500 published images, ordered by `order`. With no images, it loads the static fallback. Query parameters select a collection, album or photo. See the [route map](./SITE_ARCHITECTURE.md#route-map) for the public entry points.

### Lexical rich-text rendering
- Blog bodies use Payload's Lexical editor.
- The frontend renderer handles standard nodes: headings (`h1`–`h4`), paragraphs, lists (ordered/unordered), blockquotes, links, and embedded images.
- Content inherits typography styles defined in the design system.

## Interactive 3D Digital Sculpture Architecture (`DigitalSculpture`)

The hero section background runs a custom Three.js WebGL rendering engine (`src/components/digital-sculpture/`):

- **Theme Registry (`settings.js`)**:
  - `the-unfinished` uses the CC0 [Marble Bust 01](../../public/sculptures/CREDITS.md) mesh with a moving transition from stone to wireframe and particles (`exhibits/marble.js`).
  - `the-butcher` projects the gallery photograph of the hand-painted bust onto a simplified version of the supplied STL. The surface and wireframe share vertices with the sparks. See [mesh format and source](../../public/sculptures/CREDITS.md) and `exhibits/butcherMesh.js` for decoding.
  - `obsidian-monolith` uses four faceted solids around a violet core. A tap separates the pieces and reveals the core (`exhibits/monolith.js`). The existing `?theme=obsidian` shortcut still selects Obsidian Shard.
  - `harmonic-nexus` (Default): 3D cymatic guitar strings and a particle attractor around an obsidian core (`harmonic-nexus/scene.js`).
  - `obsidian-shard`: One piece of volcanic glass ray traced per pixel in a full-screen fragment shader (a convex solid cut by sixteen fracture planes, with refraction, one internal bounce and absorption). The pointer carries the key light and turns the piece slightly (`obsidian/scene.js`). Mobile layout and performance are not yet verified.
  - `contour-flow`: River-valley survey. Terrain is evaluated in the vertex shader (meandering channel + rolling fbm hills) and contour lines are drawn per pixel from the interpolated height with `fwidth` anti-aliasing, so they stay hair-thin at any density (`contour/scene.js`). Lines drift slowly downhill and a pulse travels along the valley.
- **Hero placement** for the three local sculptures uses a dedicated `data-sculpture-slot` on both `/` and `/home-test`. The shared renderer in `exhibits/stage.js` limits animation to 45 fps on desktop and 24 fps on small or touch screens. Reduced motion freezes the scene. WebGL failure displays the matching local WebP from `public/sculptures/`.
- **Dynamic Idle Loading**: each theme's scene module is imported via `requestIdleCallback` (timeout fallback) so page text and navigation are never blocked.
- **Shaders & Blending**: custom GLSL `ShaderMaterial`s per theme, mostly additive blending; angles are computed per fragment rather than interpolated (see D-031 notes on the harmonic-nexus seam fix).
- **Readability & Scroll Transition**: A smoothly feathered darkening veil (`readabilityMask`) protects left-hand reading typography; a `--section-calm` CSS variable dynamically fades sculpture contrast and brightness as the visitor scrolls towards *Selected Work*.
- **Performance & Battery Protections**:
  - Automatically pauses the `requestAnimationFrame` render loop when offscreen or when the browser tab is hidden.
  - Respects `prefers-reduced-motion` by freezing camera and pulse animations.
  - Mobile frame rate limiter (`mobileFps: 30`, reduced particle/filament counts).

## Media pipeline

```mermaid
flowchart LR
    E["Editor uploads media"] --> PM["Payload Media record"]
    PM --> ST["Supabase S3 Storage"]
    ST --> URL["Resolved public URL"]
    URL --> NX["Next.js Image Component"]
    NX --> V["Visitor"]
```

Requirements:
- Featured images resolve reliably on first load.
- Images use appropriate modern formats (WebP, AVIF, SVG, PNG where transparency is required).
- Reserved dimensions prevent unexpected layout shift.
- Media fallbacks ensure posts without featured images render clean text-led layouts.

## Supabase and PostgreSQL

- Connection string configured via environment variables.
- Uses `@payloadcms/db-postgres` adapter with connection pooling.
- Backups and data integrity are managed through Supabase infrastructure.
- Never run destructive raw SQL against production without a verified backup and rollback plan.

## Environment variables and security

Secrets belong exclusively in approved environment stores (`.env` locally, Vercel Environment Variables in production).

Variables referenced in code (names only):
- Database: `DATABASE_URL`
- Payload: `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`
- Storage: `SUPABASE_S3_BUCKET`, `SUPABASE_S3_ENDPOINT`, `SUPABASE_S3_ACCESS_KEY_ID`, `SUPABASE_S3_SECRET_ACCESS_KEY`
- Workbench AI drafting: `OPENAI_API_KEY`, `OPENAI_MODEL`
- Admin analytics dashboard: `VERCEL_ACCESS_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID`, `VERCEL_TEAM_SLUG`
- Google sign-in: Google OAuth client credentials and `GOOGLE_REDIRECT_URI`

All of these except `NEXT_PUBLIC_SERVER_URL` are secrets.

### Safe inspection rules
- Check variable presence and names without printing secret values.
- If a credential is accidentally exposed, treat it as compromised, rotate it immediately, update environment stores, and clean tracked content.

## Local development & commands

The repository uses `npm`:

```bash
# Install dependencies
npm install

# Start local development server (Turbopack)
npm run dev

# Run ESLint check on codebase
npm run lint

# Compile production build
npm run build

# Start production server locally
npm run start
```

## Git & Vercel deployment flow

Deployments are triggered only upon explicit user request:
1. Complete local changes and verify behavior according to the task level in `AGENTS.md`.
2. When the user explicitly requests a commit and push to production:
   - Run pre-deployment build validation (`npm run build` and `npm run lint`).
   - Review `git diff` for clean changes and secret safety.
   - Commit and push to `origin/main` as authorized.
3. Vercel automatically builds and deploys to `vonporat.com`.
4. Verify live routes on `https://vonporat.com` post-release.

## Performance baseline & workflow

- **Measurement**: Test desktop and mobile network payloads before and after media changes.
- **Image Optimization**: Serve purpose-sized WebP/AVIF images. Lazy-load below-the-fold media.
- **Layout Stability**: Reserve aspect ratios to maintain low cumulative layout shift (CLS < 0.1).
- **CSS Efficiency**: Restrain heavy backdrop-filters and avoid continuous animation loops.

## Troubleshooting diagnostic paths

- **Post missing from Blog**: Check `status === 'published'`, verify slug, inspect query revalidation cache.
- **Featured image broken**: Verify media relationship population, check Next.js remote image patterns.
- **Build fails**: Check first relevant compile error, inspect server/client import boundaries, verify TypeScript types.
- **Mobile feels slow**: Check unoptimized media, large backdrop-filter areas, or blocking scripts.

## Dependency & migration policies

- Add production dependencies only when the existing stack cannot solve the need clearly.
- Major framework or library upgrades must be planned and tested separately from feature changes.
- Database schema changes should use Payload-supported migrations with verified rollback procedures.

## Technical Definition of Done

A technical task is done when:
1. Requested functionality works as intended.
2. Relevant validation matching the task level in `AGENTS.md` passes (targeted checks for SMALL/MEDIUM; full `npm run build` and `npm run lint` for LARGE or pre-deployment).
3. Responsive layouts are verified when layout changes are introduced.
4. Draft/published and admin security boundaries remain intact.
5. No secrets or credentials appear in code, Markdown, or output.
6. Deployment is verified only when deployment was explicitly requested.
