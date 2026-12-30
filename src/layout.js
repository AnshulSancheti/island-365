// The island as a year: 12 wedges clockwise from the north, one plot per day.
// Angles run clockwise from north: x = r sin a, z = -r cos a.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const START = Date.UTC(2027, 0, 1);
export const WEDGE = Math.PI / 6;
export const DEPTH = 1.15;
// One unit is 20 metres. [radius, plots across]. The first seven rings hold 28 days; the rest sit on a cape.
export const RINGS = [[4.8, 2], [5.95, 3], [7.1, 3], [8.85, 4], [10, 5], [11.15, 5], [12.9, 6]];
export const ROADS = [3.87, 7.975, 12.025], ROAD = .14, WALK = .21, LAMP_GAP = .9;
export const CAPE = 14.05;
const AVENUE = .36;

// The island is one gentle hill, 13 metres up at the square.
export function hill(r) { const t = Math.min(1, Math.max(0, (r - 3.7) / 10.4)), s = t * t * (3 - 2 * t); return .80 - .64 * (t * .6 + s * .4); }

export const PLOTS = [];
for (let m = 0, day = 0; m < 12; m++) {
  const from = m * WEDGE;
  const rows = [...RINGS];
  const extra = LENGTHS[m] - 28;
  if (extra) rows.push([CAPE, extra, true]);
  let d = 1;
  rows.forEach(([r, n, cape], ring) => {
    const a0 = cape ? from + WEDGE / 2 - n * .53 / r : from + AVENUE / r;
    const a1 = cape ? from + WEDGE / 2 + n * .53 / r : from + WEDGE - AVENUE / r;
    for (let i = 0; i < n; i++, d++, day++) {
      const s = (a1 - a0) / n, a = a1 - s * (i + .5); // left to right, seen from the coast
      PLOTS.push({ day, m, d, ring, r, y: hill(r - DEPTH / 2) + .012, a, half: s / 2, x: r * Math.sin(a), z: -r * Math.cos(a), width: s * r });
    }
  });
}

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export function coast(a) {
  a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const m = Math.floor(a / WEDGE) % 12, off = Math.abs(a - (m + .5) * WEDGE), extra = LENGTHS[m] - 28;
  const half = extra ? (extra * .53 + .36) / CAPE : 0;
  const bump = extra ? 1.05 * (1 - smooth(half, half + .085, off)) : 0;
  return 14.3 + bump + .13 * Math.sin(5 * a + 1) + .09 * Math.sin(11 * a + 4) + .05 * Math.sin(23 * a);
}

// Height of the open ground: hill, then beach, then sea bed.
export function ground(r, a) { const d = r - coast(a); const h = hill(r); if (d < -.35) return h; if (d < .25) { const t = (d + .35) / .6; return h + (.085 - h) * t * t * (3 - 2 * t); } return .085 - (d - .25) * .115; }

export function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export const dateOf = day => new Date(START + day * 864e5);
