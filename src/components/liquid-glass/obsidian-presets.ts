import type { GlassOptics } from './glass-layer';

/**
 * Obsidian Noir optics presets for vonporat.com.
 * Palette:
 * - Obsidian foundations: #08090b / #111318 / #14161a
 * - Primary accent (orchid purple): #e062b5
 * - Secondary accent (electric cyan): #6de7e4
 * - Bone highlight: #f2f1ed
 */

const OBSIDIAN_CARD_BASE: GlassOptics = {
  bendMode: 'radial',
  tintColor: '#0f1117',
  borderWidth: 0.9,
  outlineColor: '#050608',
  outlineAlpha: 0.35,
  outlineWidth: 0.5,
  frostMix: 0.92,
  frostEdge: 1,
  saturation: 1.25,
  refraction: 0.95,
  bendDepth: 0.65,
  bendCurve: 10,
  dispersion: 0.06,
  magnify: 0,
  light: 0.35,
  cursorLight: true,
  shadow: 0,
};

export const OBSIDIAN_CARD_OPTICS: Record<'purple' | 'cyan', GlassOptics> = {
  purple: {
    ...OBSIDIAN_CARD_BASE,
    borderColor: '#e062b5',
    borderAlpha: 0.24,
    dark: {
      tintColor: '#0f1117',
      tint: 0.68,
      borderColor: '#e062b5',
      borderAlpha: 0.24,
      outlineColor: '#050608',
      outlineAlpha: 0.4,
    },
  },
  cyan: {
    ...OBSIDIAN_CARD_BASE,
    borderColor: '#6de7e4',
    borderAlpha: 0.24,
    dark: {
      tintColor: '#0f1117',
      tint: 0.68,
      borderColor: '#6de7e4',
      borderAlpha: 0.24,
      outlineColor: '#050608',
      outlineAlpha: 0.4,
    },
  },
};

export const OBSIDIAN_NAV_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  tintColor: '#0b0d12',
  borderColor: '#f2f1ed',
  borderAlpha: 0.16,
  borderWidth: 0.85,
  outlineColor: '#050608',
  outlineAlpha: 0.45,
  outlineWidth: 0.5,
  frostMix: 0.88,
  frostEdge: 0.85,
  saturation: 1.3,
  refraction: 1.4,
  bendDepth: 0.26,
  dispersion: 0.12,
  light: 0.45,
  cursorLight: true,
  shadow: 0,
  dark: {
    tintColor: '#0b0d12',
    tint: 0.72,
    borderColor: '#f2f1ed',
    borderAlpha: 0.16,
    outlineColor: '#050608',
    outlineAlpha: 0.45,
  },
};

export const OBSIDIAN_CTA_OPTICS: Record<'primary' | 'secondary', GlassOptics> = {
  primary: {
    bendMode: 'edge',
    tintColor: '#15121d',
    borderColor: '#6de7e4',
    borderAlpha: 0.34,
    borderWidth: 1,
    outlineColor: '#050608',
    outlineAlpha: 0.4,
    outlineWidth: 0.5,
    frostMix: 0.7,
    saturation: 1.35,
    refraction: 1.15,
    dispersion: 0.14,
    light: 0.55,
    cursorLight: true,
    shadow: 0,
    dark: {
      tintColor: '#15121d',
      tint: 0.58,
      borderColor: '#6de7e4',
      borderAlpha: 0.34,
      outlineColor: '#050608',
      outlineAlpha: 0.4,
    },
  },
  secondary: {
    bendMode: 'edge',
    tintColor: '#0e1015',
    borderColor: '#e062b5',
    borderAlpha: 0.28,
    borderWidth: 0.9,
    outlineColor: '#050608',
    outlineAlpha: 0.4,
    outlineWidth: 0.5,
    frostMix: 0.78,
    saturation: 1.25,
    refraction: 1.0,
    dispersion: 0.1,
    light: 0.42,
    cursorLight: true,
    shadow: 0,
    dark: {
      tintColor: '#0e1015',
      tint: 0.66,
      borderColor: '#e062b5',
      borderAlpha: 0.28,
      outlineColor: '#050608',
      outlineAlpha: 0.4,
    },
  },
};
