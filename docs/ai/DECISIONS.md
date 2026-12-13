# vonporat.com — Decision Log

Public site reviewed on 2026-12-12.

## Purpose

The dated [production check](./PLANS.md#production-check) records current behavior and open defects. Historical entries below retain their original scope. Where a later implementation changed part of an entry, the status identifies which part still applies. Published changes alone do not establish new approvals.

This document records durable decisions for vonporat.com so they are not reopened during unrelated work.

It is not a backlog, idea list, changelog, or archive of every discussion. It contains decisions that materially govern the site's identity, content, design, architecture, publishing, security, or delivery.

## How to use this log

- Treat **Active** decisions as binding project context.
- Treat **Superseded** decisions as historical context only.
- Treat **Under review** decisions as unresolved; do not assume an outcome.
- A current explicit instruction from Patrik may override a recorded decision.
- When a request conflicts with an Active decision, identify the conflict before making a broad change.
- Do not reopen a decision merely because another solution is fashionable or technically possible.

## Status definitions

| Status | Meaning |
| --- | --- |
| Active | Current governing decision. |
| Under review | Explicitly being reconsidered; no replacement is final. |
| Superseded | Replaced by a newer decision. |
| Retired | No longer relevant because the system or need disappeared. |

---

## D-001 — Site role and positioning

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

### Decision

vonporat.com is Patrik von Porat's personal creative hub.

Canonical positioning:

> **Patrik von Porat — guitarist, visual artist and systems-minded creator.**

Supporting thought:

> **One identity. Many expressions.**

Process bridge:

> **Observe → Structure → Create → Refine**

### Rationale

The site needs to connect music, visual craft, technology, writing, and process improvement without forcing Patrik into one narrow professional label or presenting his interests as unrelated hobbies.

### Implications

- The site is not a conventional CV or portfolio template.
- It is not an exhaustive archive or a Linktree replacement.
- Pages show selected evidence and clear destinations.
- Tools and skills support the identity rather than replace it.

---

## D-002 — Public navigation order

**Status:** Active. The menu now includes Gallery.

**Decision date:** Updated 2026-08-25. Public order checked 2026-12-12.

### Decision

The current implemented public navigation order (in `src/components/Navbar.js`) is:

1. **Home** (`/`)
2. **Projects** (`/projects`)
3. **Music** (`/music`)
4. **Art** (`/art`)
5. **Gallery** (`/gallery`)
6. **Blog** (`/blog`)
7. **About** (`/about`)
8. **Contact** (`/contact`)

### Rationale

Placing Projects after Home gives visitors immediate access to concrete proof and creative worlds before exploring specific creative disciplines (Music, Art), deeper writing (Blog), full personal narrative (About), and direct contact.

### Implications

- Do not reorder navigation during unrelated design work.
- Mobile and desktop navigation follow the same sequence.
- Projects is public and active in navigation.

---

## D-003 — Projects remains hidden until ready

**Status:** Superseded (by D-018 on 2026-08-25)  
**Decision date:** 2026-06-01; superseded 2026-08-25

### Decision (Historical)

The `/projects` route was retained in code but kept hidden from public navigation until its descriptions, proof cards, images, and links were reviewed and approved.

### Rationale for Superseding

The curated Selected Work proof cards (`Realmforged`, `Ashwrithe`, `Visual Practice`, `vonporat.com`, `Systems & Improvement`), dedicated imagery, and live destinations have been reviewed, approved, and integrated into the public navigation.

---

## D-004 — Selected work over exhaustive archive

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

### Decision

The site presents a curated selection of work rather than everything Patrik has made.

### Rationale

Selection creates a clearer identity, stronger proof, better performance, and a maintainable site.

### Implications

- Art galleries and project cards are curated.
- Music history supports active work rather than competing equally with it.
- Homepage sections feature only the strongest current examples.

---

## D-005 — Active music projects receive priority

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

### Decision

Realmforged (Active) and Ashwrithe (In Development) are the primary active projects on Music. Freternia (1998–2023) and Cromonic (2014–2017) are presented as selected legacy work.

### Rationale

Visitors should understand what Patrik is building now while still seeing the depth of his 35+ years of musical experience.

---

## D-006 — Independent project identities

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

### Decision

vonporat.com, Realmforged, and Ashwrithe retain distinct voices and visual identities.

### Rationale

The personal hub needs a broad, human, readable voice. Realmforged and Ashwrithe serve different musical, narrative, and aesthetic purposes.

### Implications

- Do not transfer Ashwrithe's ritualistic language into general personal-site copy.
- Do not make personal-site sections sound like a fantasy campaign.
- The personal site introduces each project and links to its dedicated external environment.

---

## D-007 — Public language and personal-site voice

**Status:** Active  
**Decision date:** Established 2025; reaffirmed 2026-08-25

### Decision

Public-facing website copy is written in **English**.

The voice is personal, specific, calm, confident, thoughtful, readable, and grounded in real work.

---

## D-008 — Homepage information hierarchy

**Status:** Superseded for section order and card selection. See D-033 and the [current homepage structure](./SITE_ARCHITECTURE.md#homepage-architecture).

**Decision date:** Updated 2026-08-25

### Original decision (August 2026)

The August homepage followed this order.
**Why → Expressions → How → Proof → Now → Journal → Contact**

1. Hero with concise positioning
2. Short introduction (*The Impulse*)
3. Three Core Expressions (`Music & Worlds`, `Visual Practice`, `Systems & Digital Work`)
4. How I Work process (`01 OBSERVE`, `02 STRUCTURE`, `03 CREATE`, `04 REFINE`)
5. Selected Work proof cards (`Realmforged`, `Ashwrithe`, `Visual Practice`)
6. Current Focus snapshots (`Music`, `Visual Art`, `Digital & Systems`)
7. Latest Journal entry points
8. Restrained contact / link exit

### Rationale

Moves from rapid orientation to evidence, process, current activity, deeper writing, and a natural next step without repeating biography or displaying an oversized software-logo wall.

---

## D-009 — Obsidian Noir visual direction

**Status:** Active  
**Decision date:** 2026-05-11; consolidated 2026-08-14; reaffirmed 2026-08-25

### Decision

The visual direction is **Obsidian Noir**:
- Obsidian and graphite foundations
- Bone or warm off-white primary text
- Purple (`accent-purple`) primary accent
- Turquoise/cyan (`accent-cyan`) controlled secondary accent
- Material depth with selective smoked glass
- Restrained motion respecting `prefers-reduced-motion`

---

## D-010 — Copper and bronze direction is superseded

**Status:** Superseded  
**Decision date:** Superseded by Obsidian Noir in 2026

Earlier warm brown, copper, and bronze concepts are historical exploration, not the current system.

---

## D-011 — Blog-first CMS strategy

**Status:** Active  
**Decision date:** 2026-05-29; reaffirmed 2026-08-25

### Decision

Blog is the primary CMS-driven public section. Home, Music, Art, Projects, About, and Contact remain static by default.

---

## D-012 — Repository is authoritative for implementation

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

The repository and runtime services are authoritative for package versions, file paths, commands, schemas, and implementation details.

---

## D-013 — Mobile performance is a design constraint

**Status:** Active  
**Decision date:** 2026-06-12; reaffirmed 2026-08-25

Mobile performance is part of design quality and Definition of Done.

---

## D-014 — Security and secret storage

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

Secrets belong exclusively in approved environment-variable stores and password managers. They must never appear in Git, Markdown, logs, screenshots, or user-facing output.

---

## D-015 — GitHub and Vercel delivery flow

**Status:** Active  
**Decision date:** Established 2026; reaffirmed 2026-08-25

Source changes move through Git/GitHub into Vercel production deployments upon push to `main`.

---

## D-016 — Tool Stack remains contextual and discreet

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

Tools are mentioned only in context within capability modes. Avoid large software logo walls or rating systems.

---

## D-017 — AI use is transparent but not the whole story

**Status:** Active  
**Decision date:** Consolidated 2026-08-14; reaffirmed 2026-08-25

AI-assisted work is described honestly and proportionately alongside traditional craft, physical making, and human direction.

---

## D-018 — Projects approved for public navigation

**Status:** Active for public visibility. The original card list below is historical. The current [Projects page](https://www.vonporat.com/projects) features 3D House Model, StatLab, Home Control Panel and DMAIC Companion.

**Decision date:** 2026-08-25

### Decision

The `/projects` route is approved, locked, and active in public navigation.

### Original rationale (August 2026)

The curated proof card set (`Realmforged`, `Ashwrithe`, `Visual Practice`, `vonporat.com`, `Systems & Improvement`) was completed with verified evidence, roles, and destinations.

---

## D-019 — Editorial site hierarchy and homepage structure

**Status:** Active for the four-stage process. D-033 supersedes the earlier order.

**Decision date:** 2026-08-25

The August structure put proof after the process. The live order is `Why → Proof → Expressions → How → Now → Journal → Contact`. The homepage retains `Observe → Structure → Create → Refine`.

---

## D-020 — Curated Selected Work over filterable catalog

**Status:** Active  
**Decision date:** 2026-08-25

Projects presents curated proof cards linking creative work and systems thinking rather than a filterable inventory or placeholder case studies.

---

## D-021 — Page-by-page approval and verification workflow

**Status:** Active  
**Decision date:** 2026-08-25

Page redesigns are executed, verified across standard responsive viewports with screenshots, and approved individually before moving to the next page.

---

## D-022 — About page Background composition with authentic portrait

**Status:** Superseded by D-034. The portrait now sits in the About hero.

**Decision date:** 2026-08-25

The About page Background section uses a spacious 2-column desktop composition (narrative + authentic studio portrait) with a horizontal Core Facts band underneath (`Sweden`, `35+ years`, `Lean Six Sigma Green Belt`, `Realmforged & Ashwrithe`).

---

## D-023 — Contact page is email-led and form-free

**Status:** Active for email-led, form-free contact. The six-channel list below is historical. See D-034 and the [production check](./PLANS.md#production-check).

**Decision date:** 2026-08-25

The August Contact page provided one primary email action targeting the configured `mailto:` destination and six external channels (Spotify, YouTube, Instagram, Patreon, Bandcamp, LinkedIn). No contact form, newsletter signup, or booking widget is used.

---

## D-024 — Blog index status remains under review

**Status:** Active  
**Decision date:** 2026-08-25

The redesigned Blog index (featuring `JOURNAL`, dynamic `LATEST NOTE`, category navigation, and text-led card fallbacks) is implemented but remains under review until explicitly approved.

---

## D-025 — Natural, content-aware responsive typography

**Status:** Active  
**Decision date:** 2026-08-25

Responsive typography must use natural, content-aware wrapping (`text-pretty`, appropriate readable measures) rather than brittle `white-space: nowrap` or excessively narrow measures that cause orphan words.

---

## D-026 — Global consistency audit and footer tagline review

**Status:** Under review for cross-page consistency. D-033 resolved the footer wording.

**Decision date:** 2026-08-25

The original review flagged `GUITARIST · ARTIST · OPTIMIZER`. On 2026-10-20 the footer changed to `Guitarist · Visual Artist · Systems-Minded Creator`. The same wording appeared across all 29 pages checked on 2026-12-12. Responsive navigation and typography checks remain open.

---

## D-027 — Interactive 3D Digital Sculpture Background Engine

**Status:** Active for the background engine. D-031 supersedes the original theme selection.

**Decision date:** 2026-10-17

### Decision

The homepage uses `DigitalSculpture` behind the hero. The initial selection included Digital Eclipse, Contour Flow and Alpine Landscape. Both Eclipse variants were later removed. The current default is Harmonic Nexus. The public homepage supplied Obsidian Shard on 2026-12-12.

### Rationale

Live mathematical forms support the connection between music and digital work. Idle loading, visibility pausing and frame-rate caps limit rendering cost. Performance on mobile hardware still needs measurement.

---

## D-028 — CMS-Driven Background Theme Selection via SiteSettings Global

**Status:** Active  
**Decision date:** 2026-10-17

### Decision

The Payload global `site-settings` (`SiteSettings`) stores `homepageBackground` in PostgreSQL. The admin dashboard provides thumbnail controls for changing the selection.

### Rationale

Allows Patrik to switch the website's background theme instantly from the administrative panel without code deployments or database migrations, while preserving ISR caching (60s revalidation) for public visitors.

---

## D-029 — Monogram Logo Aurora Hover State Alignment

**Status:** Superseded by D-036  
**Decision date:** 2026-10-17

### Decision

The navbar monogram logo uses the standard background glow on mouse hover matching the rest of the navigation pills, rather than colorizing the logo artwork itself.

---

## D-030 — Additive Digital Eclipse II

**Status:** Implemented locally; database option enabled

**Decision date:** 2026-10-17

### Decision

`digital-eclipse-v2` (Digital Eclipse II) is a separate background option. The original eclipse, both landscape themes, their aliases, and the saved homepage selection remain unchanged. Preview with `/?theme=eclipse-v2`. The additive PostgreSQL enum migration was applied to the configured database with explicit user approval and recorded as migration batch 20. Other databases require this migration before the new value can be saved in Site Settings.

The new front-facing corona uses a seeded Canvas renderer in `src/components/digital-sculpture/eclipse-v2/`. Fine curved filaments, dust, a thin non-additive rim, and local cyan/pink scattering are cached independently of the animated overlay. This avoids accumulated white stroke roots and adds no dependency. Visual controls live in `DIGITAL_ECLIPSE_V2_SETTINGS`: density, rim opacity, cyan/pink glow, motion speed, parallax and pointer reach.

Motion is capped at 30 fps on desktop and 24 fps on narrow screens, with pixel-ratio limits. Rendering pauses in hidden tabs and below the hero. Reduced-motion changes are observed live and render a static frame. Passive pointer observation preserves native scrolling, text selection and navigation. Listeners, animation frames and canvas backing stores are released on unmount or drawing failure.

### Verification

Compared and refined the actual localhost render against the supplied 1536×1024 reference; inspected desktop, tablet and mobile layouts. Tested mobile scrolling, About and Projects navigation, route cleanup and pointer input. Full lint and production build passed, plus nine Node lifecycle tests (`node --test tests/eclipse-v2-lifecycle.test.mjs`). The restricted build stalled at compilation; the unrestricted build completed successfully.

The result retains a softer, less dense outer sparkle field than the supplied reference. Existing typography, logo, content, buttons and page structure are preserved. After applying the user-approved migration, an actual database update to `digital-eclipse-v2` succeeded in a rolled-back verification transaction, and the saved selection was confirmed unchanged. No commit, push or deployment was performed.

*Superseded by D-031: both eclipse themes have been removed.*

---

## D-031 — Chladni Plate and Ink in Water added; Digital Eclipse themes removed

**Status:** Implemented; database options enabled

**Decision date:** 2026-10-19

### Decision

Two new homepage background themes, each a separate module so existing themes are untouched:

- `chladni-plate` (`/?theme=chladni`): sand on a vibrating plate. Eight square-plate modes (calm to intricate) change every 9 s; grains are thrown by vibration amplitude and drift to nodal lines, so a figure forms out of noise — the Observe → Structure → Create → Refine idea made visible through sound. Pointer stirs the sand, a background click plays the next tone, reduced motion draws one finished figure.
- `ink-in-water` (`/?theme=ink`): GPU stable-fluids simulation (half-float targets) with ink drops released every few seconds on the right. Pointer drags the water, a background click releases a drop, reduced motion draws one still frame. Without half-float render targets the theme reports failure and the background hides.

Both pause in hidden tabs and below the hero, and cap at 60 fps (30 fps on narrow/touch screens).

`contour-flow` was rebuilt as a shader-based renderer (`contour/scene.js`) to match the approved river-valley reference: per-pixel contour lines on GPU-evaluated terrain, teal lines brightening to cyan along the river and on lit slopes, sparse rose contours, slow downhill drift and a travelling pulse. Its theme id is unchanged, so no migration was needed. `alpine-landscape` keeps the original geometry renderer.

`digital-eclipse` and `digital-eclipse-v2` were removed from code, CMS options and the dashboard card. Harmonic Nexus remains the default. The PostgreSQL enum still contains the two old values (enum values cannot be dropped without recreating the type); they are unused. The additive enum migrations for the new themes were applied with explicit user approval.

Related fix (2026-10-19): the Harmonic Nexus strings showed a flickering horizontal seam left of the core because an `atan()` angle was interpolated across the ±π wrap. The vertex shader now passes the direction vector and the angle is computed per fragment.

---

## D-032 — Home Control Panel project and case study

**Status:** Implemented and live

**Decision date:** 2026-10-19

`Home Control Panel` (In Development) joins Broader Practice on `/projects`, with a case study at `/projects/home-control-panel` built from Patrik's own material. Screenshots use the panel's demo mode (no real names, calendar entries, cameras or addresses) and are served as resized WebP. The source zip is not kept in the repository.

---

## D-033 — Homepage Selected Work carousel and homepage polish

**Status:** Implemented and live

**Decision date:** 2026-10-20

On desktop, Selected Work is a horizontal snap-scrolling carousel with arrow buttons; the card nearest the centre scales up and shows its image in colour. Below 1024px the cards stack as before. Cards: Realmforged and Ashwrithe (linking to their official sites), The Butcher Bust and Conan the Barbarian (linking to Physical Craft on `/art`), DMAIC Companion and Home Control Panel. The carousel opens on The Butcher Bust.

In the same pass: footer tagline aligned with the canonical positioning, Currently items made clickable, journal titles allowed three lines, process copy made less technical, and Instagram and Threads added to the closing section. Removing "Explore by discipline" and adding an art image strip were considered and left for a later decision.

---

## D-034 — About and Contact redesigns

**Status:** Implemented and live

**Decision date:** 2026-10-20

About moved from repeated centred sections to an editorial rhythm: split hero with the portrait, Core Facts band, sticky background heading, a large pull quote, a "Same hands, different materials" triptych, a How I Work matrix with concrete examples, linked capability cards and a merged closing. Existing copy and facts were kept; duplicate headings were removed.

Contact became a short personal note with an email action, a visible address, a Copy button, social links and Patrik's signature. The October version used LinkedIn, Threads and Instagram. On 2026-12-12 Contact linked to LinkedIn, X and Instagram. The account label still needs review. The page remains form-free. A domain email address and a stated reply time were proposed but not adopted.

---

## D-035 — Copy without dashes; no AI-generated imagery

**Status:** Implemented

**Decision date:** 2026-10-22

Public copy, alt text and metadata no longer use em dashes or spaced en dashes as punctuation; Patrik reads them as a sign of AI-written text. All repository copy was rewritten (2026-10-20). Dashes in CMS blog posts are cleaned up by Patrik in Payload. Gallery titles are exempt: Patrik approved dashes there.

The planned "Generative Visuals" section of `/art` was dropped: AI-generated imagery is not shown on the site, so the visual practice reads as hand-made work.

The 2026-10-22 audit also added `/gallery` to the sitemap, aligned the site description and JSON-LD with the canonical positioning (adding Threads), brought meta descriptions to 134–157 characters, renamed blog post titles to `<Title> | Journal | Patrik von Porat`, and documented the `Projects` blog category.
---

## D-036 — Aurora favicon, gradient monogram and glow-free navigation

**Status:** Implemented. The public homepage referenced the favicon and manifest on 2026-12-12. Interactive states were outside that check.

**Decision date:** 2026-10-25

The favicon set replaces the Vercel default: the PvP mark in the aurora gradient (purple to cyan) on an obsidian rounded tile, generated by `scripts/generate-icons.mjs` (`favicon.ico` 16/32/48, `icon.png`, `apple-icon.png`, manifest icons including maskable). The 16 and 32 px sizes use a slightly thicker, brighter mark. A web app manifest and `theme-color` were added.

The navbar monogram now uses the same gradient. The aurora glow behind the monogram and behind nav items was removed as it did not suit the site; the current or hovered nav item is marked by a thin gradient underline instead, and the mobile menu shows the current page in gradient text.

---

## D-037 — Ferrofluid Pickup background theme added

**Status:** Theme identifier present in production resources on 2026-12-12. Prototype interaction and performance checks remain open.

**Decision date:** 2026-11-16

A sixth homepage background theme, `ferrofluid-pickup` (`/?theme=ferrofluid`), was added as a selectable option in Site Settings and on the dashboard card. Harmonic Nexus remains the default and signature theme.

The theme shows a pool of gloss-black magnetic fluid over the six pole pieces of a guitar pickup. Each pole raises its own crown of spikes (a hexagonal lattice centred on the magnet), the poles breathe at slightly different rates, a slow strum travels across the row, and the pointer acts as a seventh magnet. The fluid is black; everything visible is the reflection of violet, cyan and bone softboxes. Reduced motion draws one still frame.

The additive enum migration `20261116_120000_add_ferrofluid_pickup` was applied with explicit user approval.

Mobile layout, performance on weaker GPUs and the pointer magnet still need verification before public activation.

---

## D-038 — Obsidian Shard background theme added

**Status:** The public homepage supplied `obsidian-shard` on 2026-12-12. Mobile layout and GPU performance checks remain open.

**Decision date:** 2026-11-17

A seventh homepage background theme, `obsidian-shard` (`/?theme=obsidian`), was added as a selectable option in Site Settings and on the dashboard card. Harmonic Nexus remains the default and signature theme.

The theme shows one tall piece of black volcanic glass beside the hero text, turning very slowly. It is ray traced in the fragment shader, so the fracture edges stay sharp at any size. A bone key light draws the highlights, violet and cyan lamps behind the piece glint through its thin edges, and the pointer carries the key light. Reduced motion draws one still frame.

The additive enum migration `20261117_120000_add_obsidian_shard` was applied at the user's request to make the theme selectable.

Open points: the mobile layout and performance on weaker GPUs have not been verified, and the conchoidal ripples on the fracture faces are barely visible.

---

## D-039 The Unfinished and Obsidian Monolith

On 2026-12-13 two local homepage themes joined the existing seven. The Unfinished (`the-unfinished`) combines a CC0 marble scan with a moving wireframe boundary. Obsidian Monolith (`obsidian-monolith`) separates four pieces of volcanic glass on tap. Both use a shared Three.js stage in the hero grid so the subject stays clear of the text on small screens.

Use `/?theme=unfinished` and `/?theme=monolith` for temporary previews. The existing `?theme=obsidian` shortcut still selects Obsidian Shard. Harmonic Nexus remains the default. The additive migration `20261213_001000_add_sculpture_themes` enables saving these values in Payload. The migration ran on the connected database on 2026-12-13 without changing the saved selection.

---

## D-040 Retire four homepage themes

On 2026-12-13 the owner retired Topographic Peaks (Alpine Landscape), Ink in Water, Chladni Plate and Ferrofluid Pickup. The local site removes their renderers, preview aliases and CMS options. The owner chose Harmonic Nexus to replace Ferrofluid Pickup. Migration `20261213_003000_retire_homepage_themes` updated the connected database without changing the separate Liquid Glass setting. Old enum labels remain compatible with earlier deployments.

---

## D-041 Studio navigation and dashboard

On 2026-12-13 the local Payload dashboard was reorganized around recent editorial and gallery work. Appearance and analytics have their own views. Payload still controls collection visibility, access checks and the navigation drawer. The three overview shortcuts use Liquid Glass with a CSS fallback. This does not depend on the public Liquid Glass setting. No database changes are required.

---

## D-042 The Butcher

On 2026-12-13 the owner supplied the print model for a new homepage sculpture. The site serves a reduced mesh and uses the existing front photograph of the painted bust. Keep the original STL outside the repository. Preview locally with `/?theme=butcher`. The owner approved `20261213_005000_add_the_butcher` alone. It ran on the connected database and left The Unfinished selected.
