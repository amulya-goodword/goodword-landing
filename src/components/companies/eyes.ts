// The two o's in "Good". Everybody on the company page looks at you through them.
// "pu" moves with the cursor (see Eyes.astro), "eye" blinks. n1 and y1 are the two sides of the switch in the opening.
export const INK = '#1b1916', GOLD = '#d4a442', CANVAS = '#faf7f2', WHITE = '#fff';

interface Eyes { r?: number; ring?: string; soft?: boolean; eye?: string; pupil?: string; sleepy?: boolean }

export function eyes(x: number, y: number, { r = 33, ring = INK, soft = false, eye = WHITE, pupil = INK, sleepy = true }: Eyes = {}) {
  const at = [x - r * 0.94, x + r * 0.94].map((n) => +n.toFixed(1));
  const n = (v: number) => +v.toFixed(1);
  return `<g fill="${ring}"${soft ? ' opacity=".24"' : ''}>${at.map((cx) => `<circle cx="${cx}" cy="${y}" r="${r}"/>`).join('')}</g>`
    + at.map((cx) => `<g class="eye"><circle cx="${cx}" cy="${y}" r="${n(r * 0.6)}" fill="${eye}"/><circle class="pu" cx="${cx}" cy="${y}" r="${n(r * 0.3)}" fill="${pupil}"/></g>`
      + (sleepy ? `<path class="n1" d="M${n(cx - r * 0.8)} ${y + 2}a${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${n(r * 1.6)} 0Z" fill="${ring}"/>` : '')).join('');
}

export const smile = (x: number, y: number, w = 22, c = INK, cls = '') =>
  `<path${cls} d="M${x - w} ${y}q${w} ${w} ${2 * w} 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;

export const mouth = (x: number, y: number, w = 22, c = INK) =>
  `<path class="n1" d="M${x - w * 0.7} ${y + 4}h${w * 1.4}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` + smile(x, y, w, c, ' class="y1"');
