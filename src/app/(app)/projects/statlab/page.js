import { ShotLightbox, Shot } from '@/components/ShotLightbox';
import Link from 'next/link';
import CtaButton from '@/components/CtaButton';

const imagePath = '/images/projects/statlab';
const title = 'StatLab | Selected Work | Patrik von Porat';
const description = 'An interactive statistics lab built around decisions in logistics and quality work. Explore outliers, process variation and sampling through three experiments.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/projects/statlab' },
  openGraph: {
    title,
    description,
    url: 'https://vonporat.com/projects/statlab',
    images: [{ url: `${imagePath}/05-normal-compare.webp`, width: 2000, height: 1351, alt: 'A filling line experiment in StatLab' }],
  },
};

const experiments = [
  {
    title: 'One late delivery',
    text: 'A dot represents a delivery, and its position tells you how many days it took. Before moving the slowest delivery further to the right, predict which measure will follow it. In the run shown here, the mean reaches seven days. The median stays at five because the delivery in the middle of the ordered set is still the same.',
    file: '08-mean-median-extreme.webp',
    alt: 'Delivery times on a dot plot with markers at seven days for the mean and five for the median',
    caption: 'Drag the outlier again and the gap between the two markers grows.',
  },
  {
    title: 'A filling line centred on 500 grams',
    text: 'A line can hit its target on average while sending too many packs outside tolerance. Pin the original curve and double the standard deviation. StatLab keeps the axes and the specification limits fixed. The wider curve is lower, and the shaded area between the limits shrinks to 38.29%. The dashed curve preserves the original run so you can trace what changed.',
    file: '05-normal-compare.webp',
    alt: 'A wider green density curve over a taller dashed reference, with the area between the two filling limits shaded',
    caption: 'Both runs have the same mean. Changing the spread alone changes the share of packs that meet the specification.',
  },
  {
    title: 'Two machines, three peaks',
    text: 'One machine runs faster than the other. Draw two cycle times and take their average. Two fast cycles give a low mean, two slow cycles give a high one, and a mixed pair falls between them. Repeat the draw 2,000 times and those combinations form three peaks. Overlaying the normal approximation makes it easy to see where it misses at this sample size.',
    file: '14-clt-two-machines.webp',
    alt: 'Two peaks in the population of cycle times above a histogram with three peaks for the means of pairs',
    caption: 'The population, one sample and the distribution of sample means share a horizontal scale.',
  },
];

const shots = [
  {
    src: '01-overview.webp',
    title: 'StatLab overview',
    alt: 'StatLab overview with a delivery-time dot plot, the next experiment and a learning record',
    caption: 'The overview brings you back to your last experiment and the concepts you marked for another look.',
  },
  ...experiments.map(({ file, title, alt, caption }) => ({ src: file, title, alt, caption })),
  {
    src: '17-knowledge-map.webp',
    title: 'Knowledge map',
    alt: 'Knowledge map with standard error selected and its prerequisites and related concepts connected',
    caption: 'Selecting a concept also shows which laboratory lets you experiment with it.',
  },
].map((shot) => ({ ...shot, width: 2000, height: 1351 }));

const shotSizes = '(min-width: 1024px) 700px, 100vw';

export default function StatLabPage() {
  return (
    <article className="relative z-10 mx-auto max-w-6xl px-6 py-10 text-zinc-300 md:py-16">
      <ShotLightbox shots={shots} imagePath={imagePath} category="StatLab">
      <Link href="/projects" className="text-sm text-accent-cyan hover:underline">← Projects</Link>
      <header className="mt-8 grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">Statistics · Interactive learning</p>
          <h1 className="my-4 font-gothic text-5xl font-semibold text-white md:text-6xl">StatLab</h1>
          <p className="text-xl leading-relaxed">What does a typical delivery time mean when one order arrives weeks late?</p>
          <p className="mt-4 leading-7">I built StatLab around questions like this. Each of its five laboratories puts a statistical idea into your hands. You can move an observation, keep a reference on screen and test a prediction against synthetic data from operations, logistics and quality work.</p>
        </div>
        <Shot src="01-overview.webp" sizes={shotSizes} priority />
      </header>

      {experiments.map(({ title, text, file }) => (
        <section key={title} className="mt-12 grid items-start gap-6 border-t border-white/10 pt-9 lg:grid-cols-[0.8fr_1.2fr] md:mt-16">
          <div>
            <h2 className="font-gothic text-3xl font-semibold text-white">{title}</h2>
            <p className="mt-4 leading-7">{text}</p>
          </div>
          <Shot src={file} sizes={shotSizes} />
        </section>
      ))}

      <section className="mt-12 grid items-start gap-6 border-t border-white/10 pt-9 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-gothic text-3xl font-semibold text-white">Where to go after an experiment</h2>
          <p className="mt-4 leading-7">Select standard error on the knowledge map and you can trace it back to standard deviation, open its definition or return to the sampling lab. Four guided paths connect these activities, including one for Lean Six Sigma. The notebook keeps your notes and your own assessment of what needs another pass.</p>
          <p className="mt-4 leading-7">The simulations use seeds so an experiment can be repeated. The calculations behind the charts and worked examples are tested against SciPy, NumPy and high-precision arithmetic.</p>
        </div>
        <Shot src="17-knowledge-map.webp" sizes={shotSizes} />
      </section>
      <footer className="mt-12 border-t border-white/10 pt-8">
        <CtaButton href="/projects#featured-work" variant="secondary" className="px-6 py-3 text-xs">Back to Featured Work</CtaButton>
      </footer>
      </ShotLightbox>
    </article>
  );
}
