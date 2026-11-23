"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import GlassCard from '@/components/GlassCard';
import LightboxGallery from '@/components/LightboxGallery';
import CtaButton from '@/components/CtaButton';

export default function ArtClient() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Featured Build: Leatherface (Finished Diorama)
  const leatherfaceShowcaseImages = [
    {
      src: "/images/art/leatherface/full_diorama_chainsaw_pose.webp",
      title: "Leatherface: Full Diorama Assembly",
      category: "Miniatures & 3D Prints",
      medium: "Resin print · Acrylic painting & weathering",
      caption: "Completed resin figure on a custom wooden plank and rock base with meat hook post, lantern, layered acrylic washes, and blood-splatter weathering.",
      alt: "Completed hand-painted resin diorama of Leatherface raising a chainsaw on a weathered wooden plank and rock base."
    },
    {
      src: "/images/art/leatherface/upper_body_mask_and_chainsaw_closeup.webp",
      title: "Leatherface: Mask & Chainsaw Close-Up",
      category: "Miniatures & 3D Prints",
      medium: "Resin print · Facial & weapon detailing",
      caption: "Close-up of the stitched mask, eyes, teeth, forehead wound, shirt fabric texture, and weathered chainsaw housing.",
      alt: "Close-up view of the hand-painted Leatherface resin figure highlighting facial expression, mask stitching, and raised chainsaw."
    },
    {
      src: "/images/art/leatherface/apron_trousers_and_lantern_base.webp",
      title: "Leatherface: Apron, Trousers & Lantern Detail",
      category: "Miniatures & 3D Prints",
      medium: "Resin print · Surface texture & weathering",
      caption: "Lower-body detailing showing blood-stained apron textures, ribbed trousers, worn boots, lantern, and scattered autumn leaves.",
      alt: "Detail view of Leatherface apron, trousers, boots, and lantern on the painted wooden diorama steps."
    },
    {
      src: "/images/art/leatherface/wooden_fence_and_corrugated_metal_base.webp",
      title: "Leatherface: Wooden Fence & Corrugated Metal Base",
      category: "Miniatures & 3D Prints",
      medium: "Resin print · Environmental base work",
      caption: "Rear and side diorama base detail featuring wood grain drybrushing, rusted corrugated metal, and rocky ground.",
      alt: "Close-up of the painted diorama base showing wooden fence posts, rusted corrugated metal, and stone textures."
    }
  ];

  // Finished Model Cards (Bottom Grid)
  const finishedModelCards = [
    {
      id: "butcher",
      title: "The Butcher Bust",
      badge: "Resin Bust",
      medium: "Resin print · Acrylic washes & weathering",
      description: "Layered skin-tone blending, metallic copper harness detailing, and controlled dark washes across muscle and bone contours.",
      primaryImage: {
        src: "/images/art/butcher/The_Butcher-1.webp",
        title: "The Butcher Bust",
        category: "Miniatures & 3D Prints",
        medium: "Resin print · Acrylic painting & weathering",
        caption: "Resin print with layered acrylic washes, custom skin-tone blending, and weathering.",
        alt: "Painted resin bust of The Butcher showing layered skin tones, copper harness, and acrylic weathering."
      },
      detailImages: [
        {
          src: "/images/art/butcher/The_Butcher-2.webp",
          title: "The Butcher Bust: Spine Detail",
          category: "Miniatures & 3D Prints",
          medium: "Resin print · Detail study",
          caption: "Detailing on spine segments, muscle textures, and copper harness.",
          alt: "Close-up detail of The Butcher bust spine and harness."
        },
        {
          src: "/images/art/butcher/The_Butcher-3.webp",
          title: "The Butcher Bust: Profile",
          category: "Miniatures & 3D Prints",
          medium: "Resin print · Profile study",
          caption: "Contrast highlight check on tusks, horns, and facial contours.",
          alt: "Side profile of The Butcher bust showing horns and skin contours."
        },
        {
          src: "/images/art/butcher/The_Butcher-4.webp",
          title: "The Butcher Bust: Front Angle",
          category: "Miniatures & 3D Prints",
          medium: "Resin print · Front study",
          caption: "Front three-quarter view highlighting facial expression, horns, and chest harness.",
          alt: "Front angle of The Butcher resin bust showing painted skin tones and horns."
        }
      ]
    },
    {
      id: "conan",
      title: "Conan the Barbarian",
      badge: "Resin Figure",
      medium: "Resin print · Acrylics & terrain base",
      description: "Warm flesh-tone transitions, metallic steel drybrushing, leather strap detailing, and a hand-finished stone base.",
      primaryImage: {
        src: "/images/art/conan/Conan.webp",
        title: "Conan the Barbarian",
        category: "Miniatures & 3D Prints",
        medium: "Resin print · Acrylic painting",
        caption: "Resin print with flesh-tone transitions, metallic drybrushing, and hand-finished stone terrain base.",
        alt: "Painted resin miniature of Conan the Barbarian with drybrushed metallic steel and stone base."
      },
      detailImages: [
        {
          src: "/images/art/conan/Conan-2.webp",
          title: "Conan the Barbarian: Close-Up",
          category: "Miniatures & 3D Prints",
          medium: "Resin print · Close-up study",
          caption: "Macro view emphasizing skin shading, leather straps, and hair highlights.",
          alt: "Macro view of Conan miniature emphasizing facial expression and skin shading."
        }
      ]
    },
    {
      id: "spacemarine",
      title: "Space Marine",
      badge: "Miniature",
      medium: "Miniature · Airbrush & battle damage",
      description: "Power armor painting study focused on smooth airbrush value transitions, edge highlights, and battle-damage weathering.",
      primaryImage: {
        src: "/images/art/spacemarine/SpaceMarine.webp",
        title: "Space Marine",
        category: "Miniatures & 3D Prints",
        medium: "Miniature · Acrylic painting & battle weathering",
        caption: "Power armor acrylic painting practice with airbrush transitions and battle-damage weathering.",
        alt: "Space Marine miniature painted in deep blue power armor with battle-damage weathering."
      },
      detailImages: []
    }
  ];

  // 2. Traditional Studies Artwork
  const traditionalImages = [
    {
      src: "/images/art/drawings/self-portrait.webp",
      title: "Self-Portrait",
      category: "Graphite Study",
      medium: "Graphite on paper",
      caption: "Graphite on paper. Observational self-portrait study exploring facial structure, lighting, and value transitions.",
      alt: "Graphite self-portrait study by Patrik von Porat exploring facial structure and tonal transitions on paper."
    },
    {
      src: "/images/art/drawings/eye-study.webp",
      title: "Eye Study",
      category: "Graphite Study",
      medium: "Graphite on paper",
      caption: "Graphite on paper. High-contrast study exploring iris micro-textures, skin folds, and controlled value transitions.",
      alt: "High-contrast graphite eye study showing detailed iris micro-textures, skin folds, and subtle light reflections on paper."
    },
    {
      src: "/images/art/drawings/can-study.webp",
      title: "Can Study",
      category: "Graphite Study",
      medium: "Faber-Castell · Bristol 300",
      caption: "Faber-Castell pencils on Strathmore Bristol 300 Series. Observational study focused on metallic reflections, sharp creases, and value depth.",
      alt: "High-contrast graphite study of a crushed can showing metallic reflections and creases on Strathmore Bristol paper."
    }
  ];

  // 3. Tattoo Practice Artwork
  const tattooImages = [
    {
      src: "/images/art/tattoo/skull-flow-study.webp",
      title: "Skull & Flow Study",
      category: "Tattoo Practice",
      medium: "Synthetic practice skin · Black & grey ink",
      caption: "Synthetic skin study focused on skull structure, ornamental curves, pepper shading, and contrast control.",
      alt: "Black and grey reelskin tattoo practice of a skull with flowing ornamental curves and pepper shading."
    },
    {
      src: "/images/tattoos/mariotattoo.webp",
      title: "Mario Shading Practice",
      category: "Tattoo Practice",
      medium: "Synthetic practice skin · Black & grey ink",
      caption: "Practice on synthetic skin exploring consistent needle depth, solid fill packing, and linework control.",
      alt: "Synthetic skin tattoo practice of Mario with solid linework and fill shading."
    }
  ];

  const allMiniatureImages = [
    ...leatherfaceShowcaseImages,
    ...finishedModelCards.flatMap((card) => [card.primaryImage, ...card.detailImages]),
  ];

  const allImages = [
    ...allMiniatureImages,
    ...traditionalImages,
    ...tattooImages,
  ];

  const openLightboxWithImage = (imageSrc) => {
    const idx = allImages.findIndex((img) => img.src === imageSrc);
    if (idx !== -1) {
      setLightboxImages(allImages);
      setActiveImageIndex(idx);
      setIsLightboxOpen(true);
    }
  };

  return (
    <>
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1320px] mx-auto px-6 lg:px-8 py-8 md:py-14 flex flex-col gap-16 md:gap-24 relative z-10">
        
        {/* 1. Page Hero */}
        <section className="flex flex-col items-center text-center justify-center gap-4 max-w-4xl mx-auto relative pt-4 pb-2 md:pt-8 md:pb-4">
          <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[85%] h-[60%] bg-accent-purple/8 blur-[110px] rounded-full pointer-events-none -z-10" />

          <p className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-zinc-400 font-medium">
            ART
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white font-gothic text-balance">
            Learning through material and repetition.
          </h1>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-accent-purple to-transparent mt-0.5 mb-0.5" />

          <p className="text-base md:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed md:leading-8 text-balance text-pretty">
            My visual work moves between hand-painted resin figures, graphite studies and tattoo practice. Each medium asks for a different kind of control, but the underlying process remains observation, repetition and refinement.
          </p>

          <p className="text-xs sm:text-sm font-mono tracking-[0.22em] uppercase text-accent-purple font-medium mt-1">
            PHYSICAL CRAFT &middot; DRAWING &middot; TATTOO PRACTICE
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row gap-3.5 mt-4 w-full sm:w-auto">
            <CtaButton 
              href="#physical-craft" 
              className="px-8 py-3.5 text-xs md:text-sm"
            >
              Explore the Work
            </CtaButton>
            <CtaButton 
              href="/gallery?category=3d-prints" 
              variant="secondary"
              className="px-8 py-3.5 text-xs md:text-sm"
            >
              View Build Logs in Gallery
            </CtaButton>
          </div>
        </section>

        {/* 2. Physical Craft: Miniatures, Figures & Dioramas (TOP SECTION) */}
        <section id="physical-craft" className="flex flex-col gap-8 max-w-6xl mx-auto w-full scroll-mt-24">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-3xl mx-auto">
            <span className="text-xs font-mono tracking-[0.3em] text-accent-purple uppercase font-semibold">
              PHYSICAL CRAFT
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white font-gothic text-balance">
              Dimensional form, colour and surface wear.
            </h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-accent-purple to-transparent mt-1" />
            <p className="text-base md:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed md:leading-8 mt-1 text-balance text-pretty">
              Completed resin figures, busts and miniatures. Printing and assembly establish the form, while priming, airbrushing, acrylic washes and weathering bring the surfaces to life.
            </p>
          </div>

          {/* Top Bento Row: Featured Completed Build (7 cols) + Practice Overview Card (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 items-stretch">
            
            {/* Left (7 cols): Featured Completed Diorama Showcase (Leatherface) */}
            <div className="lg:col-span-7 flex">
              <GlassCard accent="purple" className="p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-5 w-full">
                
                {/* Card Top Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                      FEATURED COMPLETED BUILD
                    </span>
                  </div>
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-zinc-400">
                    RESIN DIORAMA &middot; HAND-PAINTED
                  </span>
                </div>

                {/* Main Showcase Image + Detail Stack */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
                  {/* Primary Portrait View (7 of 12) */}
                  <div
                    onClick={() => openLightboxWithImage(leatherfaceShowcaseImages[0].src)}
                    className="sm:col-span-7 aspect-[2/3] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950 relative shadow-[0_10px_35px_rgba(0,0,0,0.6)] group hover:border-accent-purple/50 transition-all duration-500 cursor-pointer"
                  >
                    <Image
                      src={leatherfaceShowcaseImages[0].src}
                      alt={leatherfaceShowcaseImages[0].alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 420px"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent opacity-80 pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-white font-medium">
                        Full Diorama View
                      </span>
                      <span className="bg-obsidian-950/85 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-mono text-zinc-200">
                        <span>Expand</span>
                        <svg className="w-3 h-3 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* 3 Detail Views Stack (5 of 12) */}
                  <div className="sm:col-span-5 grid grid-cols-3 sm:grid-cols-1 gap-3">
                    {leatherfaceShowcaseImages.slice(1).map((detail, idx) => (
                      <div
                        key={detail.src}
                        onClick={() => openLightboxWithImage(detail.src)}
                        className="relative aspect-[4/3] sm:aspect-auto sm:h-full min-h-[96px] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950 group hover:border-accent-purple/50 transition-all duration-300 cursor-pointer"
                      >
                        <Image
                          src={detail.src}
                          alt={detail.alt}
                          fill
                          sizes="(max-width: 640px) 33vw, 220px"
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-75 group-hover:opacity-40 transition-opacity" />
                        <span className="hidden sm:block absolute bottom-2 left-2.5 right-2.5 text-[10px] font-mono text-zinc-200 truncate">
                          {idx === 0 ? 'Mask & Chainsaw' : idx === 1 ? 'Apron & Lantern' : 'Fence & Metal Base'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Title, Notes & Build Log Link */}
                <div className="flex flex-col gap-3 pt-1">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight font-gothic">
                      Leatherface Diorama
                    </h3>
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Multi-part resin print &middot; Airbrush &amp; hand-painted
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed text-pretty">
                    Printed in sections, primed with zenithal value mapping, and finished with layered acrylic skin and fabric tones, blood-splatter weathering, wood grain drybrushing and rusted metal details.
                  </p>
                  <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openLightboxWithImage(leatherfaceShowcaseImages[0].src)}
                      className="text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Inspect 4 finished angles in lightbox
                    </button>
                    <Link
                      href="/gallery?category=3d-prints&album=leatherface"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent-purple hover:text-white font-semibold transition-colors"
                    >
                      <span>View Full Build Log in Gallery (16 photos)</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>

              </GlassCard>
            </div>

            {/* Right (5 cols): Physical Practice Context & Build Log Gateway */}
            <div className="lg:col-span-5 flex">
              <GlassCard accent="purple" className="p-6 md:p-8 flex flex-col justify-between gap-6 w-full">
                
                <div className="flex flex-col gap-5">
                  {/* Header & Status */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                      PHYSICAL PRACTICE
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-accent-purple" />
                      <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                        ACTIVE WORKBENCH
                      </span>
                    </div>
                  </div>

                  {/* Title & Narrative */}
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight font-gothic">
                      From Raw Resin to Painted Surface
                    </h3>
                    <p className="text-base leading-relaxed md:leading-7 text-zinc-300 font-light text-pretty">
                      Printing, preparing and painting physical figures combines technical process with slower material decisions around surface, colour, contrast and wear.
                    </p>
                    <p className="text-sm leading-relaxed text-zinc-400 font-light text-pretty">
                      This page highlights completed pieces. Step-by-step build logs, including ongoing projects on the workbench, live in the Photo Gallery.
                    </p>
                  </div>

                  {/* Process Steps Specification */}
                  <div className="bg-obsidian-950/70 rounded-xl p-4 border border-white/5 flex flex-col gap-2.5">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                      Workflow &amp; Materials
                    </span>
                    <ul className="text-xs sm:text-sm text-zinc-200 font-mono font-light space-y-1.5">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                        <span>Resin &amp; FDM 3D Printing &middot; Wash &amp; UV Cure</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                        <span>Gap Filling &middot; Airbrush Priming &middot; Zenithal Value Prep</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                        <span>Vallejo &amp; Citadel Acrylics &middot; Washes &middot; Drybrushing</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Direct Links to Build Albums in Gallery */}
                <div className="bg-obsidian-950/80 rounded-xl p-4 border border-white/[0.08] flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-accent-cyan font-semibold">
                      Workbench Build Logs in Gallery
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      64 process photos
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 text-xs font-mono">
                    <Link
                      href="/gallery?category=3d-prints&album=leatherface"
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-accent-purple/15 border border-white/[0.06] hover:border-accent-purple/40 text-zinc-200 hover:text-white transition-all"
                    >
                      <span>Leatherface (Completed Build Log)</span>
                      <span className="text-accent-purple">16 photos &rarr;</span>
                    </Link>
                    <Link
                      href="/gallery?category=3d-prints&album=eddie-the-trooper"
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-accent-purple/15 border border-white/[0.06] hover:border-accent-purple/40 text-zinc-200 hover:text-white transition-all"
                    >
                      <span>Eddie the Trooper (In Progress)</span>
                      <span className="text-zinc-400">31 photos &rarr;</span>
                    </Link>
                    <Link
                      href="/gallery?category=3d-prints&album=darth-vader-diorama"
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-accent-purple/15 border border-white/[0.06] hover:border-accent-purple/40 text-zinc-200 hover:text-white transition-all"
                    >
                      <span>Darth Vader Diorama (In Progress)</span>
                      <span className="text-zinc-400">17 photos &rarr;</span>
                    </Link>
                  </div>
                </div>

              </GlassCard>
            </div>

          </div>

          {/* Bottom Row: Completed Painted Models Grid (3 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
            {finishedModelCards.map((model) => (
              <GlassCard
                key={model.id}
                accent="purple"
                className="p-5 flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-4">
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded border border-accent-purple/30 bg-accent-purple/10 text-accent-purple font-semibold">
                      {model.badge}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {1 + model.detailImages.length} {model.detailImages.length === 0 ? 'view' : 'views'}
                    </span>
                  </div>

                  {/* Primary Full-Color Image */}
                  <div
                    onClick={() => openLightboxWithImage(model.primaryImage.src)}
                    className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950 relative shadow-md group hover:border-accent-purple/50 transition-all duration-500 cursor-pointer"
                  >
                    <Image
                      src={model.primaryImage.src}
                      alt={model.primaryImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent opacity-60 pointer-events-none" />
                    <div className="absolute bottom-2.5 right-2.5 bg-obsidian-950/85 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] font-mono text-zinc-200">
                      <span>Expand</span>
                      <svg className="w-3 h-3 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-2xl font-semibold text-white tracking-tight font-gothic">
                      {model.title}
                    </h3>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      {model.medium}
                    </span>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed text-pretty mt-1">
                      {model.description}
                    </p>
                  </div>
                </div>

                {/* Optional Detail Angles Strip */}
                {model.detailImages.length > 0 ? (
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">
                      Additional angles:
                    </span>
                    <div className="flex items-center gap-2">
                      {model.detailImages.map((detail) => (
                        <button
                          key={detail.src}
                          type="button"
                          onClick={() => openLightboxWithImage(detail.src)}
                          title={detail.title}
                          className="relative w-10 h-10 rounded-lg overflow-hidden border border-white/15 hover:border-accent-purple transition-all cursor-pointer group"
                        >
                          <Image
                            src={detail.src}
                            alt={detail.alt}
                            fill
                            sizes="40px"
                            className="object-cover object-center group-hover:scale-110 transition-transform"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-white/5 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => openLightboxWithImage(model.primaryImage.src)}
                      className="text-[11px] font-mono text-accent-purple hover:text-white transition-colors cursor-pointer"
                    >
                      Open in Lightbox &rarr;
                    </button>
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </section>

        {/* 3. Traditional Studies Section */}
        <section id="traditional-studies" className="flex flex-col gap-8 max-w-6xl mx-auto w-full scroll-mt-24 pt-4 border-t border-white/5">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-3xl mx-auto">
            <span className="text-xs font-mono tracking-[0.3em] text-accent-purple uppercase font-semibold">
              TRADITIONAL STUDIES
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white font-gothic text-balance">
              Learning to see more clearly.
            </h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-accent-purple to-transparent mt-1" />
            <p className="text-base md:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed md:leading-8 mt-1 text-balance text-pretty">
              Drawing is where I slow down and study form, value, texture and edges.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 items-start">
            
            {/* Traditional Studies Gallery (7 columns) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {traditionalImages.map((item) => (
                <div key={item.src} className="flex flex-col gap-2.5">
                  <div 
                    onClick={() => openLightboxWithImage(item.src)}
                    className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950/80 relative shadow-[0_8px_30px_rgba(0,0,0,0.5)] group hover:border-accent-purple/40 transition-all duration-500 cursor-pointer"
                  >
                    <Image 
                      src={item.src} 
                      alt={item.alt} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 30vw, 350px"
                      className="w-full h-full object-cover object-center transition-all duration-700 ease-out scale-100 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />

                    {/* Hover Expand Cue */}
                    <div className="absolute bottom-3 right-3 bg-obsidian-950/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] font-mono text-zinc-300">
                      <span>Expand</span>
                      <svg className="w-3 h-3 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1 text-xs gap-2">
                    <span className="font-gothic text-sm text-white font-medium truncate">{item.title}</span>
                    <span className="font-mono text-zinc-400 text-[11px] uppercase tracking-wider shrink-0" title={item.medium}>{item.medium}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Practice Editorial Card (5 columns) */}
            <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-24">
              <GlassCard accent="purple" className="p-6 md:p-8 flex flex-col gap-5">
                
                {/* Header & Status */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                    FEATURED PRACTICE
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-accent-purple" />
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                      ONGOING PRACTICE
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight font-gothic">
                    Graphite &amp; Charcoal
                  </h3>
                  <p className="text-base md:text-[17px] leading-relaxed md:leading-8 text-zinc-300 font-light text-pretty">
                    The work moves between detailed graphite pieces, smaller observational studies and early charcoal exploration. Each drawing is a way to better understand light, structure and controlled transitions.
                  </p>
                </div>

                {/* Materials Specification */}
                <div className="bg-obsidian-950/70 rounded-lg p-3.5 border border-white/5 mt-1">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-1 font-semibold">
                    Materials
                  </span>
                  <p className="text-sm text-zinc-200 font-mono font-light">
                    Faber-Castell Graphite &middot; Strathmore Bristol &middot; Charcoal &middot; Paper
                  </p>
                </div>

              </GlassCard>
            </div>

          </div>
        </section>

        {/* 4. Tattoo Practice Section */}
        <section id="tattoo-practice" className="flex flex-col gap-8 max-w-6xl mx-auto w-full scroll-mt-24 pt-4 border-t border-white/5">
          <div className="flex flex-col items-center text-center gap-2.5 max-w-3xl mx-auto">
            <span className="text-xs font-mono tracking-[0.3em] text-accent-purple uppercase font-semibold">
              TATTOO PRACTICE
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white font-gothic text-balance">
              Rebuilding control, one study at a time.
            </h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-accent-purple to-transparent mt-1" />
            <p className="text-base md:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed md:leading-8 mt-1 text-balance text-pretty">
              After first learning tattooing more than two decades ago, I have returned to the practice through synthetic-skin studies, rebuilding control in linework, black-and-grey shading and composition.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 items-start">
            
            {/* Practice Context Card (5 columns) */}
            <div className="lg:col-span-5 flex flex-col">
              <GlassCard accent="purple" className="p-6 md:p-8 flex flex-col gap-5">
                
                {/* Header & Status */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                    HAND CRAFT
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-accent-purple" />
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-accent-purple font-semibold">
                      ACTIVE PRACTICE
                    </span>
                  </div>
                </div>

                {/* Focus & Materials */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                      Focus
                    </span>
                    <p className="text-sm md:text-base text-zinc-200 font-light leading-relaxed">
                      Linework &middot; Pepper Shading &middot; Whip Shading &middot; Composition
                    </p>
                  </div>

                  <div className="bg-obsidian-950/70 rounded-lg p-3.5 border border-white/5">
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-1 font-semibold">
                      Materials
                    </span>
                    <p className="text-sm text-zinc-200 font-mono font-light">
                      Synthetic Practice Skin &middot; Black &amp; Grey Ink
                    </p>
                  </div>
                </div>

              </GlassCard>
            </div>

            {/* Tattoo Practice Studies Gallery (7 columns) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {tattooImages.map((item) => (
                <div key={item.src} className="flex flex-col gap-2.5">
                  <div 
                    onClick={() => openLightboxWithImage(item.src)}
                    className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950/80 relative shadow-[0_8px_30px_rgba(0,0,0,0.5)] group hover:border-accent-purple/40 transition-all duration-500 cursor-pointer"
                  >
                    <Image 
                      src={item.src} 
                      alt={item.alt} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 30vw, 350px"
                      className="w-full h-full object-cover object-center transition-all duration-700 ease-out scale-100 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />

                    {/* Hover Expand Cue */}
                    <div className="absolute bottom-3 right-3 bg-obsidian-950/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] font-mono text-zinc-300">
                      <span>Expand</span>
                      <svg className="w-3 h-3 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1 text-xs">
                    <span className="font-gothic text-sm text-white font-medium">{item.title}</span>
                    <span className="font-mono text-zinc-400 text-[11px] uppercase">{item.medium.split('·')[0]}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 5. Closing Section */}
        <section className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto py-6 border-t border-white/5">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-purple uppercase font-semibold">
            THE WORK CONTINUES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white font-gothic text-balance">
            Some pieces are finished. Others exist to teach me what to do next.
          </h2>
          <p className="text-base md:text-lg text-zinc-300 font-light leading-relaxed text-balance text-pretty">
            The practice develops through observation, repetition and the willingness to begin again in a different material.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 mt-2 w-full sm:w-auto">
            <CtaButton 
              href="/blog" 
              className="px-8 py-3.5 text-xs md:text-sm"
            >
              Read the Journal
            </CtaButton>
            <CtaButton 
              href="/projects" 
              variant="secondary"
              className="px-8 py-3.5 text-xs md:text-sm"
            >
              Explore Selected Work
            </CtaButton>
          </div>
        </section>

      </div>

      {/* Full Screen Lightbox Modal */}
      <LightboxGallery 
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={activeImageIndex}
        setCurrentIndex={setActiveImageIndex}
      />
    </>
  );
}
