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
    title: 'What changes when one delivery is late?',
    text: 'Each dot is a delivery. In the app I can drag the slowest one a few weeks further out. I know the average will move. Will the median move too?',
    file: '08-mean-median-extreme.webp',
    alt: 'Delivery times on a dot plot with markers at seven days for the mean and five for the median',
    caption: 'One late order pulls the mean up to seven days. The middle delivery still took five days, so the median stays put.',
  },
  {
    title: 'How many packs meet the weight limits?',
    text: 'The filling line averages 500 grams. I can pin that first run on screen, then double the standard deviation. Both curves use the same scale, so I can see exactly where the extra spread takes the packs beyond the weight limits.',
    file: '05-normal-compare.webp',
    alt: 'A wider green density curve over a taller dashed reference, with the area between the two filling limits shaded',
    caption: 'The dashed curve marks the first run. With twice the spread, only 38.29% of packs fall between the limits.',
  },
  {
    title: 'Two machines, three peaks',
    text: 'One machine runs faster than the other. In the sampling lab I can draw two cycle times, average them and repeat that 2,000 times. Why do those averages cluster in three places when there are only two machines?',
    file: '14-clt-two-machines.webp',
    alt: 'Two peaks in the population of cycle times above a histogram with three peaks for the means of pairs',
    caption: 'The three peaks come from the pairs I can draw. Two fast cycles land on the left, a mixed pair in the middle and two slow cycles on the right.',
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
          <p className="text-xl leading-relaxed">StatLab is an app I built to try out statistics on the kinds of questions that come up in logistics and quality work.</p>
          <p className="mt-4 leading-7">I started building it while reading <cite>Naked Statistics</cite>. I wanted to take an idea from the book, guess what would happen and then change the data myself. The app now has five labs where I can do that with simulated deliveries, pack weights and machine cycle times.</p>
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
          <h2 className="font-gothic text-3xl font-semibold text-white">Following a question back to the lab</h2>
          <p className="mt-4 leading-7">If I get stuck on standard error, I can select it on the knowledge map, see how it relates to standard deviation and go back to the sampling lab to try it again. I use the notebook to keep track of what I want to revisit.</p>
          <p className="mt-4 leading-7">Four guided paths link the experiments, including one for Lean Six Sigma. Each simulation can be repeated with the same data.</p>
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
