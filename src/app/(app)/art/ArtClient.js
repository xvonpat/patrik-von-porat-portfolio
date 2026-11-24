"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LightboxGallery from '@/components/LightboxGallery';
import CtaButton from '@/components/CtaButton';
import { leatherface, figures, drawings, tattoos } from './content';

const CONTAINER = 'mx-auto w-full max-w-7xl px-6 lg:px-8';
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan';

// Cropped details that lead to the full works further down the page.
const heroPanels = [
  { href: '#physical-craft', label: 'Physical Craft', src: '/images/art/butcher/The_Butcher-3.webp', position: '38% 50%', sizes: '(max-width: 1023px) 70vw, 420px' },
  { href: '#traditional-studies', label: 'Drawing', src: '/images/art/drawings/eye-study.webp', position: '59% 50%', sizes: '(max-width: 1023px) 130vw, 860px' },
  { href: '#tattoo-practice', label: 'Tattoo Practice', src: '/images/art/tattoo/skull-flow-study.webp', position: '40% 50%', sizes: '(max-width: 1023px) 70vw, 440px' },
];

const processSteps = [
  { title: 'Print & prepare', text: 'Resin and FDM printing, wash and UV cure, gap filling.' },
  { title: 'Prime & map light', text: 'Airbrush priming and zenithal value prep.' },
  { title: 'Paint & weather', text: 'Vallejo and Citadel acrylics, washes and drybrushing.' },
];

const buildLogs = [
  { title: 'Leatherface', status: 'Completed', album: 'leatherface' },
  { title: 'Eddie the Trooper', status: 'In progress', album: 'eddie-the-trooper' },
  { title: 'Darth Vader Diorama', status: 'In progress', album: 'darth-vader-diorama' },
];

// The portrait-format Butcher view keeps all three figures on the same standing frame.
const works = figures.map((figure) => {
  const views = [figure.primaryImage, ...figure.detailImages];
  const leadIndex = figure.id === 'butcher' ? views.findIndex((view) => view.src.endsWith('The_Butcher-4.webp')) : 0;
  return { ...figure, views, leadIndex };
});

const drawingLayout = {
  'Self-Portrait': { ratio: 2000 / 3000, className: 'order-2 basis-0 md:order-1' },
  'Eye Study': { ratio: 1935 / 1313, className: 'order-1 basis-full md:order-2 md:basis-0' },
  'Can Study': { ratio: 1305 / 1740, className: 'order-3 basis-0' },
};

function SectionTitle({ index, eyebrow, title }) {
  return (
    <>
      <p className="flex items-center gap-4 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent-purple">
        <span aria-hidden="true">{index}</span>
        <span className="h-px w-10 bg-accent-purple/60" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="font-gothic text-3xl font-semibold leading-[1.12] tracking-tight text-white text-balance md:text-4xl xl:text-[2.75rem]">
        {title}
      </h2>
    </>
  );
}

function SectionHeader({ intro, ...title }) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div className="flex flex-col gap-4 lg:col-span-7">
        <SectionTitle {...title} />
      </div>
      <p className="text-base font-light leading-relaxed text-zinc-300 text-pretty lg:col-span-5">{intro}</p>
    </div>
  );
}

function ArtButton({ image, onClick, className = '', style, sizes, position = '50% 50%' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      aria-label={`View ${image.title} in lightbox`}
      className={`group relative block cursor-zoom-in overflow-hidden bg-obsidian-900 ${FOCUS} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: position }}
        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]"
      />
      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 transition-colors group-hover:ring-accent-purple/60" aria-hidden="true" />
    </button>
  );
}

function Caption({ title, medium }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="font-gothic text-sm font-medium text-white md:text-base">{title}</h3>
      <p className="font-mono text-xs leading-relaxed text-zinc-400">{medium}</p>
    </div>
  );
}

export default function ArtClient() {
  const [set, setSet] = useState([]);
  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Each work or medium opens as its own set rather than the whole page.
  const open = (images, index) => () => {
    setSet(images);
    setCurrent(index);
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    document.querySelector('[aria-label="Close Lightbox"]')?.focus();
    return () => opener?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <>
      <div className="relative z-10 flex flex-col gap-20 pb-16 md:gap-32 md:pb-24">

        {/* Hero: three details, one per practice, doubling as section navigation */}
        <section className={`${CONTAINER} grid gap-8 pt-8 md:pt-12 lg:grid-cols-12 lg:items-center lg:gap-12`}>
          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Art</p>
            <h1 className="font-gothic text-[2rem] font-semibold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl xl:text-[3.5rem]">
              Learning through material and repetition.
            </h1>
            <p className="max-w-xl text-base font-light leading-relaxed text-zinc-300 text-pretty md:text-lg">
              My visual work moves between hand-painted resin figures, graphite studies and tattoo practice. Each medium asks for a different kind of control.
            </p>
          </div>
          <nav aria-label="Art sections" className="grid h-[42svh] min-h-72 max-h-96 grid-cols-3 gap-2 sm:gap-3 lg:col-span-6 lg:h-[min(38rem,calc(100svh-11rem))] lg:max-h-none">
            {heroPanels.map((panel, i) => (
              <a key={panel.href} href={panel.href} className={`group flex min-h-0 flex-col gap-3 ${FOCUS}`}>
                <span className="relative block min-h-0 flex-1 overflow-hidden bg-obsidian-900">
                  <Image
                    src={panel.src}
                    alt=""
                    fill
                    loading="eager"
                    fetchPriority={i === 1 ? 'high' : undefined}
                    sizes={panel.sizes}
                    style={{ objectPosition: panel.position }}
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </span>
                <span className="flex min-h-10 items-start justify-between gap-2 border-t border-white/20 pt-2 font-mono text-[11px] leading-snug text-zinc-300 transition-colors group-hover:border-accent-purple group-hover:text-white sm:text-xs">
                  {panel.label}
                  <span aria-hidden="true" className="text-accent-purple">&darr;</span>
                </span>
              </a>
            ))}
          </nav>
        </section>

        {/* Physical craft */}
        <section id="physical-craft" className="flex scroll-mt-28 flex-col gap-10 md:gap-14">
          <div className={CONTAINER}>
            <SectionHeader
              index="01"
              eyebrow="Physical Craft"
              title="Dimensional form, colour and surface wear."
              intro="Printing and assembly establish the form, while priming, airbrushing, acrylic washes and weathering bring the surfaces to life."
            />
          </div>

          {/* Featured build */}
          <article className={`${CONTAINER} flex flex-col gap-6`}>
            <div className="grid gap-2 sm:gap-3 md:grid-cols-12">
              <ArtButton
                image={leatherface[0]}
                onClick={open(leatherface, 0)}
                sizes="(max-width: 767px) 100vw, 510px"
                className="aspect-[2/3] md:col-span-5"
              />
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:col-span-7 md:grid-rows-[2fr_1fr]">
                <ArtButton image={leatherface[1]} onClick={open(leatherface, 1)} sizes="(max-width: 767px) 100vw, 710px" className="col-span-2 aspect-[3/2] md:aspect-auto" />
                <ArtButton image={leatherface[2]} onClick={open(leatherface, 2)} sizes="(max-width: 767px) 50vw, 350px" position="50% 62%" className="aspect-[3/2] md:aspect-auto" />
                <ArtButton image={leatherface[3]} onClick={open(leatherface, 3)} sizes="(max-width: 767px) 50vw, 350px" className="aspect-[3/2] md:aspect-auto" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-12 md:gap-x-3">
              <div className="flex flex-col gap-2 md:col-span-5">
                <h3 className="font-gothic text-2xl font-semibold tracking-tight text-white md:text-3xl">Leatherface Diorama</h3>
                <p className="font-mono text-xs text-zinc-400">Multi-part resin print &middot; Airbrush &amp; hand-painted</p>
              </div>
              <div className="flex flex-col items-start gap-4 md:col-span-7">
                <p className="max-w-2xl text-base font-light leading-relaxed text-zinc-300 text-pretty">
                  Printed in sections and finished with layered acrylic skin and fabric tones, blood-splatter weathering, wood grain drybrushing and rusted metal details.
                </p>
                <Link href="/gallery?category=3d-prints&album=leatherface" className={`font-mono text-sm text-accent-purple transition-colors hover:text-white ${FOCUS}`}>
                  Follow the build in the Gallery <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Completed figures: a row on desktop, a snapping row on mobile */}
          <ul id="other-forms" className="mx-auto flex w-full max-w-7xl scroll-mt-28 snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 py-2 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:py-0 lg:px-8">
            {works.map((work) => (
              <li key={work.id} className="flex w-[76vw] max-w-sm shrink-0 snap-start flex-col gap-4 md:w-auto md:max-w-none">
                <ArtButton
                  image={work.views[work.leadIndex]}
                  onClick={open(work.views, work.leadIndex)}
                  sizes="(max-width: 767px) 76vw, (max-width: 1280px) 33vw, 410px"
                  className="aspect-[2/3] w-full"
                />
                <div className="flex flex-col gap-3 md:pr-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-gothic text-lg font-semibold tracking-tight text-white xl:text-xl">{work.title}</h3>
                    <p className="font-mono text-xs leading-relaxed text-zinc-400">{work.medium}</p>
                  </div>
                  <p className="text-sm font-light leading-relaxed text-zinc-300 text-pretty">{work.description}</p>
                  {work.views.length > 1 && (
                    <div className="flex gap-2">
                      {work.views.map((view, i) => i !== work.leadIndex && (
                        <ArtButton key={view.src} image={view} onClick={open(work.views, i)} sizes="64px" position="50% 25%" className="size-16" />
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Process and build logs */}
          <div className={CONTAINER}>
            <div className="grid gap-10 border-y border-white/10 py-8 md:py-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-6 lg:col-span-7">
                <h3 className="font-gothic text-lg font-semibold text-white">From raw resin to painted surface</h3>
                <ol className="grid gap-5 sm:grid-cols-3 sm:gap-6">
                  {processSteps.map((step) => (
                    <li key={step.title} className="flex flex-col gap-1.5">
                      <span className="text-base font-semibold text-zinc-100">{step.title}</span>
                      <span className="text-sm font-light leading-relaxed text-zinc-400 text-pretty">{step.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5">
                <h3 className="font-gothic text-lg font-semibold text-white">Build logs</h3>
                <ul className="divide-y divide-white/10">
                  {buildLogs.map((log) => (
                    <li key={log.album}>
                      <Link href={`/gallery?category=3d-prints&album=${log.album}`} className={`group flex min-h-12 items-center justify-between gap-4 text-sm text-zinc-200 transition-colors hover:text-white ${FOCUS}`}>
                        <span>{log.title}</span>
                        <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-zinc-400">
                          {log.status}
                          <span aria-hidden="true" className="text-accent-purple transition-transform motion-safe:group-hover:translate-x-1">&rarr;</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Drawing: uncropped, hung at one shared height */}
        <section id="traditional-studies" className={`${CONTAINER} flex scroll-mt-28 flex-col gap-10 md:gap-14`}>
          <SectionHeader
            index="02"
            eyebrow="Traditional Studies"
            title="Learning to see more clearly."
            intro="Drawing is where I slow down and study form, value, texture and edges. Each piece is a way to better understand light, structure and controlled transitions."
          />
          <ul className="flex flex-wrap gap-x-3 gap-y-8 md:flex-nowrap md:gap-x-5">
            {drawings.map((item, i) => {
              const { ratio, className } = drawingLayout[item.title];
              return (
                <li key={item.src} style={{ flexGrow: ratio }} className={`flex min-w-0 flex-col gap-3 ${className}`}>
                  <ArtButton
                    image={item}
                    onClick={open(drawings, i)}
                    style={{ aspectRatio: ratio }}
                    sizes={ratio > 1 ? '(max-width: 767px) 100vw, 610px' : '(max-width: 767px) 52vw, 320px'}
                    className="w-full"
                  />
                  <Caption title={item.title} medium={item.medium} />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Tattoo practice */}
        <section id="tattoo-practice" className={`${CONTAINER} grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:gap-12`}>
          <div className="flex flex-col gap-5 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionTitle index="03" eyebrow="Tattoo Practice" title="Rebuilding control, one study at a time." />
            <p className="text-base font-light leading-relaxed text-zinc-300 text-pretty">
              After first learning tattooing more than two decades ago, I have returned to the practice through synthetic-skin studies, rebuilding control in linework, black-and-grey shading and composition.
            </p>
            <p className="text-sm font-light leading-relaxed text-zinc-400 text-pretty">
              Current focus: linework, pepper shading, whip shading and composition.
            </p>
          </div>
          <ul className="grid grid-cols-2 items-start gap-3 md:gap-5 lg:col-span-7">
            {tattoos.map((item, i) => (
              <li key={item.src} className={`flex flex-col gap-3 ${i === 1 ? 'mt-10 md:mt-20' : ''}`}>
                <ArtButton image={item} onClick={open(tattoos, i)} sizes="(max-width: 1023px) 50vw, 340px" className="aspect-[3/4] w-full" />
                <Caption title={item.title} medium={item.medium} />
              </li>
            ))}
          </ul>
        </section>

        {/* Closing */}
        <section className={CONTAINER}>
          <div className="grid gap-8 border-t border-white/10 pt-10 md:pt-14 lg:grid-cols-12 lg:items-end">
            <h2 className="font-gothic text-2xl font-semibold leading-tight tracking-tight text-white text-balance md:text-3xl lg:col-span-7">
              Some pieces are finished. Others exist to teach me what to do next.
            </h2>
            <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-5 lg:justify-end">
              <CtaButton href="/gallery" className="px-7 py-3.5 text-xs">Open the Gallery</CtaButton>
              <CtaButton href="/blog" variant="secondary" className="px-7 py-3.5 text-xs">Read the Journal</CtaButton>
            </div>
          </div>
        </section>
      </div>

      <LightboxGallery
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        images={set}
        currentIndex={current}
        setCurrentIndex={setCurrent}
      />
    </>
  );
}
