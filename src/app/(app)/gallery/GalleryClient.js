"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { galleryPhotos as fallbackPhotos, eddieTheTrooperPhotos, darthVaderDioramaPhotos, leatherfacePhotos, house3DPhotos, galleryAlbums as fallbackAlbums } from './galleryData';

export default function GalleryClient({
  initialCategories = [],
  initialAlbums = [],
  initialImages = [],
  initialCategoryParam = null,
  initialAlbumParam = null,
  initialPhotoParam = null,
}) {
  // Ensure default categories, albums and images fallback if not provided
  const categories = useMemo(() => {
    if (initialCategories.length > 0) return initialCategories;
    return [
      {
        id: '3d-prints',
        name: '3D Prints',
        slug: '3d-prints',
        eyebrow: 'Physical Models',
        description: 'Resin printing, assembly, and hand-painted miniatures',
        order: 1,
      },
      {
        id: 'summer-2026',
        name: 'Summer 2026',
        slug: 'summer-2026',
        eyebrow: 'Adobe Lightroom Collection',
        description: 'Curated Web Album • 35mm & Digital',
        order: 2,
      },
      {
        id: '3d-house',
        name: '3D House',
        slug: '3d-house',
        eyebrow: 'Digital Models',
        description: '3D floor plans and architectural spatial modeling',
        order: 5,
      },
    ];
  }, [initialCategories]);

  const albums = useMemo(() => {
    if (initialAlbums.length > 0) return initialAlbums;
    return fallbackAlbums;
  }, [initialAlbums]);

  const allPhotos = useMemo(() => {
    if (initialImages.length > 0) return initialImages;
    return [
      ...fallbackPhotos.map((photo, index) => ({
        ...photo,
        categorySlug: 'summer-2026',
        albumSlug: null,
        order: index + 1,
      })),
      ...eddieTheTrooperPhotos,
      ...darthVaderDioramaPhotos,
      ...leatherfacePhotos,
      ...house3DPhotos,
    ];
  }, [initialImages]);

  // Compute initial category deterministically on both server and client
  const computeInitialCategory = useCallback(() => {
    if (initialCategoryParam === 'all' || initialCategoryParam === 'all-collections') {
      return 'all-collections';
    }
    if (initialCategoryParam && categories.some(c => c.slug === initialCategoryParam)) {
      return initialCategoryParam;
    }
    const has3DPrints = categories.some(c => c.slug === '3d-prints');
    if (has3DPrints) return '3d-prints';
    return categories[0]?.slug || 'all-collections';
  }, [initialCategoryParam, categories]);

  const [selectedCategory, setSelectedCategory] = useState(computeInitialCategory);

  // Compute initial album deterministically on both server and client
  const computeInitialAlbum = useCallback(() => {
    const activeCat = computeInitialCategory();
    if (initialAlbumParam) return initialAlbumParam;
    if (activeCat !== '3d-prints') return 'all-images';
    return 'eddie-the-trooper';
  }, [computeInitialCategory, initialAlbumParam]);

  const [selectedAlbum, setSelectedAlbum] = useState(computeInitialAlbum);

  const computeInitialPhotoIndex = useCallback(() => {
    if (initialPhotoParam === null) return null;
    const activeCat = computeInitialCategory();
    const activeAlb = computeInitialAlbum();

    let targetPool = activeCat === 'all-collections'
      ? allPhotos
      : allPhotos.filter(p => p.categorySlug === activeCat);

    if (activeAlb !== 'all-images') {
      targetPool = targetPool.filter(p => p.albumSlug === activeAlb);
    }

    if (!isNaN(Number(initialPhotoParam))) {
      const idx = parseInt(initialPhotoParam, 10);
      if (idx >= 0 && idx < targetPool.length) return idx;
    } else {
      const foundIdx = targetPool.findIndex(p => p.id === initialPhotoParam || p.filename === initialPhotoParam || p.filename?.startsWith(initialPhotoParam));
      if (foundIdx !== -1) return foundIdx;
    }
    return null;
  }, [initialPhotoParam, computeInitialCategory, computeInitialAlbum, allPhotos]);

  const [filter, setFilter] = useState('all'); // 'all' | 'landscape' | 'portrait'
  const [gridCols, setGridCols] = useState(3); // 2 | 3 | 4
  const [activeLoupeIndex, setActiveLoupeIndex] = useState(computeInitialPhotoIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showFilmstrip, setShowFilmstrip] = useState(true);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Derived counts per category
  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const photo of allPhotos) {
      if (photo.categorySlug) {
        counts[photo.categorySlug] = (counts[photo.categorySlug] || 0) + 1;
      }
    }
    return counts;
  }, [allPhotos]);

  // Hide empty categories from the public selector
  const visibleCategories = useMemo(() => {
    return categories.filter(cat => (categoryCounts[cat.slug] || 0) > 0);
  }, [categories, categoryCounts]);

  // Reset to default category when user clicks any clean Gallery navigation link while already on /gallery
  useEffect(() => {
    const handleGalleryLinkClick = (e) => {
      const link = e.target.closest?.('a[href="/gallery"]');
      if (link) {
        const defaultCat = categories.some(c => c.slug === '3d-prints')
          ? '3d-prints'
          : (categories[0]?.slug || 'all-collections');
        setSelectedCategory(defaultCat);
        setSelectedAlbum(defaultCat === '3d-prints' ? 'eddie-the-trooper' : 'all-images');
        setActiveLoupeIndex(null);
        setIsPlaying(false);
        setIsZoomed(false);
        if (typeof window !== 'undefined' && window.location.search) {
          window.history.pushState(null, '', '/gallery');
        }
      }
    };

    window.addEventListener('click', handleGalleryLinkClick);
    return () => window.removeEventListener('click', handleGalleryLinkClick);
  }, [categories]);

  // Synchronize category and album to the URL so browser refresh and deep-linking preserve the active view
  const updateUrl = useCallback((catSlug, albSlug) => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams();

    // Default is category: '3d-prints' and album: 'eddie-the-trooper'
    const isDefault = catSlug === '3d-prints' && (albSlug === 'eddie-the-trooper' || !albSlug);

    if (!isDefault) {
      if (catSlug && catSlug !== 'all-collections') {
        params.set('category', catSlug);
      } else if (catSlug === 'all-collections') {
        params.set('category', 'all-collections');
      }

      if (albSlug && albSlug !== 'all-images') {
        params.set('album', albSlug);
      } else if (albSlug === 'all-images' && catSlug === '3d-prints') {
        params.set('album', 'all-images');
      }
    }

    const queryString = params.toString();
    const newUrl = queryString ? `/gallery?${queryString}` : '/gallery';
    const currentUrl = window.location.pathname + window.location.search;

    if (currentUrl !== newUrl) {
      window.history.pushState({ category: catSlug, album: albSlug }, '', newUrl);
    }
  }, []);

  // Listen for browser back / forward navigation to sync category and album
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category') || params.get('collection');
      const albumParam = params.get('album') || params.get('project');

      let targetCat = '3d-prints';
      if (catParam === 'all' || catParam === 'all-collections') {
        targetCat = 'all-collections';
      } else if (catParam && categories.some(c => c.slug === catParam)) {
        targetCat = catParam;
      }

      let targetAlb = targetCat === '3d-prints' ? 'eddie-the-trooper' : 'all-images';
      if (albumParam) {
        targetAlb = albumParam;
      }

      setSelectedCategory(targetCat);
      setSelectedAlbum(targetAlb);
      setActiveLoupeIndex(null);
      setIsPlaying(false);
      setIsZoomed(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [categories]);

  // Check URL query parameters on mount for direct deep-linking
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);

    const catParam = params.get('category') || params.get('collection');
    let activeCat = computeInitialCategory();
    if (catParam) {
      if (catParam === 'all' || catParam === 'all-collections') {
        requestAnimationFrame(() => {
          setSelectedCategory('all-collections');
          setSelectedAlbum('all-images');
        });
        activeCat = 'all-collections';
      } else if (categories.some(c => c.slug === catParam)) {
        requestAnimationFrame(() => {
          setSelectedCategory(catParam);
        });
        activeCat = catParam;
      }
    }

    const albumParam = params.get('album') || params.get('project');
    let activeAlb = activeCat === '3d-prints' ? 'eddie-the-trooper' : 'all-images';
    if (albumParam) {
      requestAnimationFrame(() => {
        setSelectedAlbum(albumParam);
      });
      activeAlb = albumParam;
    } else if (activeCat !== '3d-prints') {
      requestAnimationFrame(() => {
        setSelectedAlbum('all-images');
      });
    }

    const photoParam = params.get('photo') || params.get('loupe');
    if (photoParam !== null) {
      let targetPool = activeCat === 'all-collections'
        ? allPhotos
        : allPhotos.filter(p => p.categorySlug === activeCat);

      if (activeAlb !== 'all-images') {
        targetPool = targetPool.filter(p => p.albumSlug === activeAlb);
      }

      let targetIdx = -1;
      if (!isNaN(Number(photoParam))) {
        const idx = parseInt(photoParam, 10);
        if (idx >= 0 && idx < targetPool.length) {
          targetIdx = idx;
        }
      } else {
        const foundIdx = targetPool.findIndex(p => p.id === photoParam || p.filename === photoParam || p.filename === `${photoParam}.jpg`);
        if (foundIdx !== -1) {
          targetIdx = foundIdx;
        }
      }
      if (targetIdx !== -1) {
        requestAnimationFrame(() => {
          setActiveLoupeIndex(targetIdx);
        });
      }
    }
  }, [allPhotos, categories, computeInitialCategory]);

  const filmstripRef = useRef(null);
  const touchStartRef = useRef(null);
  const touchEndRef = useRef(null);
  const slideIntervalRef = useRef(null);

  // Photos filtered by the active category
  const categoryPhotos = useMemo(() => {
    if (selectedCategory === 'all-collections') {
      return allPhotos;
    }
    return allPhotos.filter(photo => photo.categorySlug === selectedCategory);
  }, [allPhotos, selectedCategory]);

  // Albums belonging to the currently active collection (or all albums when viewing All Collections)
  const currentCategoryAlbums = useMemo(() => {
    if (selectedCategory === 'all-collections') {
      return albums;
    }
    return albums.filter(alb => alb.collectionSlug === selectedCategory);
  }, [albums, selectedCategory]);

  // Derived counts per album within this collection
  const albumCounts = useMemo(() => {
    const counts = {};
    const sourcePhotos = selectedCategory === 'all-collections' ? allPhotos : categoryPhotos;
    for (const photo of sourcePhotos) {
      if (photo.albumSlug) {
        counts[photo.albumSlug] = (counts[photo.albumSlug] || 0) + 1;
      }
    }
    return counts;
  }, [allPhotos, categoryPhotos, selectedCategory]);

  // Hide empty albums from the public selector
  const visibleAlbums = useMemo(() => {
    return currentCategoryAlbums.filter(alb => (albumCounts[alb.slug] || 0) > 0);
  }, [currentCategoryAlbums, albumCounts]);

  // Photos filtered by both category and album
  const albumPhotos = useMemo(() => {
    if (selectedAlbum === 'all-images' || !selectedAlbum) {
      return categoryPhotos;
    }
    return categoryPhotos.filter(photo => photo.albumSlug === selectedAlbum);
  }, [categoryPhotos, selectedAlbum]);

  // Derived orientation counts for the active collection and album
  const orientationCounts = useMemo(() => {
    const all = albumPhotos.length;
    const landscape = albumPhotos.filter(p => p.orientation === 'landscape').length;
    const portrait = albumPhotos.filter(p => p.orientation === 'portrait').length;
    return { all, landscape, portrait };
  }, [albumPhotos]);

  // Filtered photos based on orientation
  const filteredPhotos = useMemo(() => {
    if (filter === 'landscape') return albumPhotos.filter(photo => photo.orientation === 'landscape');
    if (filter === 'portrait') return albumPhotos.filter(photo => photo.orientation === 'portrait');
    return albumPhotos;
  }, [albumPhotos, filter]);

  // Active collection metadata with dynamic album title and "Images" count
  const collectionMeta = useMemo(() => {
    const count = categoryPhotos.length;
    const countStr = `${count} ${count === 1 ? 'Image' : 'Images'}`;

    if (selectedCategory === 'all-collections') {
      return {
        eyebrow: 'Gallery · All Collections',
        title: 'All Collections',
        description: `${allPhotos.length} ${allPhotos.length === 1 ? 'Image' : 'Images'} • Complete visual archive across all categories`,
      };
    }

    const currentCat = categories.find(c => c.slug === selectedCategory);

    if (selectedCategory === 'summer-2026') {
      return {
        eyebrow: currentCat?.eyebrow || 'Adobe Lightroom Collection',
        title: currentCat?.name || 'Summer 2026',
        description: `${categoryPhotos.length} Photographs • Curated Web Album • 35mm & Digital`,
      };
    }

    // When an album is actively selected, display the album title as the primary heading
    if (selectedAlbum && selectedAlbum !== 'all-images') {
      const activeAlb = visibleAlbums.find(a => a.slug === selectedAlbum);
      const albCount = albumPhotos.length;
      const albCountStr = `${albCount} ${albCount === 1 ? 'Image' : 'Images'}`;
      if (activeAlb) {
        return {
          eyebrow: `${currentCat?.name || 'Collection'} · Album`,
          title: activeAlb.title,
          description: activeAlb.description
            ? `${albCountStr} • ${activeAlb.description}`
            : `${albCountStr} • ${currentCat?.description || 'Curated Album'}`,
        };
      }
    }

    return {
      eyebrow: currentCat?.eyebrow || 'Curated Collection',
      title: visibleAlbums.length > 0 ? `${currentCat?.name || 'Collection'} — All Albums` : (currentCat?.name || 'Collection'),
      description: currentCat?.description
        ? `${countStr} • ${currentCat.description}`
        : `${countStr} • Curated Collection`,
    };
  }, [selectedCategory, selectedAlbum, categories, visibleAlbums, categoryPhotos.length, albumPhotos.length, allPhotos.length]);

  // Switch category safely without stale indices, selecting default album
  const handleCategoryChange = useCallback((catSlug) => {
    if (catSlug === selectedCategory) return;
    const nextAlb = catSlug === '3d-prints' ? 'eddie-the-trooper' : 'all-images';
    setSelectedCategory(catSlug);
    setSelectedAlbum(nextAlb);
    setActiveLoupeIndex(null);
    setIsPlaying(false);
    setIsZoomed(false);
    updateUrl(catSlug, nextAlb);
  }, [selectedCategory, updateUrl]);

  // Switch album safely without stale indices (and switch category if clicked from All Collections)
  const handleAlbumChange = useCallback((albumSlug, albumCollectionSlug = null) => {
    const targetCategory = (selectedCategory === 'all-collections' && albumCollectionSlug)
      ? albumCollectionSlug
      : selectedCategory;

    if (albumSlug === selectedAlbum && targetCategory === selectedCategory) return;

    if (targetCategory !== selectedCategory) {
      setSelectedCategory(targetCategory);
    }
    setSelectedAlbum(albumSlug);
    setActiveLoupeIndex(null);
    setIsPlaying(false);
    setIsZoomed(false);
    updateUrl(targetCategory, albumSlug);
  }, [selectedAlbum, selectedCategory, updateUrl]);

  // Switch orientation filter safely without stale indices
  const handleFilterChange = useCallback((newFilter) => {
    if (newFilter === filter) return;
    setFilter(newFilter);
    setActiveLoupeIndex(null);
    setIsPlaying(false);
    setIsZoomed(false);
  }, [filter]);

  const isLoupeOpen = activeLoupeIndex !== null && activeLoupeIndex >= 0 && activeLoupeIndex < filteredPhotos.length;
  const currentPhoto = isLoupeOpen ? filteredPhotos[activeLoupeIndex] : null;

  // Handle Next / Prev in Loupe
  const handleNext = useCallback(() => {
    if (!filteredPhotos.length) return;
    setIsImageLoaded(false);
    setIsZoomed(false);
    setActiveLoupeIndex(prev => ((prev ?? 0) + 1) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    if (!filteredPhotos.length) return;
    setIsImageLoaded(false);
    setIsZoomed(false);
    setActiveLoupeIndex(prev => ((prev ?? 0) - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const handleClose = useCallback(() => {
    setActiveLoupeIndex(null);
    setIsPlaying(false);
    setIsZoomed(false);
  }, []);

  // Slideshow auto-advance
  useEffect(() => {
    if (isPlaying && isLoupeOpen) {
      slideIntervalRef.current = setInterval(() => {
        handleNext();
      }, 4000);
    } else {
      if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
    }
    return () => {
      if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
    };
  }, [isPlaying, isLoupeOpen, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    if (!isLoupeOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(prev => !prev);
      }
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      }
      if (e.key === 'z' || e.key === 'Z') {
        setIsZoomed(prev => !prev);
      }
      if (e.key === 't' || e.key === 'T') {
        setShowFilmstrip(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isLoupeOpen, handleClose, handleNext, handlePrev]);

  // Auto-scroll filmstrip to keep active item in view
  useEffect(() => {
    if (isLoupeOpen && filmstripRef.current && showFilmstrip) {
      const activeThumb = filmstripRef.current.querySelector(`[data-index="${activeLoupeIndex}"]`);
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeLoupeIndex, isLoupeOpen, showFilmstrip]);

  // Touch swipe support for mobile loupe
  const handleTouchStart = (e) => {
    touchEndRef.current = null;
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;
    const distance = touchStartRef.current - touchEndRef.current;
    if (distance > 50) handleNext();
    if (distance < -50) handlePrev();
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="w-full min-h-screen relative pb-20 pt-6">
      
      {/* 1. Gallery Navigation & Studio Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 border-b border-white/[0.08] pb-6 flex flex-col gap-6">
        
        {/* Unified Category & Album Navigation Panel */}
        <div className="rounded-2xl bg-zinc-950/60 border border-white/[0.08] p-4 sm:p-5 flex flex-col gap-5 backdrop-blur-sm">
          
          {/* Step 1: Category Selector */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold">
                1. Category
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                {visibleCategories.length} collections • {allPhotos.length} total images
              </span>
            </div>
            <div 
              role="tablist" 
              aria-label="Filter gallery by collection"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-wrap"
            >
              {/* Non-empty Category Tabs */}
              {visibleCategories.map(cat => {
                const isSelected = selectedCategory === cat.slug;
                const count = categoryCounts[cat.slug] || 0;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-mono rounded-xl transition-all duration-200 flex items-center gap-2.5 flex-shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-accent-purple/20 text-white border border-accent-purple/60 shadow-[0_0_20px_rgba(139,92,246,0.22)] font-semibold'
                        : 'bg-obsidian-950/90 text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full transition-colors ${
                      isSelected ? 'bg-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.9)]' : 'bg-zinc-600'
                    }`} />
                    <span>{cat.name}</span>
                    <span className={`px-1.5 py-0.5 text-[10px] rounded-md font-mono ${
                      isSelected ? 'bg-accent-purple/30 text-white' : 'bg-white/[0.06] text-zinc-400'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}

              {/* All collections Tab */}
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all-collections'}
                onClick={() => handleCategoryChange('all-collections')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-mono rounded-xl transition-all duration-200 flex items-center gap-2.5 flex-shrink-0 cursor-pointer ${
                  selectedCategory === 'all-collections'
                    ? 'bg-accent-purple/20 text-white border border-accent-purple/60 shadow-[0_0_20px_rgba(139,92,246,0.22)] font-semibold'
                    : 'bg-obsidian-950/90 text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <span className={`w-2 h-2 rounded-full transition-colors ${
                  selectedCategory === 'all-collections' ? 'bg-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.9)]' : 'bg-zinc-600'
                }`} />
                <span>All Collections</span>
                <span className={`px-1.5 py-0.5 text-[10px] rounded-md font-mono ${
                  selectedCategory === 'all-collections' ? 'bg-accent-purple/30 text-white' : 'bg-white/[0.06] text-zinc-400'
                }`}>
                  {allPhotos.length}
                </span>
              </button>
            </div>
          </div>

          {/* Step 2: Visual Album Cards (Rendered when active selection has published albums) */}
          {visibleAlbums.length > 0 && (
            <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold">
                  2. Select Album / Project
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  {visibleAlbums.length} {visibleAlbums.length === 1 ? 'album' : 'albums'} available
                </span>
              </div>
              <div 
                role="tablist"
                aria-label="Filter by album"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
              >
                {/* Published Album Cards */}
                {visibleAlbums.map(alb => {
                  const isSelected = selectedAlbum === alb.slug && selectedCategory !== 'all-collections';
                  const count = albumCounts[alb.slug] || 0;
                  const sourcePool = selectedCategory === 'all-collections' ? allPhotos : categoryPhotos;
                  const cover = alb.coverUrl || (sourcePool.find(p => p.albumSlug === alb.slug)?.thumb || sourcePool.find(p => p.albumSlug === alb.slug)?.src);

                  return (
                    <button
                      key={alb.slug}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleAlbumChange(alb.slug, alb.collectionSlug)}
                      className={`group p-2.5 rounded-xl transition-all duration-200 flex items-center gap-3.5 text-left cursor-pointer ${
                        isSelected
                          ? 'bg-accent-purple/20 text-white border border-accent-purple/60 shadow-[0_0_24px_rgba(139,92,246,0.2)]'
                          : 'bg-obsidian-950/90 text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      {cover ? (
                        <span className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden flex-shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                          isSelected ? 'border-accent-purple/60 shadow-md' : 'border-white/10'
                        } bg-black/60`}>
                          <Image
                            src={cover}
                            alt={alb.title}
                            fill
                            sizes="56px"
                            className="object-cover object-center"
                          />
                        </span>
                      ) : (
                        <span className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center border text-sm font-mono flex-shrink-0 ${
                          isSelected ? 'border-accent-purple/50 bg-accent-purple/20 text-accent-purple' : 'border-white/10 bg-white/5 text-zinc-400'
                        }`}>
                          #
                        </span>
                      )}
                      <div className="flex flex-col min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-semibold truncate ${
                            isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'
                          }`}>
                            {alb.title}
                          </span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-accent-purple flex-shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
                          )}
                        </div>
                        <span className={`text-[11px] font-mono mt-0.5 ${
                          isSelected ? 'text-accent-purple' : 'text-zinc-400'
                        }`}>
                          {count} {count === 1 ? 'image' : 'images'}
                        </span>
                      </div>
                    </button>
                  );
                })}

                {/* Show All in Category Card */}
                {selectedCategory !== 'all-collections' && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedAlbum === 'all-images'}
                    onClick={() => handleAlbumChange('all-images')}
                    className={`group p-2.5 rounded-xl transition-all duration-200 flex items-center gap-3.5 text-left cursor-pointer ${
                      selectedAlbum === 'all-images'
                        ? 'bg-accent-purple/20 text-white border border-accent-purple/60 shadow-[0_0_24px_rgba(139,92,246,0.2)]'
                        : 'bg-obsidian-950/90 text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center border transition-colors flex-shrink-0 ${
                      selectedAlbum === 'all-images' 
                        ? 'border-accent-purple/50 bg-accent-purple/25 text-white' 
                        : 'border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-zinc-200'
                    }`}>
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M4 4h7v7H4zm0 9h7v7H4zm9-9h7v7h-7zm0 9h7v7h-7z" />
                      </svg>
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm font-semibold truncate ${
                          selectedAlbum === 'all-images' ? 'text-white' : 'text-zinc-200 group-hover:text-white'
                        }`}>
                          All {categories.find(c => c.slug === selectedCategory)?.name || 'Images'}
                        </span>
                        {selectedAlbum === 'all-images' && (
                          <span className="w-2 h-2 rounded-full bg-accent-purple flex-shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
                        )}
                      </div>
                      <span className={`text-[11px] font-mono mt-0.5 ${
                        selectedAlbum === 'all-images' ? 'text-accent-purple' : 'text-zinc-400'
                      }`}>
                        {categoryPhotos.length} images total
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Active View Heading & Secondary View Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-1">
          
          {/* Left: Active Album / Collection Details */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
              <span className="text-[11px] md:text-xs font-mono tracking-[0.3em] text-accent-purple uppercase font-semibold">
                {collectionMeta.eyebrow}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white font-gothic">
              {collectionMeta.title}
            </h1>
            <p className="text-xs sm:text-sm font-mono text-zinc-400">
              {collectionMeta.description}
            </p>
          </div>

          {/* Right: Secondary View Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            
            {/* Orientation Filter Tabs */}
            <div className="flex items-center bg-obsidian-950/80 border border-white/[0.08] rounded-lg p-1">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  filter === 'all' 
                    ? 'bg-white/10 text-white font-medium shadow-sm' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                All ({orientationCounts.all})
              </button>
              <button
                onClick={() => handleFilterChange('landscape')}
                className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  filter === 'landscape' 
                    ? 'bg-white/10 text-white font-medium shadow-sm' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Landscape ({orientationCounts.landscape})
              </button>
              <button
                onClick={() => handleFilterChange('portrait')}
                className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  filter === 'portrait' 
                    ? 'bg-white/10 text-white font-medium shadow-sm' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Portrait ({orientationCounts.portrait})
              </button>
            </div>

            {/* Grid Column Selector (Desktop) */}
            <div className="hidden lg:flex items-center bg-obsidian-950/80 border border-white/[0.08] rounded-lg p-1">
              <button
                onClick={() => setGridCols(2)}
                title="2 Columns (Large)"
                className={`px-2.5 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  gridCols === 2 ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                2 Col
              </button>
              <button
                onClick={() => setGridCols(3)}
                title="3 Columns (Standard)"
                className={`px-2.5 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  gridCols === 3 ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                3 Col
              </button>
              <button
                onClick={() => setGridCols(4)}
                title="4 Columns (Compact)"
                className={`px-2.5 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                  gridCols === 4 ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                4 Col
              </button>
            </div>

            {/* Launch Slideshow / Loupe */}
            <button
              onClick={() => {
                if (filteredPhotos.length > 0) {
                  setActiveLoupeIndex(0);
                  setIsPlaying(true);
                }
              }}
              disabled={filteredPhotos.length === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-purple/15 hover:bg-accent-purple/25 text-accent-purple border border-accent-purple/30 hover:border-accent-purple/50 text-xs font-mono uppercase tracking-wider font-semibold transition-premium disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              title="Launch Fullscreen Slideshow"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <span>Slideshow</span>
            </button>

          </div>
        </div>

      </div>

      {/* 2. Photo Grid Arena */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPhotos.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center border border-white/[0.08] rounded-2xl bg-obsidian-950/60 p-8 my-8">
            <p className="text-zinc-400 font-mono text-sm">
              No images found with the selected filter.
            </p>
            {filter !== 'all' && (
              <button
                onClick={() => handleFilterChange('all')}
                className="mt-4 px-4 py-2 text-xs font-mono rounded bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                Reset orientation to All
              </button>
            )}
          </div>
        ) : (
          <div 
            className={`grid gap-4 sm:gap-6 ${
              gridCols === 2 
                ? 'grid-cols-1 md:grid-cols-2' 
                : gridCols === 4 
                  ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.src || `${photo.albumSlug || photo.categorySlug || 'gallery'}-${photo.id || photo.filename}`}
                onClick={() => setActiveLoupeIndex(index)}
                className="group relative rounded-xl overflow-hidden bg-obsidian-950/70 border border-white/[0.08] hover:border-accent-purple/50 shadow-lg hover:shadow-[0_0_30px_rgba(139,92,246,0.18)] transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Image Container with Aspect Ratio */}
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-zinc-950">
                  <Image
                    src={photo.src}
                    alt={`Photograph ${photo.filename}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Hover Zoom Icon & Metadata Tag */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-obsidian-950/80 backdrop-blur-md border border-white/10 rounded-full p-2 text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                  </div>

                  <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] font-mono tracking-widest uppercase bg-obsidian-950/90 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded text-zinc-300">
                      {photo.orientation} &bull; {photo.width}x{photo.height}
                    </span>
                  </div>
                </div>

                {/* Bottom Caption Strip */}
                <div className="px-4 py-2.5 bg-obsidian-950/90 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-300 font-medium tracking-wide">
                    {photo.filename}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Lightroom Loupe (Full-Screen Studio Lightbox) */}
      {isLoupeOpen && currentPhoto && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-[100] bg-[#070709]/98 backdrop-blur-2xl flex flex-col justify-between select-none animate-fade-in"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          
          {/* Loupe Top Bar */}
          <div className="w-full flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/[0.08] bg-obsidian-950/60 backdrop-blur-md z-20">
            
            {/* Left: Photo Title & EXIF */}
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-mono font-semibold text-white tracking-wider">
                {currentPhoto.filename}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                {currentPhoto.width} &times; {currentPhoto.height} &bull; {currentPhoto.orientation}
              </span>
            </div>

            {/* Middle: Index Counter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-zinc-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full tracking-widest">
                {String(activeLoupeIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
              </span>
            </div>

            {/* Right: Studio Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              {/* Slideshow Play / Pause */}
              <button
                onClick={() => setIsPlaying(prev => !prev)}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isPlaying 
                    ? 'bg-accent-purple/20 border-accent-purple text-accent-purple' 
                    : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
                title={isPlaying ? "Pause Slideshow (Space)" : "Play Slideshow (Space)"}
                aria-label="Toggle Slideshow"
              >
                {isPlaying ? (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </button>

              {/* Zoom 1:1 Toggle */}
              <button
                onClick={() => setIsZoomed(prev => !prev)}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isZoomed 
                    ? 'bg-white/20 border-white text-white' 
                    : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
                title="Toggle Zoom (Z)"
                aria-label="Toggle Zoom"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
              </button>

              {/* Filmstrip Toggle */}
              <button
                onClick={() => setShowFilmstrip(prev => !prev)}
                className={`hidden md:block p-2 rounded-lg border transition-colors cursor-pointer ${
                  showFilmstrip 
                    ? 'bg-white/10 border-white/20 text-white' 
                    : 'bg-white/5 border-white/10 text-zinc-500 hover:text-zinc-300'
                }`}
                title="Toggle Filmstrip (T)"
                aria-label="Toggle Filmstrip"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Fullscreen Toggle */}
              <button
                onClick={toggleFullscreen}
                className="hidden sm:block p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Fullscreen Mode (F)"
                aria-label="Fullscreen Mode"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                title="Close (ESC)"
                aria-label="Close"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

            </div>
          </div>

          {/* Main Loupe Viewing Stage */}
          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden">
            
            {/* Left Nav Button / Hotspot */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-obsidian-950/70 border border-white/10 hover:border-accent-purple/50 text-zinc-300 hover:text-white flex items-center justify-center backdrop-blur-md transition-premium hover:scale-110 shadow-xl cursor-pointer"
              aria-label="Previous photograph (Arrow Left)"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Nav Button / Hotspot */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-obsidian-950/70 border border-white/10 hover:border-accent-purple/50 text-zinc-300 hover:text-white flex items-center justify-center backdrop-blur-md transition-premium hover:scale-110 shadow-xl cursor-pointer"
              aria-label="Next photograph (Arrow Right)"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Large Image Stage */}
            <div 
              className={`relative flex items-center justify-center max-w-full max-h-full transition-all duration-300 ${
                isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(prev => !prev)}
            >
              <div className="relative max-w-[90vw] max-h-[72vh] md:max-h-[76vh] flex items-center justify-center">
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.filename}
                  width={currentPhoto.width}
                  height={currentPhoto.height}
                  priority
                  onLoad={() => setIsImageLoaded(true)}
                  className={`max-w-full max-h-[72vh] md:max-h-[76vh] w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/[0.08] transition-opacity duration-300 ${
                    isImageLoaded ? 'opacity-100' : 'opacity-30'
                  }`}
                />
              </div>
            </div>

          </div>

          {/* 4. Lightroom Bottom Filmstrip */}
          {showFilmstrip && (
            <div 
              ref={filmstripRef}
              className="w-full h-20 sm:h-24 bg-obsidian-950/90 border-t border-white/[0.08] backdrop-blur-xl px-4 py-2 flex items-center gap-2.5 overflow-x-auto scrollbar-thin scrollbar-thumb-white/20 z-20"
            >
              {filteredPhotos.map((thumbPhoto, tIdx) => {
                const isActive = tIdx === activeLoupeIndex;
                return (
                  <button
                    key={thumbPhoto.src || `${thumbPhoto.albumSlug || thumbPhoto.categorySlug || 'gallery'}-${thumbPhoto.id || thumbPhoto.filename}`}
                    data-index={tIdx}
                    onClick={() => {
                      setIsImageLoaded(false);
                      setIsZoomed(false);
                      setActiveLoupeIndex(tIdx);
                    }}
                    className={`relative flex-shrink-0 h-14 sm:h-16 aspect-[3/2] rounded overflow-hidden border transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'border-accent-purple ring-2 ring-accent-purple/40 scale-105 opacity-100 z-10' 
                        : 'border-white/10 opacity-50 hover:opacity-90 hover:border-white/30'
                    }`}
                    aria-label={`Jump to ${thumbPhoto.filename}`}
                  >
                    <Image
                      src={thumbPhoto.src}
                      alt={thumbPhoto.filename}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
