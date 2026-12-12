# vonporat.com — Quality Standards

Public site reviewed on 2026-12-12.

## Purpose

This document defines what must be true before work on vonporat.com can be considered complete.

It turns project intent into reviewable acceptance criteria across functionality, design, content, CMS behavior, accessibility, SEO, performance, security, testing, deployment, and handoff.

- `AGENTS.md` defines mandatory agent behavior, task classification (SMALL/MEDIUM/LARGE), and operational workflows.
- `PROJECT_CONTEXT.md` defines the site's purpose and identity.
- `SITE_ARCHITECTURE.md` defines routes and ownership.
- `DESIGN_SYSTEM.md` defines visual quality and layout rules.
- `CONTENT_GUIDE.md` defines editorial quality and approved copy.
- `TECHNICAL_SYSTEM.md` defines technical architecture and operations.
- This file defines quality standards and reference acceptance criteria.

> [!NOTE]
> **Operational Authority Notice**: Operational workflows, task classification (SMALL, MEDIUM, LARGE), and verification levels are defined authoritatively in [`AGENTS.md`](../../AGENTS.md). This document serves as reference criteria for quality standards and acceptance guidelines, scaled to the task tier.

## Core quality principle

**Implemented is not the same as complete.**

A change is complete only when the intended outcome works, relevant risks have been checked, the result fits the established Obsidian Noir system, and verification evidence is documented.

Do not call work finished because code was written, a page rendered once, a build command started, or a deployment was triggered.

## Quality levels

### Mandatory gates
These apply to every change unless genuinely irrelevant:
- The requested outcome is satisfied.
- Relevant existing behavior is preserved.
- No unrelated user changes are overwritten.
- No secrets or private content are exposed.
- Claims about verification are truthful.
- The final diff is reviewed.
- Known project constraints remain intact.

### Task-dependent gates
Apply these whenever the task affects the area:
- Functional behavior & Regression testing
- Visual identity & Responsive layout
- Accessibility & Semantic markup
- Content accuracy & Brand boundaries
- CMS publishing & Draft protection
- Media handling & Performance
- SEO, Sitemaps & Metadata
- Database migrations & Deployments

Do not perform irrelevant ceremonial checks. Do not skip relevant checks because a change appears small.

## Evidence standard

Every completion claim needs appropriate evidence:

| Claim | Acceptable evidence |
| --- | --- |
| “The code compiles” | Successful production build (`npm run build`). |
| “Lint passes” | Successful ESLint check (`npm run lint`) with 0 errors/warnings on affected files. |
| “The page works” | Inspection of the relevant route, layout, and interactive controls. |
| “Mobile layout is verified” | Screenshots/inspection across mobile viewports (`390x844`, `360x800`, `390x600`). |
| “Image is optimized” | Appropriate format (WebP, AVIF, SVG), reserved dimensions, and verified rendered output. |
| “The post is public” | Querying published state and verifying public rendering. |
| “The deployment succeeded” | Successful Vercel deployment and verification of the live URL on `vonporat.com`. |
| “SEO is correct” | Inspection of rendered title, meta description, canonical URL, and Open Graph tags. |
| “Accessible” | Keyboard focus visibility, semantic landmarks, descriptive alt text, and reduced-motion support. |

## Verification language

- **Implemented** — the requested change was made in code or content.
- **Checked locally** — behavior was inspected in a local development environment.
- **Automated checks passed** — list the actual commands (`npm run build`, `npm run lint`).
- **Production verified** — the live production URL was opened and inspected.
- **Not verified** — state the missing environment, command, or dependency.

Never replace “not verified” with “should work.”

## Universal acceptance criteria

Before completing any change:
- [ ] The user request has been reread and addressed completely.
- [ ] The affected area and intended outcome are verified in the codebase.
- [ ] Relevant project documentation has been followed.
- [ ] The change is focused and avoids modifying unrelated files.
- [ ] Existing user changes are preserved.
- [ ] The final diff has been reviewed.
- [ ] No secrets, passwords, or tokens appear in code, Markdown, or output.
- [ ] Relevant checks have been run according to the task level in AGENTS.md (e.g. targeted lint on affected files for SMALL/MEDIUM; full build for LARGE or pre-deployment).
- [ ] Remaining risk is concrete rather than speculative.

## Functional quality

- Initial page load, direct navigation, and browser refresh work reliably.
- Client-side navigation maintains active navigation state.
- Interactive links, email CTAs, and external destinations operate properly.
- Dynamic data queries fail gracefully when data is missing or empty.
- Error and not-found states provide a clear way to return to main sections.

## Regression quality

### Minimum regression scope
- The changed component or route.
- Shared components it uses (e.g. `Navbar.js`, `Footer.js`, `GlassCard.js`).
- The closest related route.
- Desktop and mobile viewports.
- Published/draft boundaries when CMS is affected.

### Shared-system changes
Changes to global styles, navigation, footer, or CMS schemas require inspecting all public routes.

## Visual identity quality (Obsidian Noir)

- Obsidian and graphite surfaces remain the visual foundation.
- Bone or warm off-white text remains readable.
- Purple (`accent-purple`) is the primary accent; turquoise/cyan (`accent-cyan`) is secondary.
- Smoked glass and blur effects are selective and performant.
- Section hierarchy and negative space are clear and well-paced.
- Content-driven card sizing without artificial empty space.

## Responsive quality

Mobile is a first-class layout, not a compressed desktop view.

### Reference viewports for UI verification
Visual verification is risk-based (see `AGENTS.md`):
- **SMALL changes**: No screenshots or browser sessions needed.
- **MEDIUM changes**: One targeted viewport (e.g. `390×844` mobile or `1280×800` desktop) when useful to verify contained layout/overflow.
- **LARGE, responsive, or cross-page changes**: Standard multi-viewport suite:
  - `1440 × 900` (Wide Desktop)
  - `1280 × 800` (Standard Desktop)
  - `1024 × 768` (Small Desktop / Tablet Landscape)
  - `768 × 1024` (Tablet Portrait)
  - `390 × 844` (Standard Mobile)
  - `360 × 800` (Narrow Mobile)

### Responsive acceptance
- No horizontal overflow or clipped text.
- Navigation and hamburger menu operate smoothly.
- Text uses readable measures and wraps naturally without `white-space: nowrap`.
- Comfortable touch targets (minimum 44–48px per accessibility standards).
- Multi-column layouts stack before becoming cramped.
- Layout remains usable under browser zoom (up to 200%).

## Accessibility quality

- **Keyboard navigation**: All interactive elements reachable with visible focus rings (`focus-visible:ring-2 focus-visible:ring-accent-purple`).
- **Semantic structure**: Proper landmarks (`nav`, `main`, `footer`), logical heading hierarchy (`h1` &rarr; `h2` &rarr; `h3`), and labeled form/button controls.
- **Images and media**: Descriptive alt text on content images; purely decorative imagery marked appropriately.
- **Color & motion**: WCAG AA contrast compliance; transitions respect `prefers-reduced-motion`.

## Content quality

- Public copy is written in English.
- Claims, roles, dates, and credits are verifiable against real work.
- Personal, calm, confident, and specific voice without inflated superlatives.
- Brand boundaries respected (no Ashwrithe ritual lore on general personal pages).
- Official project names spelled accurately (`vonporat.com`, `Realmforged`, `Ashwrithe`).
- No em dashes or spaced en dashes used as punctuation in copy, alt text or metadata. CMS gallery titles are exempt.
- Meta descriptions are 120–160 characters and match the page.

## Page-specific quality criteria

### Home (`/`) — Approved & Locked
- [ ] Conceptual journey: `Why → Proof → Expressions → How → Now → Journal → Contact`.
- [ ] Hero: `Creative instinct, given structure.` with identity line `Guitarist · Visual Artist · Systems-Minded Creator`.
- [ ] Selected Work: desktop carousel (snap scroll, arrows, centre card in focus) with six cards; stacked on mobile; no horizontal page scroll.
- [ ] Three Core Expressions link to `/music`, `/art`, and `/projects`.
- [ ] Process section uses `01 Observe → 02 Structure → 03 Create → 04 Refine`.
- [ ] Currently items link to their projects.
- [ ] Journal preview renders latest published notes with fallback.

### Projects (`/projects`) — Approved & Locked
- [ ] Publicly visible in navigation (`Navbar.js`).
- [ ] Featured Work shows `3D House Model`, `StatLab`, `Home Control Panel` and `DMAIC Companion` in order. The house model opens `/gallery?category=3d-house`.
- [ ] Broader Practice: `DMAIC Companion`, `Home Control Panel`, `vonporat.com`.
- [ ] The three case studies at `/projects/statlab`, `/projects/home-control-panel` and `/projects/dmaic-companion` load, appear in the sitemap and work at phone width. Check the shared image viewer on StatLab and Home Control Panel.
- [ ] Proof cards state purpose, role, evidence, and valid destination.
- [ ] No invented case studies or placeholder metrics; no employer name; no private repository links.

### Music (`/music`) — Approved & Locked
- [ ] Realmforged and Ashwrithe receive active priority.
- [ ] Verified releases (*Through Ash and Light*, *Echoes of Betrayal*, *Spiritbound*) have working links.
- [ ] Bands & Contributions identifies Patrik's roles in Freternia and Cromonic.
- [ ] The introduction's reference to more than three decades is consistent with the 35+ years stated on About and in Music metadata.

### Art (`/art`) — Approved & Locked
- [ ] Physical Craft appears first, followed by Traditional Studies and Tattoo Practice. The gallery links open the Leatherface, Eddie the Trooper and Darth Vader Diorama albums. No AI-generated imagery.
- [ ] Synthetic skin practice pieces identified honestly.
- [ ] Interactive lightbox modal functions with zoom, captions, and keyboard navigation.

### Gallery (`/gallery`) — Approved & Locked
- [ ] Albums and images load from Payload CMS; the static fallback renders if the CMS is unavailable.
- [ ] Category and album links retain their selections when opened directly. Check orientation filters, grid controls and slideshow.
- [ ] Verify the sitemap entry against the intended indexing policy. The [production check](./PLANS.md#production-check) found a conflict between sitemap inclusion and `noindex, nofollow`.

### About (`/about`) — Approved & Locked
- [ ] Editorial hero with the studio portrait beside the heading (under it on mobile); no hero buttons.
- [ ] Core Facts band: `Sweden`, `35+ years`, `Lean Six Sigma Green Belt`, `Realmforged & Ashwrithe`; 2×2 on mobile.
- [ ] Pull quote, linked image triptych, and How I Work matrix render at every reference viewport.
- [ ] Contextual capability modes with equal-height cards, without software-logo walls.

### Contact (`/contact`) — Approved & Locked
- [ ] Email-led: Send an Email CTA (configured `mailto:`) with comfortable touch target, plus the visible address and a working Copy button.
- [ ] LinkedIn, X and Instagram fit on a single row at the target widths. Verify the destination handles against the label. The X handle discrepancy remains open. Check Home's Threads link separately.
- [ ] Reasons to write and signature present; email comes before the reasons on mobile.
- [ ] Form-free layout without fields or booking widgets.

### Blog (`/blog` and `/blog/[slug]`)

The index awaits approval. Individual article templates fall outside that design review. The following publication checks cover both.
- [ ] Journal listing with `JOURNAL` eyebrow, category filters, and dynamic `LATEST NOTE`.
- [ ] Filters reflect the CMS categories. The 2026-12-12 list was `Music`, `Visual Art`, `Making`, `Technology`, `Process`, `Personal`, `Projects`, `3D Modelling`, `Learning`. `All` clears the filter.
- [ ] Post titles follow `<Title> | Journal | Patrik von Porat`; each article has exactly one `<h1>` (body headings start at H2).
- [ ] Clean text-led card fallbacks for posts without featured images.
- [ ] Published/draft boundary intact (draft posts never exposed publicly).
- [ ] Lexical rich-text body renders with clean typography.

## CMS quality

- **Admin panel**: Authenticated editor can manage collections at `/admin`.
- **Draft protection**: Drafts can be saved incomplete and are never exposed publicly.
- **Publishing flow**: Published posts appear on blog index and slug routes with correct metadata.
- **Schema changes**: Migrations and generated types tested before production deployment.

## Media quality

- Images use modern formats (WebP, AVIF, SVG, PNG where transparency is required).
- Dimensions are reserved to prevent layout shift (CLS target < 0.1).
- Purpose-sized assets (thumbnails are not served as multi-megabyte originals).
- Deliberate fallbacks when media is missing.

## SEO quality

- Page titles and meta descriptions are unique, accurate, and concise.
- Canonical URLs resolve to the intended published page. Compare the host, path, final HTTP status and Open Graph URL, especially after slug changes.
- Open Graph tags and social preview images resolve properly.
- Compare all published, indexable routes with the sitemap, including posts beyond the first page of results. Exclude private and administrative routes. See [PLANS.md](./PLANS.md#production-check) for the open discrepancies.

## Performance quality

- Measure before and after media or layout changes.
- Above-the-fold assets load promptly; below-the-fold media is lazy-loaded.
- Avoid heavy backdrop-filter layers and continuous animation loops.
- Prevent unexpected layout shift (CLS < 0.1).

## Security and privacy quality

- No secrets, database connection strings, or API tokens in code, Markdown, logs, or screenshots.
- Server-only variables remain server-only.
- Authentication and authorization rules are strictly maintained.
- Private and draft content remains protected.

## Code quality

- Follows existing App Router module patterns and naming conventions.
- Clean TypeScript/JavaScript with proper error handling.
- Dead code, debug statements, and test artifacts are removed before completion.
- No unnecessary production dependencies added.

## Automated testing & build verification

Operational verification scales to the task tier (see `AGENTS.md`):
- **SMALL**: Run only the smallest relevant check (e.g. `npx eslint path/to/file.js` for changed code, or no commands if purely static copy/markdown).
- **MEDIUM**: Targeted lint (`npx eslint <files>`) and component tests on affected modules.
- **LARGE / Pre-deployment**: Full `npm run build` and `npm run lint`.
- **Pre-deployment rule**: If the user explicitly requests a commit and push to production for any change, run appropriate build validation (`npm run build`) before pushing.

## Deployment quality

- Production deployments are authorized by the user. Never commit or push without explicit user instruction.
- Changes committed to `main` trigger Vercel deployment.
- Deployed routes verified on `https://vonporat.com` post-release.

## Severity model

- **Blocker**: Secret exposure, broken build, public draft exposure, broken primary route, data-loss risk. (Must be resolved immediately).
- **Major**: Broken mobile layout, broken navigation, missing critical asset, severe performance regression. (Must be resolved before completion).
- **Minor**: Inconsistent spacing, non-critical caption issue, minor metadata mismatch.
- **Observation**: Useful follow-up outside the current task scope.

## Change-type checklists

### Copy-only change
- [ ] Facts, spelling, and brand boundaries verified.
- [ ] Nearby repetition avoided.
- [ ] Line wrapping and typography measures checked.
- [ ] Relevant route inspected.

### Visual component change
- [ ] Design system tokens and Obsidian Noir rules followed.
- [ ] Relevant desktop/mobile viewport inspected as needed.
- [ ] Focus, hover, and active states checked.
- [ ] Reduced motion respected.

### Blog / CMS change
- [ ] Admin editing and validation checked.
- [ ] Draft and published states tested.
- [ ] Listing and slug routes verified.
- [ ] Rich-text rendering and media checked.

### Route or navigation change
- [ ] Desktop header and mobile menu checked.
- [ ] Active states and footer links verified.
- [ ] Sitemap, metadata, and canonical URLs checked.

## Final Definition of Done

A task is complete when criteria matching its scope are met (see `AGENTS.md`):
1. **Outcome**: The user's requested result is fully implemented.
2. **Scope**: Unrelated areas and user changes are preserved.
3. **Identity**: The result fits the personal Obsidian Noir aesthetic.
4. **Content**: Claims, terminology, and copy are accurate.
5. **Responsive**: UI works across relevant viewports (scaled by task risk).
6. **Accessible**: Semantic markup, keyboard focus, and contrast standards are preserved.
7. **CMS**: Draft, published, and admin boundaries remain protected.
8. **SEO**: Metadata, Open Graph tags, and canonicals are intact when affected.
9. **Performance**: Layout stability is preserved (CLS < 0.1) without visual bloat.
10. **Security**: No secrets or credentials are exposed.
11. **Code & Validation**: Relevant validation passes (targeted for SMALL/MEDIUM; full build and lint for LARGE or pre-deployment).
12. **Deployment**: Target environment verified only when deployment was explicitly requested.
13. **Documentation**: Durable changes recorded when architecture or policies change.
14. **Handoff**: Clear, direct communication in chat. Ceremonial walkthrough artifacts and templates are reserved for LARGE plans or explicit user requests.

## Handoff template (Reference for LARGE tasks or formal milestones)

```md
## Outcome
Summary of what was accomplished.

## Main files
- List of changed files.

## Verification
- Commands run (`npm run build`, `npm run lint`).
- Viewports inspected (`1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, `360x800`).
- Environment verified (local / preview / production).

## Deployment state
- Target branch and live URL verification.

## Remaining risk
- Concrete unresolved items or “None identified within the verified scope.”
```
