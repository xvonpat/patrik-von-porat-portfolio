export const themes = [
  {
    id: 'harmonic-nexus',
    title: 'Harmonic Nexus',
    previewQuery: 'harmonic-nexus',
    image: '/admin/harmonic-nexus.png',
    description: 'Guitar strings and particles respond to the pointer.',
  },
  {
    id: 'the-unfinished',
    title: 'The Unfinished',
    previewQuery: 'unfinished',
    image: '/sculptures/the-unfinished.webp',
    description: 'A marble portrait dissolves into wire and dust.',
  },
  {
    id: 'the-butcher',
    title: 'The Butcher',
    previewQuery: 'butcher',
    image: '/sculptures/the-butcher.webp',
    description: 'The hand-painted resin bust breaks into copper wire and glowing embers.',
  },
  {
    id: 'obsidian-monolith',
    title: 'Obsidian Monolith',
    previewQuery: 'monolith',
    image: '/sculptures/obsidian-monolith.webp',
    description: 'Tap the fractured glass to reveal its violet core.',
  },
  {
    id: 'obsidian-shard',
    title: 'Obsidian Shard',
    previewQuery: 'obsidian',
    image: '/admin/obsidian-shard.png',
    description: 'A single cut of volcanic glass catches the light.',
  },
  {
    id: 'contour-flow',
    title: 'Contour Flow',
    previewQuery: 'flow',
    image: '/admin/contour-flow.png',
    description: 'Fine contours follow a luminous river valley.',
  },
];

export const tools = [
  { href: '/admin/analytics', label: 'Analytics', icon: 'chart', hint: 'Visitors and page views' },
  {
    href: '/admin/gallery-metrics',
    label: 'Gallery metrics',
    icon: 'storage',
    hint: 'Storage and image sizes',
  },
  { href: '/admin/sitemap', label: 'Visual sitemap', icon: 'map', hint: 'Site structure and routes' },
];

export const shortcuts = [
  { href: '/admin', label: 'Overview', icon: 'home' },
  { href: '/admin/workbench', label: 'Workbench', icon: 'pen' },
  { href: '/admin/appearance', label: 'Appearance', icon: 'theme' },
];

export const libraries = [
  { slug: 'posts', label: 'Posts', icon: 'file', create: 'New post' },
  { slug: 'gallery-images', label: 'Images', icon: 'image', create: 'Add image' },
  { slug: 'gallery-albums', label: 'Albums', icon: 'album', create: 'New album' },
];
