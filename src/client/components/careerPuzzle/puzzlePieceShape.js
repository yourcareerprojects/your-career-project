/**
 * Jigsaw silhouettes for the "Aus deinem Profil" run on PuzzlePATH.
 *
 * Pieces stack downward. A bottom knob is the same curve as the next piece's
 * top socket, so the tab of one piece seats in the piece below. Side knobs
 * are decorative: nothing sits beside a piece, so their direction only has
 * to stay stable for a given step.
 */

/** Vertical tab depth. Shared by every piece so neighbours actually mate. */
export const PROFILE_TAB = 28;

/** Side-knob depth. Shallower than the locking tab. */
export const PROFILE_SIDE_TAB = 18;

/** Clearance so title and buttons stay out of a top socket or bottom knob. */
export const PROFILE_TAB_PAD = Math.round(PROFILE_TAB * 1.15) + 18;

/** Clearance so text stays out of an inward side socket. */
export const PROFILE_SIDE_PAD = Math.round(PROFILE_SIDE_TAB * 1.15) + 14;

/** Canvas inset so outward side knobs are not clipped. */
export const PROFILE_SIDE_GUTTER = Math.round(PROFILE_SIDE_TAB * 1.15) + 10;

function hashSeed(value) {
  let h = 2166136261;
  const s = String(value || '');
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Stable left/right facing for one profile step.
 * +1 carves a socket into the body, -1 bulges a knob outward.
 * @param {string} seed
 * @returns {{ leftDir: 1|-1, rightDir: 1|-1 }}
 */
export function profileSideDirs(seed) {
  const h = hashSeed(seed);
  return {
    leftDir: h & 1 ? 1 : -1,
    rightDir: h & 2 ? 1 : -1,
  };
}

/**
 * SVG path for one profile piece. `w`/`h` are the body box the text sits in.
 * A top socket dips into that box; a bottom knob hangs below it.
 * @param {number} w
 * @param {number} h
 * @param {{
 *   tab?: number,
 *   sideTab?: number,
 *   topSocket?: boolean,
 *   bottomKnob?: boolean,
 *   leftDir?: number,
 *   rightDir?: number,
 * }} shape
 */
export function buildProfilePuzzlePath(w, h, shape) {
  const t = shape.tab ?? PROFILE_TAB;
  const ts = shape.sideTab ?? PROFILE_SIDE_TAB;
  const { topSocket, bottomKnob, leftDir, rightDir } = shape;
  const midX = w / 2;
  const midY = h / 2;
  const r = (v) => Math.round(v * 100) / 100;

  // Width is independent of the plunge so the tab reads as a plug, not a nub.
  const neck = 1.15 * t;
  const head = 1.65 * t;
  const flare = 0.4 * t;
  const a1 = 0.12 * t;
  const a2 = 0.45 * t;
  const a3 = 0.72 * t;
  const a4 = 1.0 * t;
  const a5 = 1.15 * t;

  // Keep side knobs out of the vertical lock so a short step still seats.
  const topLimit = topSocket ? a5 + 4 : 2;
  const bottomLimit = bottomKnob ? a5 + 4 : 2;
  const sideRoom = Math.min(h / 2 - topLimit, h / 2 - bottomLimit);
  const te = Math.min(ts, Math.max(0, sideRoom / 1.65));
  const sneck = 1.15 * te;
  const shead = 1.65 * te;
  const sflare = 0.4 * te;
  const b1 = 0.12 * te;
  const b2 = 0.45 * te;
  const b3 = 0.72 * te;
  const b4 = 1.0 * te;
  const b5 = 1.15 * te;

  const parts = ['M 0 0'];

  if (topSocket) {
    parts.push(`L ${r(midX - neck)} 0`);
    parts.push(`C ${r(midX - neck - flare)} ${r(a1)}, ${r(midX - head)} ${r(a2)}, ${r(midX - head)} ${r(a3)}`);
    parts.push(`C ${r(midX - head)} ${r(a4)}, ${r(midX - neck)} ${r(a5)}, ${r(midX)} ${r(a5)}`);
    parts.push(`C ${r(midX + neck)} ${r(a5)}, ${r(midX + head)} ${r(a4)}, ${r(midX + head)} ${r(a3)}`);
    parts.push(`C ${r(midX + head)} ${r(a2)}, ${r(midX + neck + flare)} ${r(a1)}, ${r(midX + neck)} 0`);
  }
  parts.push(`L ${r(w)} 0`);

  if (rightDir && te >= 1) {
    const d = rightDir;
    parts.push(`L ${r(w)} ${r(midY - sneck)}`);
    parts.push(`C ${r(w + d * b1)} ${r(midY - sneck - sflare)}, ${r(w + d * b2)} ${r(midY - shead)}, ${r(w + d * b3)} ${r(midY - shead)}`);
    parts.push(`C ${r(w + d * b4)} ${r(midY - shead)}, ${r(w + d * b5)} ${r(midY - sneck)}, ${r(w + d * b5)} ${r(midY)}`);
    parts.push(`C ${r(w + d * b5)} ${r(midY + sneck)}, ${r(w + d * b4)} ${r(midY + shead)}, ${r(w + d * b3)} ${r(midY + shead)}`);
    parts.push(`C ${r(w + d * b2)} ${r(midY + shead)}, ${r(w + d * b1)} ${r(midY + sneck + sflare)}, ${r(w)} ${r(midY + sneck)}`);
  }
  parts.push(`L ${r(w)} ${r(h)}`);

  if (bottomKnob) {
    parts.push(`L ${r(midX + neck)} ${r(h)}`);
    parts.push(`C ${r(midX + neck + flare)} ${r(h + a1)}, ${r(midX + head)} ${r(h + a2)}, ${r(midX + head)} ${r(h + a3)}`);
    parts.push(`C ${r(midX + head)} ${r(h + a4)}, ${r(midX + neck)} ${r(h + a5)}, ${r(midX)} ${r(h + a5)}`);
    parts.push(`C ${r(midX - neck)} ${r(h + a5)}, ${r(midX - head)} ${r(h + a4)}, ${r(midX - head)} ${r(h + a3)}`);
    parts.push(`C ${r(midX - head)} ${r(h + a2)}, ${r(midX - neck - flare)} ${r(h + a1)}, ${r(midX - neck)} ${r(h)}`);
  }
  parts.push(`L 0 ${r(h)}`);

  if (leftDir && te >= 1) {
    const d = leftDir;
    parts.push(`L 0 ${r(midY + sneck)}`);
    parts.push(`C ${r(d * b1)} ${r(midY + sneck + sflare)}, ${r(d * b2)} ${r(midY + shead)}, ${r(d * b3)} ${r(midY + shead)}`);
    parts.push(`C ${r(d * b4)} ${r(midY + shead)}, ${r(d * b5)} ${r(midY + sneck)}, ${r(d * b5)} ${r(midY)}`);
    parts.push(`C ${r(d * b5)} ${r(midY - sneck)}, ${r(d * b4)} ${r(midY - shead)}, ${r(d * b3)} ${r(midY - shead)}`);
    parts.push(`C ${r(d * b2)} ${r(midY - shead)}, ${r(d * b1)} ${r(midY - sneck - sflare)}, 0 ${r(midY - sneck)}`);
  }
  parts.push('L 0 0');
  parts.push('Z');

  return parts.join(' ');
}

/** How far a bottom knob hangs past the body, matching the socket depth. */
export function profileKnobOverhang(tab = PROFILE_TAB) {
  return Math.ceil(tab * 1.4);
}
