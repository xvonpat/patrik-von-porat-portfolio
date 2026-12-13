import { StudioTemplate } from './studio/StudioTemplate';
import manifest from '../data/gallery-file-manifest.json';
import { GalleryMetricsView } from './GalleryMetricsView.js';

const relId = (value) => (value && typeof value === 'object' ? String(value.id) : value != null ? String(value) : null);

const formatOf = (name) => {
  const ext = (name || '').split('.').pop();
  return ext && ext !== name ? ext.toUpperCase().replace('JPEG', 'JPG') : 'UNKNOWN';
};

async function buildMetricsData(req) {
  const { payload } = req;
  const [imagesRes, albumsRes, categoriesRes] = await Promise.all([
    payload.find({ req, overrideAccess: false, collection: 'gallery-images', limit: 2000, depth: 1, pagination: false }),
    payload.find({ req, overrideAccess: false, collection: 'gallery-albums', limit: 500, depth: 0, pagination: false }),
    payload.find({ req, overrideAccess: false, collection: 'gallery-categories', limit: 500, depth: 0, pagination: false }),
  ]);

  const albums = new Map((albumsRes.docs || []).map((a) => [String(a.id), a]));
  const categories = new Map((categoriesRes.docs || []).map((c) => [String(c.id), c]));
  const files = manifest.files || {};
  const history = manifest.filenameHistory || {};

  const rows = (imagesRes.docs || []).map((img) => {
    const album = albums.get(relId(img.album));
    const category = categories.get(relId(img.category));
    const media = img.image && typeof img.image === 'object' ? img.image : null;

    const imagePath = img.imageUrl || media?.url || null;
    const thumbPath = img.thumbUrl && img.thumbUrl !== img.imageUrl ? img.thumbUrl : null;

    const imageBytes = imagePath && files[imagePath] != null ? files[imagePath] : media?.filesize ?? null;
    const thumbBytes = thumbPath && files[thumbPath] != null ? files[thumbPath] : null;
    const filename = img.filename || media?.filename || (imagePath ? imagePath.split('/').pop() : '');

    return {
      id: String(img.id),
      group: album?.title || category?.name || 'Unassigned',
      category: category?.name || 'Unassigned',
      album: album?.title || null,
      order: Number(img.order) || 0,
      title: img.title || filename,
      filename,
      previousFilename: (imagePath && history[imagePath]) || history[filename] || null,
      format: formatOf(filename),
      width: img.width || media?.width || null,
      height: img.height || media?.height || null,
      status: img.status || 'published',
      imagePath,
      thumbPath,
      imageBytes,
      thumbBytes,
      totalBytes: (imageBytes || 0) + (thumbBytes || 0),
      missingFile: imagePath ? imageBytes == null : true,
    };
  });

  rows.sort((a, b) => a.category.localeCompare(b.category) || a.group.localeCompare(b.group) || a.order - b.order);

  return { rows, generatedAt: manifest.generatedAt || null };
}

async function MetricsContent({ req }) {
  let data;
  try {
    data = await buildMetricsData(req);
  } catch {
    return <p role="alert">Could not load gallery metrics. Please reload this page.</p>;
  }
  return <GalleryMetricsView rows={data.rows} generatedAt={data.generatedAt} />;
}

export function GalleryMetricsViewWrapper(props) {
  return (
    <StudioTemplate {...props} title="Gallery metrics" path="gallery-metrics">
      <MetricsContent req={props.initPageResult.req} />
    </StudioTemplate>
  );
}

export default GalleryMetricsViewWrapper;
