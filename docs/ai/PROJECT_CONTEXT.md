# vonporat.com — Project Context

Public site reviewed on 2026-12-12.

## Purpose of this document

This document explains what vonporat.com is, who Patrik von Porat is in relation to the site, what the site needs to communicate, and how its different subject areas belong together.

It is descriptive context, not the primary agent rulebook.

- Use `AGENTS.md` for mandatory working rules and constraints.
- Use this file to understand the person, project, audience, content, and intended meaning behind implementation decisions.
- Use more specialized files in `docs/ai/` for detailed architecture, design, content, and quality guidance.

## Project summary

**vonporat.com** is Patrik von Porat's personal creative hub.

It is not intended to be a conventional résumé, a corporate portfolio, a Linktree replacement, or a complete archive of everything Patrik has ever made. It is a curated, evolving overview of selected work, active projects, creative practice, writing, and systems thinking.

The site brings together several areas that might initially appear separate:

- Music and guitar (35+ years)
- Visual art and traditional craft
- Tattoo practice
- Miniatures and 3D printing
- Websites and digital experiments
- Writing and documentation
- Lean Six Sigma and process improvement
- Power BI, analytics, and systems thinking

The central task of the site is to make these areas feel like expressions of one identity rather than an unrelated list of hobbies, tools, or professional skills.

## Canonical positioning

Primary positioning:

> **Patrik von Porat — guitarist, visual artist and systems-minded creator.**

Supporting thought:

> **One identity. Many expressions.**

The creative and analytical sides are connected through the working process:

> **Observe → Structure → Create → Refine**

This sequence describes how Patrik approaches music, visual work, digital systems, and improvement work:

- **Observe** — study the subject, environment, problem, reference, or desired feeling.
- **Structure** — identify relationships, constraints, patterns, and a workable direction.
- **Create** — turn the direction into music, imagery, writing, software, or a practical workflow.
- **Refine** — review, test, simplify, improve, and repeat.

## Patrik von Porat

Patrik is a Swedish guitarist, visual artist, creator, and process-improvement practitioner based in Borås, Sweden.

He has played guitar for more than 35 years and has a long background in metal music. His musical history includes Freternia (1998–2023), Cromonic (2014–2017), and other projects, while his current creative focus includes Realmforged (Active) and Ashwrithe (In Development).

His visual practice includes graphite drawing, tattoo practice, dark illustration, miniatures, and 3D-printed figures. Traditional craft matters because it creates a physical counterweight to digital work, which is why AI-generated imagery is not shown on the site.

Professionally, Patrik works with logistics, distribution, warehouse operations, structured problem-solving, and continuous improvement. He is Lean Six Sigma Green Belt certified and works with tools and methods such as DMAIC, process mapping, Power BI, Minitab, and workflow design.

Technology is not a separate fascination added to the side. It is part of how Patrik builds, documents, connects, and improves creative projects. The same person may work on a guitar arrangement, a graphite drawing, a tattoo exercise, a website structure, or a Power BI model — and approach all of them with depth, precision, curiosity, and iterative refinement.

## Identity model

The site does not force Patrik into one narrow title. It reveals a coherent system with four connected modes of work:

### Music & Sound
- Guitar playing, songwriting, and composition
- Song arrangement and orchestration
- Audio recording, production direction, and release design
- Long-term artist and band-project development (Realmforged, Ashwrithe)

### Visual Craft
- Graphite and charcoal drawing studies
- Tattoo linework and shading practice on synthetic skin
- Dark illustration and concept art
- Miniatures, 3D printing (resin/FDM), and acrylic painting

### Digital Systems
- Personal and project websites (vonporat.com, Realmforged, Ashwrithe)
- Content architecture and CMS structures
- AI-assisted creative workflows
- Connected publishing platforms and documentation

### Improvement & Insight
- Lean Six Sigma Green Belt and DMAIC methodology
- Process mapping and structured problem-solving
- Power BI modeling and visual analysis
- Operations and logistics optimization

These are four ways the same underlying mindset appears.

## Why the site exists

The site should:

1. Give visitors a clear, memorable first impression of Patrik.
2. Connect music, art, digital work, and systems thinking.
3. Present selected proof rather than broad claims.
4. Make active projects and current focus visible.
5. Provide useful paths to music, project websites, social platforms, and contact.
6. Give writing and behind-the-scenes work a permanent home.
7. Act as a structured base for Patrik's evolving creative identity.

## Intended audiences

- **Music listeners**: Quickly discover active projects (Realmforged, Ashwrithe), releases, and streaming links.
- **Musicians and collaborators**: Understand Patrik's musical background, roles, current projects, and direction.
- **Artists and creators**: Explore selected graphite studies, tattoo practice, miniatures, and the craft behind them.
- **Professional contacts**: Understand that Patrik works with systems, continuous improvement, Power BI, and structured problem-solving.
- **Curious visitors**: Receive a clean, understandable overview without needing to know Patrik beforehand.

## Public content pillars

### Music (`/music`)
- **Realmforged** — active power/symphonic metal project with released music and an album in development.
- **Ashwrithe** — developing dark extreme metal project with ritual atmosphere and controlled visual identity.
- **Selected Releases** — *Through Ash and Light*, *Echoes of Betrayal*, *Spiritbound*.
- **Bands & Contributions** presents Freternia and Cromonic. The site gives Patrik's roles in these bands. Their dates are background information.

### Art (`/art`)
- **Physical Craft** opens with Leatherface Diorama, The Butcher Bust, Conan the Barbarian and Space Marine. The page connects finished work with the steps behind it.
- **Traditional Studies** includes Self-Portrait, Eye Study and Can Study.
- **Tattoo Practice** covers synthetic-skin exercises in linework, shading and composition.

### Gallery (`/gallery`)
Payload CMS supplies photos and build logs. The 3D Prints collection follows Eddie the Trooper, Darth Vader Diorama and Leatherface. Summer 2026 and 3D House show photography and digital modelling.

### Projects (`/projects`)
The homepage introduces the full range of Patrik's work. Projects focuses on practical tools, interfaces and 3D modelling.

- **Featured Work** opens with the 3D House Model and its [gallery](https://www.vonporat.com/gallery?category=3d-house). StatLab uses five interactive labs to explore statistics. Home Control Panel brings home devices together. DMAIC Companion guides improvement work.
- **Broader Practice** adds context on DMAIC Companion, Home Control Panel and vonporat.com.
- Three case studies are live at `/projects/statlab`, `/projects/home-control-panel` and `/projects/dmaic-companion`.

### Blog (`/blog`)
The journal covers reflections, work in progress and practical lessons. The filters come from Payload. On 2026-12-12 they included `Music`, `Visual Art`, `Making`, `Technology`, `Process`, `Personal`, `Projects`, `3D Modelling`, `Learning`.

### About (`/about`)
Complete personal narrative connecting music, visual practice, digital systems, and process improvement:
- Editorial hero beside the studio portrait, Core Facts band, background narrative and pull quote.
- Same hands, different materials: Realmforged, Eye Study, DMAIC Companion.
- How I Work: `From ambiguity to intention.` as a matrix of the four steps across Music, Visual and Systems.
- Contextual capability areas linking onward.

### Contact (`/contact`)
Deliberately minimal link-exit page:
- Laid out as a short personal note: reasons to write, a direct-line panel and a signature.
- Direct primary email action targeting the configured `mailto:` destination, plus the visible, copyable address.
- The direct-line panel links to LinkedIn, X and Instagram. Instagram and Threads appear on Home. The shared handle on Contact needs review.
- Form-free layout without clutter or sales funnels.

## Selected Work philosophy

The site shows enough proof to feel credible without publishing an exhaustive archive.

Selected work is chosen because it:
- Represents current direction
- Demonstrates real craft or progress
- Adds useful contrast between disciplines
- Shows how Patrik thinks and works
- Provides a direct destination for further exploration

## Current website status & hierarchy

Current implemented navigation order:

> **Home · Projects · Music · Art · Gallery · Blog · About · Contact**

The site follows the conceptual journey:
**Why → Proof → Expressions → How → Now → Journal → Contact**

| Page | Status | Description |
| --- | --- | --- |
| Home | Approved & locked | Orientates visitors and guides to strongest work. |
| Projects | Approved & locked | Curated Selected Work cards; visible in public navigation. |
| Music | Approved & locked | Active projects, verified releases, and legacy bands. |
| Art | Approved & locked | Curated visual/physical craft sections and lightbox. |
| Gallery | Approved & locked | CMS-driven photo albums and build progress. |
| About | Approved & locked | Narrative, studio portrait, and verified core facts. |
| Contact | Approved & locked | Email, social links and a signature, with no form. |
| Blog index | Under review | Redesigned journal layout implemented; pending final review. |
| Blog articles | Outside review | Individual post route templates. |

## Tone and atmosphere in context

The personal site feels:
- Dark but highly readable (Obsidian Noir)
- Premium but not corporate
- Artistic but not obscure
- Personal but not diary-like
- Structured but not sterile
- Modern but not trend-dependent

Realmforged and Ashwrithe each retain their own independent visual and verbal identities when framed on the site.

## Technology in the project story

Next.js, Payload CMS, Supabase/PostgreSQL, Vercel, and GitHub support the experience by providing robust content management and fast performance without dominating the visual story.
