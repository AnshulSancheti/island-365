// A made-up year for the preview. Always shown as simulated.
import { PLOTS, dateOf, rng } from './layout.js';
export function simulate(seed = 8) {
  const r = rng(seed), out = [];
  const quiet = [[40, 45], [96, 112], [205, 210], [283, 296]];
  for (const { day } of PLOTS) {
    const wk = dateOf(day).getUTCDay(), end = wk === 0 || wk === 6, lull = quiet.some(([a, b]) => day >= a && day <= b);
    if (r() < (lull ? .82 : .13)) { out.push('wild'); continue; }
    const w = end ? [1.2, .8, 1, 2, 3.4, 2.4] : [4, 3, 1.4, 1.5, 1, .7]; let p = r() * w.reduce((a, b) => a + b), kind = 0; while ((p -= w[kind]) > 0) kind++;
    const s = r(), late = day / 365 * .14; out.push({ kind, size: s < .4 - late ? 1 : s < .8 - late ? 2 : 3 });
  }
  return out;
}
