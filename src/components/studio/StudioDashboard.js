import { libraries } from './catalog';
import { Overview } from './Overview';

async function recent(req, library, permissions) {
  const { slug } = library;
  const info = { ...library, canCreate: Boolean(permissions.collections[slug]?.create) };
  try {
    const { docs, totalDocs } = await req.payload.find({
      collection: slug,
      req,
      overrideAccess: false,
      depth: 0,
      limit: 5,
      sort: '-updatedAt',
      select: { title: true, updatedAt: true, status: true },
    });
    return {
      ...info,
      totalDocs,
      rows: docs.map(({ id, title, status, updatedAt }) => ({ id, title, status, updatedAt })),
    };
  } catch {
    return { ...info, rows: null };
  }
}

export async function StudioDashboard({ initPageResult, navGroups, permissions }) {
  const { req } = initPageResult;
  const visible = new Set(navGroups.flatMap((group) => group.entities.map((item) => item.slug)));
  const settings = visible.has('site-settings');
  const [sections, theme] = await Promise.all([
    Promise.all(
      libraries.filter(({ slug }) => visible.has(slug)).map((lib) => recent(req, lib, permissions)),
    ),
    settings
      ? req.payload
          .findGlobal({ slug: 'site-settings', req, overrideAccess: false, depth: 0 })
          .then((data) => data.homepageBackground)
          .catch(() => null)
      : null,
  ]);
  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Stockholm',
  }).format(new Date());
  return <Overview sections={sections} today={today} theme={theme} settings={settings} />;
}
