# vonporat.com — Execution Plans & Roadmap

Public site reviewed on 2026-12-12.

## Purpose

This document defines when and how to create an execution plan for significant work on vonporat.com, and tracks active work status, completed milestones, and the remaining project roadmap.

- `AGENTS.md` defines mandatory agent behavior and current page statuses.
- `PROJECT_CONTEXT.md` defines project identity and audiences.
- `SITE_ARCHITECTURE.md` defines routes and ownership boundaries.
- `QUALITY_STANDARDS.md` defines acceptance criteria and verification procedures.

---

## Current Roadmap & Project Status

### 1. Approved pages and features

The dates below record earlier approvals. The descriptions reflect the public site on 2026-12-12. Later changes retain their own review history.

| Page / Feature | Current scope | Original lock date |
| --- | --- | --- |
| **Home** (`/`) | Hero over the selectable WebGL background (`harmonic-nexus` default), Selected Work carousel (6 cards), Explore by discipline, How I Work, Currently, Journal preview, closing exit. | 2026-10-20 |
| **Projects** (`/projects`) | Featured Work shows 3D House Model, StatLab, Home Control Panel and DMAIC Companion. Broader Practice covers DMAIC Companion, Home Control Panel and vonporat.com. | 2026-10-19 |
| **Case studies** | `/projects/dmaic-companion`, `/projects/home-control-panel`. | 2026-10-19 |
| **Music** (`/music`) | Realmforged and Ashwrithe, three selected releases, and contributions to Freternia and Cromonic. | 2026-08-25 |
| **Art** (`/art`) | Physical Craft with build logs, Traditional Studies, Tattoo Practice and the full-screen lightbox. No AI-generated imagery. | 2026-10-22 |
| **Gallery** (`/gallery`) | CMS-driven photo albums and build progress with static fallback. | 2026-10-11 |
| **About** (`/about`) | Editorial hero with portrait, Core Facts, background and pull quote, image triptych, How I Work matrix, capabilities, closing. | 2026-10-20 |
| **Contact** (`/contact`) | Email action, copyable address, LinkedIn, X, Instagram and signature. The X handle needs confirmation. | 2026-10-20 |
| **Theme Selector** | Payload CMS SiteSettings Global + Admin Dashboard card for 1-click background theme selection (Harmonic Nexus, Ferrofluid Pickup, Obsidian Shard, Chladni Plate, Ink in Water, Contour Flow, Alpine Landscape). | 2026-11-17 |

**Additional live case study.** [StatLab](https://www.vonporat.com/projects/statlab) is linked from Projects and included in the sitemap. No separate approval date was recorded.

### 2. In Progress / Under Review

| Area | Current State | Next Action |
| --- | --- | --- |
| **Blog Index** (`/blog`) | Redesigned editorial journal (`JOURNAL`, dynamic `LATEST NOTE`, category filters, text-led card fallbacks) is implemented and live. | Awaiting Patrik's final review and approval. |
| **Liquid Glass** | The local working tree includes a toggle, migration file and effects for navigation, cards and buttons. | Verify migration and deployment status separately. The public check found no evidence of a release. |
| **Background themes** | Production supplied Obsidian Shard on 2026-12-12. Harmonic Nexus remains the default. | Verify Obsidian Shard and Ferrofluid Pickup on mobile and less powerful GPUs. The Ferrofluid pointer interaction also needs review. |

### 3. Remaining Final Work

| Task | Scope & Objectives | Status |
| --- | --- | --- |
| **Global consistency** | The footer tagline was updated on 2026-10-20. The navigation order and footer text matched across 29 pages on 2026-12-12. Check interactive navigation, heading scales, line heights and widths on desktop and mobile. | In progress |
| **Contact channels** | Confirm the intended social account and correct the shared handle claim. | Open |
| **Article canonical URLs** | Both incorrect CMS values were corrected. The public HTML now contains matching canonical paths for all 18 articles. | Verified in production on 2026-12-12 |
| **Automatic canonical updates** | The Posts hook follows slug changes for existing self-links and preserves custom destinations. Tests cover partial updates and full form saves. | Covered by automated tests |
| **CMS content cleanup** (Patrik) | Correct the five duplicate H1 headings and punctuation issues listed below. Gallery titles remain exempt under D-035. | Pending |
| **SEO and accessibility** | Reconcile the sitemap, host, indexing policy and metadata. Check landmarks, keyboard navigation, focus states and accessible names. | In progress |
| **Final Performance & Mobile QA** | • Mobile audits on image assets, layout shifts (CLS < 0.1), CSS backdrop-filters, and page load times. | Pending |
| **Final Production Verification** | • Final live production verification on `vonporat.com` after all pending items are resolved. | Pending |

## Production check

**2026-12-12** · [Home](https://www.vonporat.com/) · [Journal](https://www.vonporat.com/blog) · [Sitemap](https://www.vonporat.com/sitemap.xml) · [Robots](https://www.vonporat.com/robots.txt)

The eight main pages, three case studies and 18 articles linked from the journal all returned HTTP 200 after redirects. The check covered public HTTP responses, text, links, metadata and selected gallery filters. It did not establish formal approval, database state, admin behavior, search engine coverage or mobile performance.

### Canonical URLs corrected on 2026-12-12

The two articles below had stale `seo.canonicalUrl` values. Both fields now use the current article path. Following each canonical URL through the existing HTTP 307 redirect to the www host returned the correct article with HTTP 200. All 18 public article paths matched their canonical paths on recheck. The old paths are listed for reference. No redirects were added.

| Verified article and current canonical path | Previous canonical path (HTTP 404 at initial check) |
| --- | --- |
| [`/blog/building-dmaic-companion`](https://www.vonporat.com/blog/building-dmaic-companion) | `/blog/dmaic-companion` |
| [`/blog/leatherface-resin-print-painting`](https://www.vonporat.com/blog/leatherface-resin-print-painting) | `/blog/from-resin-to-shelf-completing-my-latest-figure` |

### Discovery and metadata

- **Sitemap.** The 21 entries cover all 11 fixed pages and the ten newest articles. The eight older articles are absent. Review pagination in `src/app/sitemap.js` and compare the full set of published, indexable article paths with the generated sitemap.
- **Host.** Requests to `vonporat.com` redirected to `www.vonporat.com` with HTTP 307. Canonicals and the sitemap use the bare domain. Confirm the preferred host before changing either.
- **Gallery.** The sitemap includes `/gallery` while its metadata requests `noindex, nofollow`. Confirm whether the gallery should appear in search results. The page also lacks `og:image`. All 22 distinct Open Graph image URLs declared across the site returned HTTP 200 with an image content type.
- **Descriptions.** Projects (102 characters) and six articles fell below the internal minimum of 120 characters. See the table below.

### Content and navigation

- **Headings.** Five articles have a second H1 in the body. Keep one page title and start body headings at H2.
- **Punctuation.** Eleven posts contain em dashes or spaced en dashes in their own title, excerpt or body. Including metadata brings the total to 12 distinct posts. Adjacent article cards were excluded.
- **Categories.** The journal offered nine categories plus `All`. The two additions are 3D Modelling and Learning.
- **Gallery.** The page showed 98 images across 3D Prints (64), Summer 2026 (23) and 3D House (11). The 3D Prints albums were Eddie the Trooper (31), Darth Vader Diorama (17) and Leatherface (16).
- **Contact.** LinkedIn, X and Instagram are live. The X link points to `@patvonp` while the shared label says `@patrikvonporat`. Home and the Person structured data still reference Threads.

### Journal checks by article

Each row reflects the 2026-12-12 check. A count of two H1s means the body contains an additional page heading. The punctuation column lists where a dash was found under D-035. Description length is measured in characters.

| Article | In sitemap | H1 count | Dash locations | Description length |
| --- | --- | --- | --- | --- |
| [Starting Naked Statistics](https://www.vonporat.com/blog/starting-naked-statistics) | Yes | 1 | None | 125 |
| [Where Ideas Take Shape](https://www.vonporat.com/blog/my-creative-workspace) | Yes | 1 | Title or excerpt, Metadata | **88** |
| [From Resin to Shelf: My Leatherface Figure](https://www.vonporat.com/blog/leatherface-resin-print-painting) | Yes | **2** | Metadata | **92** |
| [Starting a 3D model of our house in Blender](https://www.vonporat.com/blog/modelling-our-house-in-blender) | Yes | **2** | None | 127 |
| [Exploring the idea of personal miniatures](https://www.vonporat.com/blog/exploring-personal-miniatures) | Yes | 1 | None | 150 |
| [My Next Reading Venture: Exploring New Perspectives](https://www.vonporat.com/blog/my-next-reading-venture-exploring-new-perspectives) | Yes | 1 | Body | **109** |
| [Building a Wall-Mounted Control Panel for My Smart Home](https://www.vonporat.com/blog/custom-home-assistant-dashboard-raspberry-pi) | Yes | 1 | Title or excerpt | 144 |
| [Priming Eddie: Preparing for Paint](https://www.vonporat.com/blog/priming-eddie-preparing-for-paint) | Yes | 1 | None | **91** |
| [Building Eddie: From Printing to Preparation](https://www.vonporat.com/blog/building-eddie-from-printing-to-preparation) | Yes | **2** | None | 157 |
| [Building my own improvement toolbox](https://www.vonporat.com/blog/building-dmaic-companion) | Yes | 1 | Body | 133 |
| [My Resin Printer Kept Failing, So I Took It Apart](https://www.vonporat.com/blog/servicing-my-resin-printer-after-too-many-failed-prints) | **No** | 1 | Title or excerpt, Body, Metadata | 125 |
| [An Analog Workbench](https://www.vonporat.com/blog/an-analog-workbench) | **No** | 1 | Body | 148 |
| [Building Eddie: Starting with the Head](https://www.vonporat.com/blog/iron-maiden-eddie-the-trooper) | **No** | **2** | Body | **119** |
| [Growing Tobacco, Slowly](https://www.vonporat.com/blog/growing-tobacco-slowly) | **No** | **2** | Title or excerpt, Metadata | 131 |
| [A New Chapter on Two Wheels](https://www.vonporat.com/blog/a-new-chapter-on-two-wheels) | **No** | 1 | Title or excerpt | 123 |
| [Creating the Ashwrithe Logo in Adobe Illustrator](https://www.vonporat.com/blog/creating-the-ashwrithe-logo-in-adobe-illustrator) | **No** | 1 | Body | **119** |
| [Tactile Sanity: Why More Tech Makes Me Crave the Analog](https://www.vonporat.com/blog/finding-analog-balance-in-a-digital-world) | **No** | 1 | None | 146 |
| [Welcome to the Creative Hub](https://www.vonporat.com/blog/welcome-to-the-creative-hub) | **No** | 1 | Title or excerpt, Metadata | 125 |

---

## When a formal plan is required

Create a formal plan before implementation for tasks such as:
- Broad homepage or multi-page structural changes
- Navigation or route restructuring
- Moving static content into Payload CMS
- Adding a new Payload collection or database migration
- Storage-adapter or media-URL redesign
- Major performance or dependency programs
- Authentication or access-control changes

### When a formal plan is usually unnecessary
A direct workflow is sufficient for:
- Small copy edits or single image replacements
- Focused CSS or typography corrections
- Broken link fixes or isolated accessibility adjustments
- Single blog post creation or documentation updates

---

## Planning principles

1. **Inspect before planning**: Ground the plan in actual repository code, routes, schemas, and dependencies.
2. **Plan toward an outcome**: Define what becomes true for the visitor or editor.
3. **Keep scope explicit**: Separate included work from excluded work.
4. **Reduce risk early**: Resolve data ownership, access rules, and media behavior before cosmetic styling.
5. **Executable verification**: Every step must have a concrete validation check.
6. **Keep the plan alive**: Update the plan when assumptions change or steps complete.

---

## Standard execution plan template

```md
# Plan — <Short task name>

Status: Draft | Approved | In progress | Blocked | Completed
Owner: <Agent / Contributor>
Created: YYYY-MM-DD
Updated: YYYY-MM-DD

## Goal
Describe the user-visible or system outcome.

## Why now
Explain the observed requirement or problem.

## Success criteria
- Observable result
- Quality and performance requirements
- Required verification

## Current state
Summarize verified implementation and behavior from code inspection.

## Scope
### Included
- Explicitly included work
### Excluded
- Explicitly excluded work

## Proposed approach
Describe the chosen approach and why it fits the current system.

## Affected areas
- Routes, components, CMS collections, styles, or dependencies.

## Implementation steps
1. [pending] Focused step 1 (expected result + verification)
2. [pending] Focused step 2 (expected result + verification)

## Verification plan
- Automated checks: Scaled to plan scope (e.g. `npm run build` and `npm run lint` for structural/LARGE tasks).
- Visual QA: Risk-based per `AGENTS.md` (targeted viewports for contained components; multi-viewport suite for responsive/cross-page redesigns).

## Risks and mitigations
| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Concrete risk | Low / Med / High | Low / Med / High | Preventative action |

## Progress log
- YYYY-MM-DD: Step completed or verified.

## Final handoff
Summary of outcome, main files, verification commands, and deployment state.
```

---

## Planning by change type

### Redesign or multi-page work
Address information hierarchy, existing design tokens, responsive behavior, accessibility, and page-by-page rollout.

### Navigation or route change
Address approved information architecture, desktop and mobile menus, active states, direct routes, footer links, sitemap, and canonical URLs.

### CMS collection or static-to-CMS migration
Address maintenance rationale, content ownership, collection schema, access control, draft/published behavior, migration, frontend queries, and admin UI.

### Database migration
Address verified target environment, migration review, data-loss risk, backups, application compatibility, and rollback strategy.

### Media or storage change
Address media schema, storage adapter, public URL construction, remote host permissions, and fallbacks.

### Performance program
Address baseline measurement, ranked opportunities (media, blur, layout stability), visual quality preservation, and before/after evidence.
