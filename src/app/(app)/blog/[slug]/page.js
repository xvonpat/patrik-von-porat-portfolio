import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { getPayload } from 'payload';
import configPromise from '../../../../../payload.config.ts';
import GlassCard from '@/components/GlassCard';
import BlogShare from '@/components/BlogShare';

export const revalidate = 60; // Revalidate every 60 seconds

function getMediaUrl(url) {
  if (!url || typeof url !== 'string') return null;
  
  if (url.startsWith('/api/media/file/')) {
    const filename = url.replace('/api/media/file/', '');
    return `https://mjsaegfqipbrnapyleop.supabase.co/storage/v1/object/public/payload-media/${filename}`;
  }

  if (url.includes('storage.supabase.co/storage/v1/s3')) {
    return url.replace('storage.supabase.co/storage/v1/s3', 'supabase.co/storage/v1/object/public');
  }

  if (url.startsWith('http') || url.startsWith('//')) {
    return url.startsWith('//') ? `https:${url}` : url;
  }
  
  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || '';
  const cleanServerUrl = serverUrl.endsWith('/') ? serverUrl.slice(0, -1) : serverUrl;
  const cleanUrl = url.startsWith('/') ? url : `/${url}`;
  
  return `${cleanServerUrl}${cleanUrl}`;
}

// Recursive Lexical JSON to JSX Parser
function renderLexical(node) {
  if (!node) return null;
  
  if (Array.isArray(node)) {
    return node.map((n, i) => <React.Fragment key={i}>{renderLexical(n)}</React.Fragment>);
  }

  // Text Nodes
  if (node.type === 'text') {
    let text = node.text;
    const format = node.format || 0;
    
    // Lexical formatting flags
    const isBold = (format & 1) === 1;
    const isItalic = (format & 2) === 2;
    const isStrikethrough = (format & 4) === 4;
    const isUnderline = (format & 8) === 8;
    const isCode = (format & 16) === 16;

    let el = text;
    if (isBold) el = <strong className="font-semibold text-white">{el}</strong>;
    if (isItalic) el = <em className="italic">{el}</em>;
    if (isUnderline) el = <u className="underline">{el}</u>;
    if (isStrikethrough) el = <span className="line-through">{el}</span>;
    if (isCode) el = <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-xs text-accent-cyan">{el}</code>;
    
    return el;
  }

  // Children element nodes
  const children = node.children 
    ? node.children.map((c, i) => <React.Fragment key={i}>{renderLexical(c)}</React.Fragment>) 
    : null;

  switch (node.type) {
    case 'root':
      return <div className="space-y-6">{children}</div>;
    case 'paragraph':
      return <p className="text-lg leading-relaxed md:leading-9 text-zinc-300 font-light text-pretty">{children}</p>;
    case 'heading':
      const level = node.tag || 'h2';
      const headingClasses = {
        h1: "text-4xl sm:text-5xl font-semibold tracking-tight text-white font-gothic mt-12 mb-4 text-balance",
        h2: "text-3xl sm:text-4xl font-semibold tracking-tight text-white font-gothic mt-10 mb-4 text-balance",
        h3: "text-2xl sm:text-3xl font-semibold tracking-tight text-white font-gothic mt-8 mb-3 text-balance",
        h4: "text-xl sm:text-2xl font-semibold text-white font-gothic mt-6 mb-3 text-balance",
      };
      const Tag = level;
      return <Tag className={headingClasses[level] || headingClasses.h2}>{children}</Tag>;
    case 'list':
      const listTag = node.tag === 'ol' ? 'ol' : 'ul';
      const listClasses = node.tag === 'ol' 
        ? 'list-decimal pl-6 space-y-3 text-lg text-zinc-300 font-light my-5 leading-relaxed md:leading-8' 
        : 'list-disc pl-6 space-y-3 text-lg text-zinc-300 font-light my-5 leading-relaxed md:leading-8';
      const ListTag = listTag;
      return <ListTag className={listClasses}>{children}</ListTag>;
    case 'listitem':
      return <li className="leading-relaxed md:leading-8">{children}</li>;
    case 'quote':
      return (
        <blockquote className="border-l-2 border-accent-purple pl-6 italic text-zinc-200 font-light my-8 bg-white/[0.02] py-6 pr-6 rounded-r text-lg leading-relaxed md:leading-8 text-pretty">
          {children}
        </blockquote>
      );
    case 'upload': {
      if (!node.value) return null;
      const media = typeof node.value === 'object' ? node.value : null;
      if (!media) return null;
      const uploadUrl = getMediaUrl(media.url);
      if (!uploadUrl) return null;
      const altText = node.fields?.alt || media.alt || '';
      const caption = node.fields?.caption;
      const width = media.width || 1600;
      const height = media.height || 1000;

      return (
        <figure className="my-8 space-y-2.5">
          <div className="relative w-full overflow-hidden rounded-xl md:rounded-2xl border border-white/[0.08] bg-obsidian-900/60 shadow-2xl">
            <Image
              src={uploadUrl}
              alt={altText}
              width={width}
              height={height}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
              className="w-full h-auto object-cover rounded-xl md:rounded-2xl"
            />
          </div>
          {(caption || altText) && (
            <figcaption className="text-center text-xs font-mono tracking-wider text-zinc-400">
              {caption || altText}
            </figcaption>
          )}
        </figure>
      );
    }
    case 'block': {
      if (node.fields?.blockType === 'galleryImage') {
        const gi = node.fields?.image;
        if (!gi) return null;
        const rawUrl = typeof gi === 'object'
          ? (gi.imageUrl || (gi.image?.url) || (gi.filename ? `/images/gallery/images/large/${gi.filename}` : null))
          : null;
        const uploadUrl = getMediaUrl(rawUrl);
        if (!uploadUrl) return null;

        const altText = node.fields?.caption || gi.title || gi.filename || '';
        const caption = node.fields?.caption || gi.title;
        const width = gi.width || 1200;
        const height = gi.height || 800;

        return (
          <figure className="my-8 space-y-2.5">
            <div className="relative w-full overflow-hidden rounded-xl md:rounded-2xl border border-white/[0.08] bg-obsidian-900/60 shadow-2xl">
              <Image
                src={uploadUrl}
                alt={altText}
                width={width}
                height={height}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
                className="w-full h-auto object-cover rounded-xl md:rounded-2xl"
              />
            </div>
            {(caption || altText) && (
              <figcaption className="text-center text-xs font-mono tracking-wider text-zinc-400">
                {caption || altText}
              </figcaption>
            )}
          </figure>
        );
      }
      return null;
    }
    case 'link': {
      const url = node.fields?.url || node.url || '#';
      const newTab = node.fields?.newTab;
      return (
        <a 
          href={url}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noopener noreferrer' : undefined}
          className="text-accent-cyan underline underline-offset-4 hover:text-white transition-colors"
        >
          {children}
        </a>
      );
    }
    case 'horizontalrule':
      return <hr className="my-8 border-white/10" />;
    default:
      return children;
  }
}


function getLexicalText(node) {
  if (!node) return '';
  if (Array.isArray(node)) {
    return node.map(getLexicalText).join(' ');
  }
  if (node.type === 'text') {
    return node.text || '';
  }
  if (node.children) {
    return getLexicalText(node.children);
  }
  return '';
}

function getReadingTime(content) {
  const text = getLexicalText(content?.root);
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.ceil(wordCount / 200) || 1;
}

function getPostFeaturedImage(post) {
  if (!post) return null;

  // 1. Check galleryImage if chosen
  if (post.galleryImage && typeof post.galleryImage === 'object') {
    const gi = post.galleryImage;
    const rawUrl = gi.imageUrl || (gi.image?.url) || (gi.filename ? `/images/gallery/images/large/${gi.filename}` : null);
    if (rawUrl) {
      return {
        url: getMediaUrl(rawUrl),
        alt: gi.title || gi.filename || post.title || '',
        width: gi.width || 1200,
        height: gi.height || 800,
        focalX: null,
        focalY: null,
      };
    }
  }

  // 2. Check featuredImage (uploaded media)
  if (post.featuredImage && typeof post.featuredImage === 'object' && post.featuredImage !== null) {
    const media = post.featuredImage;
    if (media.url) {
      return {
        url: getMediaUrl(media.url),
        alt: media.alt || post.title || '',
        width: media.width || 1600,
        height: media.height || 1000,
        focalX: media.focalX,
        focalY: media.focalY,
      };
    }
  }

  return null;
}

function decodeSlugParam(rawSlug) {
  if (!rawSlug || typeof rawSlug !== 'string') return '';
  try {
    return decodeURIComponent(rawSlug);
  } catch {
    return rawSlug;
  }
}

function buildSlugMatchCondition(rawSlug) {
  const decoded = decodeSlugParam(rawSlug);
  const normalized = decoded
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  const candidates = Array.from(new Set([decoded, rawSlug, normalized].filter(Boolean)));
  if (candidates.length === 1) {
    return { slug: { equals: candidates[0] } };
  }
  return { slug: { in: candidates } };
}

// Dynamic metadata generator for search engines and dynamic canonical links
export async function generateMetadata({ params }) {
  const { slug: rawSlug } = await params;
  const slugCondition = buildSlugMatchCondition(rawSlug);
  const payload = await getPayload({ config: configPromise });

  let isDraftMode = false;
  try {
    const draft = await draftMode();
    isDraftMode = draft.isEnabled;
  } catch {
    // Draft mode fallback
  }

  const whereCondition = isDraftMode
    ? slugCondition
    : {
        and: [
          slugCondition,
          { status: { equals: 'published' } },
        ],
      };

  const response = await payload.find({
    collection: 'posts',
    where: whereCondition,
  });

  const post = response.docs[0];

  if (!post) {
    return {
      title: 'Article Not Found | Patrik von Porat',
    };
  }

  // Safe SEO fallback mappings
  const rawSeoTitle = post.seo?.seoTitle || post.title;
  const seoTitle = isDraftMode && post.status === 'draft' ? `[Preview] ${rawSeoTitle}` : rawSeoTitle;
  const seoDescription = post.seo?.metaDescription || post.excerpt || 'Read the latest chronicle by Patrik von Porat.';
  
  // Custom canonical URL or dynamic fallback URL
  const customCanonical = post.seo?.canonicalUrl;
  const canonicalUrl = customCanonical 
    ? (customCanonical.startsWith('http') ? customCanonical : `https://vonporat.com${customCanonical.startsWith('/') ? '' : '/'}${customCanonical}`)
    : `https://vonporat.com/blog/${post.slug}`;

  // Custom OG Image or fallback to galleryImage or featuredImage
  const postImg = getPostFeaturedImage(post);
  const seoImage = post.seo?.ogImage;
  const rawImgUrl = typeof seoImage === 'object' && seoImage !== null ? seoImage.url : null;
  const resolvedImgUrl = rawImgUrl ? getMediaUrl(rawImgUrl) : (postImg?.url || 'https://vonporat.com/images/PvP2.png');

  return {
    // Some SEO titles already end with the site name; avoid repeating it.
    title: `${seoTitle.replace(/\s*\|\s*Patrik von Porat\s*$/i, '')} | Journal | Patrik von Porat`,
    description: seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://vonporat.com/blog/${post.slug}`,
      type: 'article',
      images: [
        {
          url: resolvedImgUrl,
          alt: post.title,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [resolvedImgUrl],
    }
  };
}

// Single Article Server Component
export default async function BlogPostPage({ params }) {
  const { slug: rawSlug } = await params;
  const slugCondition = buildSlugMatchCondition(rawSlug);
  
  const payload = await getPayload({ config: configPromise });

  let isDraftMode = false;
  try {
    const draft = await draftMode();
    isDraftMode = draft.isEnabled;
  } catch {
    // Draft mode fallback
  }

  const whereCondition = isDraftMode
    ? slugCondition
    : {
        and: [
          slugCondition,
          { status: { equals: 'published' } },
        ],
      };

  const response = await payload.find({
    collection: 'posts',
    where: whereCondition,
  });

  const post = response.docs[0];

  if (!post) {
    notFound();
  }

  // Fetch adjacent published posts for Next / Previous navigation
  let prevPost = null;
  let nextPost = null;

  try {
    const allPostsResponse = await payload.find({
      collection: 'posts',
      where: {
        status: {
          equals: 'published',
        },
      },
      sort: '-publishedDate',
      limit: 100,
      select: {
        slug: true,
        title: true,
        publishedDate: true,
        excerpt: true,
      },
    });

    const allPosts = allPostsResponse?.docs || [];
    const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);

    if (currentIndex !== -1) {
      // In '-publishedDate' order:
      // index - 1 is newer (next chronicle)
      // index + 1 is older (previous chronicle)
      nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
      prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
    }
  } catch (err) {
    console.error('Error fetching adjacent posts:', err);
  }

  const formattedDate = post.publishedDate 
    ? new Date(post.publishedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Draft';

  // Category mapping to premium theme colors
  const categoryMap = {
    'music': { label: 'Music', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
    'visual-art': { label: 'Visual Art', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
    'art': { label: 'Visual Art', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
    'making': { label: 'Making', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
    'technology': { label: 'Technology', accent: 'cyan', textClass: 'text-accent-cyan', bgClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
    'ai': { label: 'Technology', accent: 'cyan', textClass: 'text-accent-cyan', bgClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
    'website-build-log': { label: 'Technology', accent: 'cyan', textClass: 'text-accent-cyan', bgClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
    'process': { label: 'Process', accent: 'cyan', textClass: 'text-accent-cyan', bgClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
    'process-improvement': { label: 'Process', accent: 'cyan', textClass: 'text-accent-cyan', bgClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
    'personal': { label: 'Personal', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
    'behind-the-scenes': { label: 'Personal', accent: 'purple', textClass: 'text-accent-purple', bgClass: 'bg-accent-purple/10 border-accent-purple/20' },
  };

  let catInfo;
  if (typeof post.category === 'object' && post.category !== null) {
    const isCyan = post.category.accent === 'cyan';
    catInfo = {
      label: post.category.name || post.category.slug || 'General',
      accent: isCyan ? 'cyan' : 'purple',
      textClass: isCyan ? 'text-accent-cyan' : 'text-accent-purple',
      bgClass: isCyan ? 'bg-accent-cyan/10 border-accent-cyan/20' : 'bg-accent-purple/10 border-accent-purple/20'
    };
  } else {
    catInfo = categoryMap[post.category] || { 
      label: post.category || 'General', 
      accent: 'purple', 
      textClass: 'text-accent-purple', 
      bgClass: 'bg-accent-purple/10 border-accent-purple/20' 
    };
  }

  const canonicalUrl = `https://vonporat.com/blog/${post.slug}`;
  const readingTime = getReadingTime(post.content);

  // Extract featured image from galleryImage or Payload media relationship
  const postImg = getPostFeaturedImage(post);
  const imgUrl = postImg?.url;
  const imgAlt = postImg?.alt || '';
  const focalX = postImg?.focalX;
  const focalY = postImg?.focalY;
  const objectPosition = (typeof focalX === 'number' && typeof focalY === 'number') 
    ? `${focalX}% ${focalY}%` 
    : 'center';

  return (
    <>
      {/* Preview Mode Banner */}
      {isDraftMode && (
        <div className="w-full bg-obsidian-950/95 border-b border-accent-purple/40 backdrop-blur-md px-4 sm:px-6 py-2.5 text-xs font-mono text-zinc-300 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-purple animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            <span className="uppercase tracking-widest text-accent-purple font-semibold">PREVIEW MODE</span>
            <span className="text-zinc-400">
              · {post.status === 'draft' ? 'Draft Chronicle (Unpublished)' : 'Live Chronicle (Previewing)'}
            </span>
          </div>
          <div className="flex items-center gap-3.5 text-xs font-sans">
            <a 
              href={`/admin/collections/posts/${post.id}`}
              className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1 font-medium"
            >
              <span>←</span> Return to Editor
            </a>
            <span className="text-zinc-600">|</span>
            <a 
              href={`/api/exit-preview?redirect=/blog/${encodeURIComponent(post.slug)}`}
              className="text-accent-cyan hover:text-white underline underline-offset-4 transition-colors font-medium"
            >
              Exit Preview
            </a>
          </div>
        </div>
      )}

      <article className="max-w-3xl lg:max-w-4xl mx-auto px-6 py-8 md:py-12 relative z-10">
        
        {/* Navigation Breadcrumb */}
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-xs md:text-sm font-mono tracking-widest uppercase text-zinc-400 hover:text-accent-purple mb-6 transition-colors group font-medium"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform inline-block">&larr;</span> 
          Back to Journal
        </Link>

        {/* Article Header */}
        <header className="mb-8 relative pb-6 border-b border-white/5">
          <div className="absolute top-[20%] left-1/4 w-[50%] h-[60%] bg-accent-purple/6 blur-[90px] rounded-full pointer-events-none -z-10" />
          
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase font-medium">
              {formattedDate}
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-600" />
            
            {/* Category badge */}
            <span className={`text-[10px] md:text-xs font-mono tracking-widest px-2.5 py-0.5 rounded border uppercase font-semibold ${catInfo.textClass} ${catInfo.bgClass}`}>
              {catInfo.label}
            </span>

            <span className="w-1 h-1 rounded-full bg-zinc-600" />

            {/* Reading time */}
            <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase font-medium">
              {readingTime} min read
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white font-gothic leading-tight mb-5 text-balance">
            {post.title}
          </h1>

          <p className="text-lg md:text-xl leading-relaxed md:leading-9 text-zinc-300 font-light italic text-pretty">
            {post.excerpt}
          </p>

          {/* Premium Glassy Tag Pills */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {post.tags.map((tagObj, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-xs font-mono tracking-wider px-3 py-1 rounded-full bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/20 transition-all duration-300 uppercase font-medium cursor-default"
                >
                  #{tagObj.tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Featured Editorial Image (Rendered only when present in CMS) */}
        {imgUrl && (
          <div className="relative w-full aspect-[16/9] rounded-xl md:rounded-2xl overflow-hidden border border-white/[0.08] bg-obsidian-900/60 shadow-2xl mb-8 md:mb-10">
            <Image
              src={imgUrl}
              alt={imgAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
              style={{ objectPosition }}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Rich Text content with matching accent glow */}
        <GlassCard accent={catInfo.accent} className="p-6 md:p-10 mb-0">
          <div className="prose prose-invert max-w-none">
            {renderLexical(post.content?.root)}
          </div>
        </GlassCard>

        {/* Share Section */}
        <BlogShare title={post.title} url={canonicalUrl} />

        {/* Adjacent Journal Navigation */}
        {(prevPost || nextPost) && (
          <section className="flex flex-col gap-6 mt-12 pt-8 border-t border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-accent-purple" />
                <h2 className="text-xl md:text-2xl font-semibold text-zinc-200 font-gothic tracking-wide">
                  Continue Reading
                </h2>
              </div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-medium">
                Adjacent Notes
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
              {/* Previous Chronicle Card */}
              {prevPost ? (
                <GlassCard accent="purple" className="p-5 md:p-6 flex flex-col justify-between h-full group">
                  <div className="flex flex-col gap-4">
                    {/* Top Metadata */}
                    <div className="flex flex-col gap-1.5 pb-2.5 border-b border-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-wider font-semibold text-accent-purple flex items-center gap-1.5">
                          <span>&larr;</span> Previous Chronicle
                        </span>
                        {prevPost.publishedDate && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-purple" />
                            <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-zinc-400">
                              {new Date(prevPost.publishedDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="mt-0.5">
                        <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight font-gothic group-hover:text-accent-purple transition-colors">
                          <Link href={`/blog/${prevPost.slug}`} className="no-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-purple">
                            {prevPost.title}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    {/* Excerpt */}
                    {prevPost.excerpt && (
                      <p className="text-sm md:text-[15px] leading-relaxed text-zinc-300 font-light text-pretty line-clamp-3">
                        {prevPost.excerpt}
                      </p>
                    )}
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3.5 mt-5 border-t border-white/5 flex justify-end">
                    <Link
                      href={`/blog/${prevPost.slug}`}
                      className="text-xs font-mono uppercase tracking-widest text-accent-purple group-hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
                    >
                      <span>Read Chronicle</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard accent="purple" className="p-5 md:p-6 flex flex-col justify-between h-full group">
                  <div className="flex flex-col gap-4">
                    {/* Top Metadata */}
                    <div className="flex flex-col gap-1.5 pb-2.5 border-b border-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-wider font-semibold text-zinc-400 flex items-center gap-1.5">
                          <span>&larr;</span> Journal Archive
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                          <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-zinc-400">
                            Collection
                          </span>
                        </div>
                      </div>
                      <div className="mt-0.5">
                        <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight font-gothic group-hover:text-accent-purple transition-colors">
                          <Link href="/blog" className="no-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-purple">
                            All Notes
                          </Link>
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm md:text-[15px] leading-relaxed text-zinc-300 font-light text-pretty line-clamp-3">
                      Writing about music, visual practice, technology, learning and the systems behind the projects.
                    </p>
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3.5 mt-5 border-t border-white/5 flex justify-end">
                    <Link
                      href="/blog"
                      className="text-xs font-mono uppercase tracking-widest text-accent-purple group-hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
                    >
                      <span>Explore All Notes</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </GlassCard>
              )}

              {/* Next Chronicle Card */}
              {nextPost ? (
                <GlassCard accent="cyan" className="p-5 md:p-6 flex flex-col justify-between h-full group">
                  <div className="flex flex-col gap-4">
                    {/* Top Metadata */}
                    <div className="flex flex-col gap-1.5 pb-2.5 border-b border-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-wider font-semibold text-accent-cyan flex items-center gap-1.5">
                          Next Chronicle <span>&rarr;</span>
                        </span>
                        {nextPost.publishedDate && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                            <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-zinc-400">
                              {new Date(nextPost.publishedDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="mt-0.5">
                        <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight font-gothic group-hover:text-accent-cyan transition-colors">
                          <Link href={`/blog/${nextPost.slug}`} className="no-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cyan">
                            {nextPost.title}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    {/* Excerpt */}
                    {nextPost.excerpt && (
                      <p className="text-sm md:text-[15px] leading-relaxed text-zinc-300 font-light text-pretty line-clamp-3">
                        {nextPost.excerpt}
                      </p>
                    )}
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3.5 mt-5 border-t border-white/5 flex justify-end">
                    <Link
                      href={`/blog/${nextPost.slug}`}
                      className="text-xs font-mono uppercase tracking-widest text-accent-cyan group-hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
                    >
                      <span>Read Chronicle</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </GlassCard>
              ) : (
                <GlassCard accent="cyan" className="p-5 md:p-6 flex flex-col justify-between h-full group">
                  <div className="flex flex-col gap-4">
                    {/* Top Metadata */}
                    <div className="flex flex-col gap-1.5 pb-2.5 border-b border-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-wider font-semibold text-zinc-400 flex items-center gap-1.5">
                          Journal Archive <span>&rarr;</span>
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                          <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-zinc-400">
                            Collection
                          </span>
                        </div>
                      </div>
                      <div className="mt-0.5">
                        <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight font-gothic group-hover:text-accent-cyan transition-colors">
                          <Link href="/blog" className="no-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cyan">
                            All Notes
                          </Link>
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm md:text-[15px] leading-relaxed text-zinc-300 font-light text-pretty line-clamp-3">
                      Writing about music, visual practice, technology, learning and the systems behind the projects.
                    </p>
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3.5 mt-5 border-t border-white/5 flex justify-end">
                    <Link
                      href="/blog"
                      className="text-xs font-mono uppercase tracking-widest text-accent-cyan group-hover:text-white transition-colors flex items-center gap-1.5 font-semibold"
                    >
                      <span>Explore All Notes</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </GlassCard>
              )}
            </div>
          </section>
        )}

        {/* Footer Navigation */}
        <footer className="pt-8 flex items-center justify-between">
          <Link 
            href="/blog" 
            className="text-xs md:text-sm font-mono tracking-widest uppercase text-zinc-300 hover:text-accent-purple transition-colors font-semibold"
          >
            &larr; View All Articles
          </Link>
          <span className="w-2.5 h-2.5 rounded-full bg-accent-purple/50" />
        </footer>

      </article>
    </>
  );
}
