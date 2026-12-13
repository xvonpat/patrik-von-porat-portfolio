/** Homepage sculpture settings and preview aliases. */
export const CONTOUR_FLOW_SETTINGS = {
  id: 'contour-flow',
  label: 'Contour Flow (River Valley Survey)',

  /** Terrain evaluated on the GPU: a meandering river valley between rolling hills */
  terrain: {
    width: 110,
    depth: 110,
    offset: [8, -22],          // Plane centre (x, z)
    segmentsDesktop: 520,
    segmentsMobile: 260,
    course: [4, -0.36],               // River x at z = 0, and how far it drifts right per unit into the distance
    river: [4.5, 0.11, 1.8, 0.27],    // amplitude/frequency of two meander terms
    valley: [6.5, 2.2, 2.4, 1.8],     // valley half-width, valley height, channel half-width, channel depth
    hills: [4.2, 0.045, 0.12],        // amplitude, base frequency, ridge sharpness
  },

  /** Hair-thin elevation lines */
  lines: {
    spacing: 0.07,             // Height between contours (smaller = denser)
    width: 1.05,               // Line width in pixels
    light: [-0.55, 0.62, 0.55],
  },

  palette: {
    teal: '#1b5c63',
    cyan: '#5ee6e6',
    rose: '#e8607e',
    surface: '#020506',
  },

  camera: {
    fovDesktop: 40,
    fovMobile: 48,
    positionDesktop: [5, 12, 20],
    targetDesktop: [9, 0, -14],
    positionMobile: [2, 26, 26],
    targetMobile: [4, 0, -6],
    fog: [20, 85],             // Fade to black between these camera distances
    parallax: [1.2, 0.6],
  },

  motion: {
    drift: 0.12,               // Contours per second flowing downhill
    pulseSpeed: 0.035,         // A soft brightening wave travelling along the valley
    pulseLength: 46,
    pulseStrength: 0.55,
    breathSpeed: 0.45,
    breathAmount: 0.025,
  },

  rendering: {
    maxPixelRatioDesktop: 2.0,
    maxPixelRatioMobile: 1.5,
    desktopFps: 60,
    mobileFps: 30,
  },
};

/** Harmonic Nexus: 3D Cymatic Strings & Attractor Field unifying Music, Visual Art, and Systems. */
export const HARMONIC_NEXUS_SETTINGS = {
  id: 'harmonic-nexus',
  label: 'Harmonic Nexus (3D Cymatic Strings & Attractor)',

  cameraFraming: {
    mode: 'front-facing',
    fovDesktop: 38,
    fovMobile: 44,
    positionDesktop: [0, 0, 10.0],
    targetDesktop: [0, 0, 0],
    positionMobile: [0, 0, 10.8],
    targetMobile: [0, 0, 0],
    nexusCenterDesktop: [2.48, 0.08, 0],
    nexusCenterMobile: [0.0, -0.58, 0],
  },

  nexusGeometry: {
    seed: 4099,
    scaleDesktop: 1.0,
    scaleMobile: 0.72,
    coreRadius: 1.12,
    haloRadius: 3.85,
    strandCountDesktop: 76,
    strandCountMobile: 44,
    particleCountDesktop: 6800,
    particleCountMobile: 3400,
  },

  palette: {
    electricCyan: '#00f0ff',
    obsidianViolet: '#a855f7',
    vividPink: '#f43f5e',
    highlightWhite: '#f0fdfa',
    voidColor: '#040609',
  },

  parallaxStrength: {
    hoverPositionX: 0.42,
    hoverPositionY: 0.24,
    hoverTargetX: 0.18,
    hoverTargetY: 0.12,
    dampingSpeed: 3.8,
    dragSensitivity: 0.0014,
    maxYaw: 0.22,
    maxPitchUp: 0.14,
    maxPitchDown: 0.14,
    inertiaDamping: 3.6,
    returnDelayMs: 2000,
    returnSpeed: 1.6,
  },

  rendering: {
    maxPixelRatioDesktop: 2.0,
    maxPixelRatioMobile: 1.5,
    mobileFps: 30,
  },
};

export const OBSIDIAN_SHARD_SETTINGS = {
  id: 'obsidian-shard',
  label: 'Obsidian Shard (Volcanic Glass)',

  shard: {
    seed: 7,
    width: [0.62, 1.0],         // Distance from the axis to each side face
    flatten: 0.42,              // How much thinner the blade is front to back
    lean: [0.26, 0.48],         // How strongly every other side face leans in towards the tip
    tip: 2.9,
    base: 1.55,
    boundingRadius: 3.0,
    tilt: [0.18, 0.5, 0.3],     // Resting pose (radians)
    centreDesktop: [1.85, 0.25, 0],
    centreMobile: [0.35, -0.9, 0],
  },

  glass: {
    ripple: 0.15,               // Depth of the conchoidal ripples
    rippleFrequency: 11,
    absorption: 2.8,            // Higher = blacker glass, light only through thin edges
    edgeHighlight: 0.85,
  },

  palette: {
    violet: '#a855f7',
    cyan: '#00f0ff',
    bone: '#efe6d8',
  },

  lights: {
    key: 10,
    violet: 8,
    cyan: 7,
    exposure: 1.0,
    keyDir: [-0.25, 0.7, 0.6],
    keyReach: [0.6, 0.3],       // How far the mouse carries the key light
    lampReach: 0.2,
  },

  camera: {
    fovDesktop: 34,
    fovMobile: 42,
    distanceDesktop: 7.6,
    distanceMobile: 12.5,
    parallax: [0.25, 0.15],
  },

  motion: {
    turnSpeed: 0.05,            // Radians per second
    pointerTurn: 0.22,
    pointerTilt: 0.1,
    pointerEase: 2.5,
  },

  rendering: {
    maxPixelRatioDesktop: 1.5,
    maxPixelRatioMobile: 1.25,
    samplesDesktop: 2,          // Anti-aliasing: samples per pixel side
    samplesMobile: 1,
    desktopFps: 60,
    mobileFps: 30,
  },
};

export const SCULPTURE_THEMES = {
  'the-unfinished': { id: 'the-unfinished', exhibit: true },
  'the-butcher': { id: 'the-butcher', exhibit: true },
  'obsidian-monolith': { id: 'obsidian-monolith', exhibit: true },
  'obsidian-shard': OBSIDIAN_SHARD_SETTINGS,
  'harmonic-nexus': HARMONIC_NEXUS_SETTINGS,
  'contour-flow': CONTOUR_FLOW_SETTINGS,
};

export function getSculptureSettings(themeName) {
  if (!themeName) return HARMONIC_NEXUS_SETTINGS;
  const key = String(themeName).toLowerCase().trim();
  if (key === 'unfinished') return SCULPTURE_THEMES['the-unfinished'];
  if (key === 'butcher') return SCULPTURE_THEMES['the-butcher'];
  if (key === 'monolith') return SCULPTURE_THEMES['obsidian-monolith'];
  if (key === 'nexus' || key === 'harmonic' || key === 'harmonic-nexus' || key === 'e') {
    return HARMONIC_NEXUS_SETTINGS;
  }
  if (key === 'obsidian' || key === 'shard' || key === 'obsidian-shard') {
    return OBSIDIAN_SHARD_SETTINGS;
  }
  if (key === 'flow' || key === 'contour-flow' || key === 'b') {
    return CONTOUR_FLOW_SETTINGS;
  }
  return Object.hasOwn(SCULPTURE_THEMES, key) ? SCULPTURE_THEMES[key] : HARMONIC_NEXUS_SETTINGS;
}

/** Default active settings (Harmonic Nexus) */
export const SCULPTURE_SETTINGS = HARMONIC_NEXUS_SETTINGS;

