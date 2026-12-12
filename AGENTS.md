# vonporat.com — Agent Instructions

## Purpose

This repository powers **vonporat.com**, Patrik von Porat's personal creative hub.

The site brings together:

- Music and guitar work (35+ years)
- Active projects: Realmforged and Ashwrithe
- Graphite drawing and visual art
- Tattoo practice
- Miniatures and 3D printing
- Websites and digital experiments
- Lean Six Sigma, Power BI, process improvement, and systems thinking
- Long-form writing and behind-the-scenes documentation

The site presents these areas as parts of one coherent identity, not as a disconnected list of hobbies or software skills.

Canonical positioning:

> **Patrik von Porat — guitarist, visual artist and systems-minded creator.**

Supporting principle:

> **One identity. Many expressions.**

The conceptual bridge between creative and analytical work is:

> **Observe → Structure → Create → Refine**

## Instruction priority

When instructions conflict, use this order:

1. The user's current explicit request
2. This `AGENTS.md`
3. Approved project documentation in `docs/ai/`
4. Existing implementation and established patterns
5. Older notes, drafts, mock data, or placeholders

Do not treat outdated copy, template content, or an isolated existing component as stronger authority than the approved project direction.

## Before making changes

1. Classify the task into **SMALL** (default), **MEDIUM**, or **LARGE**.
2. A single initial `git status --short` is allowed when needed to identify and protect existing user changes. Avoid repeated status, diff, and log loops unless new information requires them.
3. For reference documentation, read only the directly relevant reference document in `docs/ai/` when necessary:
   - Visual changes may consult [`docs/ai/DESIGN_SYSTEM.md`](./docs/ai/DESIGN_SYSTEM.md)
   - Content changes may consult [`docs/ai/CONTENT_GUIDE.md`](./docs/ai/CONTENT_GUIDE.md)
   - Architectural documents (`SITE_ARCHITECTURE.md`, `TECHNICAL_SYSTEM.md`, `QUALITY_STANDARDS.md`, `PLANS.md`) should normally be reserved for larger structural tasks.
4. Inspect and edit only the directly affected files for SMALL tasks. Do not inspect unrelated routes, parent layouts, or broad directory trees.
5. Preserve unrelated user changes and keep the implementation strictly focused on the request.
6. For broad redesigns, architecture changes, or multi-page work (LARGE), propose a short plan before implementation.

Do not rewrite an entire page or system when a focused change will solve the problem.

## Current approved website status

The following descriptions reflect the public site on 2026-12-12. Preserve existing approvals. A deployment alone does not establish approval for a later change. See [PLANS.md](./docs/ai/PLANS.md) for open issues and the scope of the production check.

| Area | Current status | Definition |
| --- | --- | --- |
| Home | Approved and locked | Structure, copy, and composition locked. Preserve during unrelated work. |
| Projects | Approved and locked | Publicly visible in navigation; curated Selected Work composition locked. |
| Music | Approved and locked | Realmforged/Ashwrithe priority and discography locked. |
| Art | Approved and locked | Curated visual-practice sections and lightbox locked. |
| Gallery | Approved and locked | CMS-driven photo gallery (albums and categories) with a static fallback. |
| About | Approved and locked | Editorial layout, studio portrait, core facts and process matrix locked. |
| Contact | Approved and locked | Email-led, form-free personal note. The X handle needs review. |
| Blog index | Under review | Redesigned journal layout implemented; pending final user review. |
| Individual blog articles | Outside scope | Individual post route templates outside recent index redesign. |
| Global consistency audit | In progress | Navigation order and footer text match across the 29 pages checked. Responsive behavior and typography still need review. |
| Final QA & performance audit | Pending | Full site-wide accessibility, SEO, and performance audit pending. |

“Locked” means future unrelated work must preserve the approved structure, copy, and composition. It does not prohibit explicitly requested changes.

## Public information architecture

Current implemented navigation order (in `src/components/Navbar.js`):

1. **Home** (`/`)
2. **Projects** (`/projects`)
3. **Music** (`/music`)
4. **Art** (`/art`)
5. **Gallery** (`/gallery`)
6. **Blog** (`/blog`)
7. **About** (`/about`)
8. **Contact** (`/contact`)

Projects is approved and active in public navigation. Do not hide or remove it.

## Page responsibilities

### Home (`/`)

The homepage orientates visitors quickly and puts proof early, through the conceptual journey:
**Why → Proof → Expressions → How → Now → Journal → Contact**.

Section order:
1. Hero over the selectable WebGL background: eyebrow `PATRIK VON PORAT · CREATIVE HUB`, heading `Creative instinct, given structure.`, short introduction, identity line `Guitarist · Visual Artist · Systems-Minded Creator`, CTAs `Explore Selected Work` (`#selected-work`) and `About the Process` (`/about`)
2. Selected Work proof cards, a desktop carousel with the centre card in focus (`Realmforged`, `Ashwrithe`, `The Butcher Bust`, `Conan the Barbarian`, `DMAIC Companion`, `Home Control Panel`); stacked on mobile
3. Explore by discipline: three Core Expressions (`Music & Worlds`, `Visual Practice`, `Systems & Digital Work`)
4. How I Work: `Observe → Structure → Create → Refine` with one concrete example per step
5. Currently: three linked current-focus items
6. Latest Journal entry points (CMS-driven with fallback)
7. Closing exit: `Read the Journal`, `Get in Touch`, Instagram and Threads

Avoid repeating biography across multiple sections. Avoid restoring large tool-stack or software-logo walls.

### Projects (`/projects`)

The Projects page features tools, interfaces and 3D models. The homepage has a separate six-card selection. Keep the two selections independent.

- **Featured Work** shows `3D House Model`, `StatLab`, `Home Control Panel` and `DMAIC Companion` in that order.
- **3D House Model** opens `/gallery?category=3d-house`. The three case studies use `/projects/statlab`, `/projects/home-control-panel` and `/projects/dmaic-companion`.
- **Broader Practice** covers `DMAIC Companion` (live by invitation), `Home Control Panel` (in daily use and under development) and `vonporat.com` (live).

Each card must explain the project's purpose, Patrik's role, the evidence or current state and where visitors can learn more. Do not use invented results, fake metrics, or generic placeholder case studies.

### Music (`/music`)

- Prioritize active projects: **Realmforged** (Active) and **Ashwrithe** (In Development).
- **Bands & Contributions** covers Freternia and Cromonic. The historical dates are 1998–2023 and 2014–2017 respectively. The live cards describe roles without listing dates.
- The introduction describes more than three decades of music. About and the Music metadata give the more precise 35+ years.
- Use real listening destinations and official project sites. The live Music page links to Spotify and the project or band sites.
- Keep Realmforged and Ashwrithe visual and verbal identities distinct.

### Art (`/art`)

The page presents the work in this order.

1. **Physical Craft** leads with Leatherface Diorama, The Butcher Bust, Conan the Barbarian and Space Marine. Build logs link to Gallery albums.
2. **Traditional Studies** shows Self-Portrait, Eye Study and Can Study.
3. **Tattoo Practice** shows Skull & Flow Study and Mario Shading Practice on synthetic skin.

AI-generated imagery is intentionally not shown on the site.

Prefer a curated selection over a complete archive. Each image must have descriptive alt text, title, medium, and concise caption.

### Gallery (`/gallery`)

The CMS supplies categories, albums and images. Preserve direct links such as `/gallery?category=3d-house` and `/gallery?category=3d-prints&album=leatherface`. Public visibility and search indexing are separate. See [PLANS.md](./docs/ai/PLANS.md) for the open indexing question.

### About (`/about`)

The About page connects music, visual craft, technology, and systems thinking into one coherent personal narrative.

- **Hero**: Editorial split — *“The work changes. The underlying impulse does not.”* and the introduction beside the studio portrait (portrait directly under the heading on mobile). No hero buttons.
- **Core Facts band** directly under the hero (`Based in Sweden`, `Playing guitar 35+ years`, `Process Lean Six Sigma Green Belt`, `Current projects Realmforged & Ashwrithe`); 2×2 on mobile.
- **Background**: sticky heading beside the narrative, followed by the pull quote *“Structure does not replace instinct. It gives instinct somewhere to go.”*
- **Same hands, different materials**: Realmforged, Eye Study and DMAIC Companion as a linked image triptych.
- **How I Work**: the four steps as a matrix with one concrete example each for Music, Visual and Systems.
- **Capabilities**: Grouped by mode (`Music & Audio`, `Visual Practice`, `Systems & Improvement`, `Web & Digital Systems`), equal-height cards linking onward.
- **Closing**: Current chapter combined with the final calls to action.
- Uses tools contextually rather than as a logo wall.

### Contact (`/contact`)

Deliberately minimal page laid out as a short personal note:
- **Hero**: `CONTACT` / `Start a conversation.`
- **Introductory copy**: Personal and direct.
- **Reasons to write**: Creative collaborations, Music & visual art, Systems & process work.
- **Direct line panel** includes the email action, copyable address, LinkedIn, X and Instagram. The X link uses `@patvonp` while the panel claims `@patrikvonporat` on every channel. Treat this as unresolved. Home still links to Threads.
- **Sign-off**: Patrik's signature.
- **No contact form**: Do not add forms, fields, Calendly, or booking widgets.

### Blog (`/blog` & `/blog/[slug]`)

Personal editorial journal:
- **Category filters** come from Payload. On 2026-12-12 the journal listed `Music`, `Visual Art`, `Making`, `Technology`, `Process`, `Personal`, `Projects`, `3D Modelling`, `Learning`. `All` resets the filter.
- **Listing**: Lead entry (`LATEST NOTE`), dynamic category archive headings, text-led card fallbacks for posts without images.
- **Publishing boundary**: Only published posts are public; draft content remains strictly protected.
- Status: Blog index is under review; individual article routes remain outside recent redesign.

## Visual direction

The visual identity is **Obsidian Noir**:

- Obsidian and graphite foundations
- Bone or warm off-white text
- Purple (`accent-purple`) as primary accent
- Turquoise/cyan (`accent-cyan`) as controlled secondary accent
- Subtle borders, smoked glass panels, and material depth
- Restrained motion respecting `prefers-reduced-motion`

### Call-to-action (CTA) buttons
- All rectangular CTA buttons must use the **Aurora Orbit** interaction.
- Standard component: `<CtaButton>` (`@/components/CtaButton`) with `variant="primary"` (default) or `variant="secondary"`.
- Canonical classes: `.btn-primary` and `.btn-secondary`. Automatic CSS rules in `src/app/globals.css` also cover raw button/link elements using standard Tailwind classes (`bg-white/10` and `bg-zinc-950/60` with `rounded-full`), preventing future additions from missing the styling.

### Avoid

- Generic corporate portfolio or SaaS styling
- Flat Linktree-like layouts
- Bright blue/white glassmorphism or excessive neon glow
- Continuous decorative animation loops
- Large colorful software-logo walls
- Generic stock photography or decorative AI imagery without meaning
- Forcing narrow text measures or using `white-space: nowrap` to hide wrapping issues

## Content and copy rules

Public-facing copy must be written in **English**.

Copy should be:
- Personal, calm, confident, specific, and proof-led
- Concise enough to scan
- Grounded in real work and verified facts
- Free of em and en dashes used as punctuation (rephrase with commas, colons, full stops or parentheses). CMS gallery titles are exempt

Preserve official names: **Patrik von Porat**, **vonporat.com**, **Realmforged**, **Ashwrithe**.

Realmforged and Ashwrithe have independent identities. Do not transfer Ashwrithe's ritualistic language or lore to the personal site.

## Technical baseline

- **Framework**: Next.js (App Router, Turbopack)
- **CMS**: Payload CMS (v3.85+, Lexical rich text, Postgres adapter)
- **Database**: Supabase / PostgreSQL
- **Storage**: Configured S3/Supabase storage adapter
- **Hosting**: Vercel (Analytics & Speed Insights enabled)
- **Source Control**: GitHub (`main` branch triggers production builds)

### CMS boundary

- **Blog** is the primary CMS-driven section.
- **Gallery** is CMS-driven (`gallery-images`, `gallery-albums`, `gallery-categories`) with static fallback data.
- **Site Settings** selects the homepage background through `homepageBackground`. Harmonic Nexus is the default. The public homepage supplied Obsidian Shard on 2026-12-12. Liquid Glass is separate local work with no confirmed production release.
- **Home, Music, Art, Projects, About, Contact** remain static by default.
- Do not create dual ownership of content between code and CMS without an explicit synchronization plan.
- Preserve draft/published behavior and do not expose draft content.

## Security and privacy

Never expose in source files, Markdown, logs, screenshots, or user-facing output:
- Database passwords or connection strings
- API keys, secrets, or service tokens
- S3/Supabase storage secrets
- Full environment-variable values

Secrets belong exclusively in approved environment-variable stores and password managers.

## Quality and QA workflow

Consolidate all mandatory workflow rules here. Reference documentation in `docs/ai/` defines quality criteria; operational verification scales according to task level:

### Task classification & verification tiers

#### 1. SMALL — Default for narrow requests
*(Copy, color, spacing, styling, single card removal/addition, or a narrowly scoped fix)*
- **Inspection & edit**: Inspect and edit **only** the directly affected file(s). Do not inspect unrelated routes or parent layouts.
- **Validation**: Run **only** the smallest relevant validation (e.g. targeted lint via `npx eslint path/to/file.js`, or no command if purely static text/markdown).
- **No full builds**: Do not run `npm run build` or repository-wide `npm run lint`.
- **No screenshots**: Do not launch browser sessions or take screenshots (zero screenshots for copy-only or invisible technical changes).
- **No walkthrough artifacts**: Do not create `walkthrough.md` or planning artifacts. Answer directly and concisely in chat.
- **No automatic git actions**: Do not commit or push unless explicitly requested.

#### 2. MEDIUM — Contained features & component behavior
*(Component behavior, interactive state, new isolated component, or contained feature)*
- **Inspection & edit**: Inspect the affected component and its direct dependencies.
- **Validation**: Run targeted lint (`npx eslint <files>`), type checking, or component tests. Run `npm run build` only if component exports, types, or routing boundaries are altered.
- **Visual verification**: Risk-based. One targeted viewport may be used for a contained visual change when it adds meaningful confidence.
- **Reporting**: Report results directly in chat without ceremonial artifacts unless requested.

#### 3. LARGE — Structural, architectural & cross-cutting changes
*(Architecture, routing, persistence, CMS schemas, security, cross-cutting features, or full redesigns)*
- **Planning**: Propose a brief implementation plan before implementation.
- **Validation**: Run the full relevant validation suite (`npm run build`, `npm run lint`).
- **Visual verification**: Multi-viewport screenshot suites (`1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`) are reserved for responsive, cross-page, or LARGE changes.
- **Handoff**: Provide structured verification evidence and document durable decisions.

### Core execution rules
- **Default to SMALL**: When the request is narrow, default to SMALL.
- **User authorization for git**: Never commit or push without explicit user instruction.
- **Pre-deployment validation**: If the user explicitly requests a commit and push to production, run the appropriate pre-deployment validation first (including `npm run build` and `npm run lint`). A production push must not bypass necessary build validation merely because the original task was classified as SMALL.
- **No repetition**: Never repeat validation steps that already completed cleanly.
- **Quality standards**: Detailed criteria in `docs/ai/QUALITY_STANDARDS.md` serve as reference criteria; operational verification scales strictly to the task tier above.

## Detailed project documentation

For detailed architecture, design tokens, content rules, and technical systems, consult:
- [`docs/ai/PROJECT_CONTEXT.md`](./docs/ai/PROJECT_CONTEXT.md) — Purpose, identity, audience, and pillars
- [`docs/ai/SITE_ARCHITECTURE.md`](./docs/ai/SITE_ARCHITECTURE.md) — Routes, ownership, and data flow
- [`docs/ai/DESIGN_SYSTEM.md`](./docs/ai/DESIGN_SYSTEM.md) — Tokens, typography, layout, and visual principles
- [`docs/ai/CONTENT_GUIDE.md`](./docs/ai/CONTENT_GUIDE.md) — Voice, page copy, CTAs, and terminology
- [`docs/ai/TECHNICAL_SYSTEM.md`](./docs/ai/TECHNICAL_SYSTEM.md) — Architecture, Payload CMS, database, and deployment
- [`docs/ai/QUALITY_STANDARDS.md`](./docs/ai/QUALITY_STANDARDS.md) — Acceptance criteria and Definition of Done
- [`docs/ai/DECISIONS.md`](./docs/ai/DECISIONS.md) — Durable decision log
- [`docs/ai/PLANS.md`](./docs/ai/PLANS.md) — Execution plans and status tracking
