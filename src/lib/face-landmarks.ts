/**
 * MediaPipe Face Mesh 468-landmark indices used by GlamTry renderers.
 * Reference: https://developers.google.com/mediapipe/solutions/vision/face_landmarker
 */

// ── Lips ──────────────────────────────────────────────────────────────────────

/**
 * Outer lip contour (upper arch + lower arch, closed loop)
 * Trace: left corner → upper arch → right corner → lower arch → back
 */
export const LIP_OUTER = [
  61, 185, 40, 39, 37, 0, 267, 269, 270, 409,
  291, 375, 321, 405, 314, 17, 84, 181, 91, 146,
] as const;

/**
 * Inner lip contour (mouth opening boundary)
 */
export const LIP_INNER = [
  78, 191, 80, 81, 82, 13, 312, 311, 310, 415,
  308, 324, 318, 402, 317, 14, 87, 178, 88, 95,
] as const;

// ── Eyes ──────────────────────────────────────────────────────────────────────

/** Left eye outer corner */
export const L_EYE_OUTER = 33;
/** Left eye inner corner */
export const L_EYE_INNER = 133;
/** Left eye top center */
export const L_EYE_TOP = 159;
/** Left eye bottom center */
export const L_EYE_BOTTOM = 145;

/** Right eye outer corner */
export const R_EYE_OUTER = 263;
/** Right eye inner corner */
export const R_EYE_INNER = 362;
/** Right eye top center */
export const R_EYE_TOP = 386;
/** Right eye bottom center */
export const R_EYE_BOTTOM = 374;

/** Nose bridge (between eyes, for frame centering) */
export const NOSE_BRIDGE = 168;
/** Nose tip */
export const NOSE_TIP = 4;

/** Left eyebrow outer */
export const L_BROW_OUTER = 70;
/** Right eyebrow outer */
export const R_BROW_OUTER = 300;

// ── Ears / Face Oval ──────────────────────────────────────────────────────────

/** Approximate left ear / upper cheek area */
export const L_EAR_AREA = 234;
/** Approximate right ear / upper cheek area */
export const R_EAR_AREA = 454;

/** Left jaw / lower cheek (for earlobe offset) */
export const L_JAW = 172;
/** Right jaw / lower cheek */
export const R_JAW = 397;

/** Face top center (forehead) */
export const FOREHEAD_TOP = 10;

// ── Geometry helpers ──────────────────────────────────────────────────────────

export interface Point2D {
  x: number;
  y: number;
}

/** Convert a normalized landmark to canvas pixel coordinates */
export function toPixel(
  lm: { x: number; y: number },
  w: number,
  h: number
): Point2D {
  return { x: lm.x * w, y: lm.y * h };
}

/** Euclidean distance between two pixel points */
export function dist(a: Point2D, b: Point2D): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** Midpoint of two points */
export function midpoint(a: Point2D, b: Point2D): Point2D {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/** Angle from point a to point b in radians */
export function angleTo(a: Point2D, b: Point2D): number {
  return Math.atan2(b.y - a.y, b.x - a.x);
}

/** Parse "#RRGGBB" hex string to {r, g, b} */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}
