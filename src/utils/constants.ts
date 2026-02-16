// SVG viewBox
export const VIEW_SIZE = 600;
export const CENTER = VIEW_SIZE / 2; // 300

// Ring radii
export const RINGS = {
  L1: { inner: 60, outer: 130 },
  L2: { inner: 135, outer: 220 },
  L3: { inner: 225, outer: 295 },
} as const;

// Animation
export const FOCUS_SCALE = 1.08;
export const TICK_MIN_INTERVAL_MS = 90;
export const TAP_MAX_DISTANCE = 10;
export const TAP_MAX_DURATION = 300;

// Breakpoint
export const BP_DESKTOP = 769;
