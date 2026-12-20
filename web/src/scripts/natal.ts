// Result of the free natal chart page: wheel, positions, aspects and a short reading. Built with DOM nodes only.
import { SIGN_GLYPHS } from './zodiac';
import { wheelSvg } from './wheel';
import { fill } from '../i18n/fill';

export interface FullChart {
  timeKnown: boolean;
  planets: { id: string; lon: number; signIndex: number; deg: number; min: number; retro: boolean; house?: number }[];
  houses: { cusps: number[] } | null;
  angles: { asc: { lon: number; signIndex: number; deg: number; min: number } } | null;
  aspects: { a: string; b: string; type: string; orb: number }[];
}
const SLOW = ['uranus', 'neptune', 'pluto'];

function el(tag: string, cls = '', text = ''): HTMLElement {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}

/** card: the offer of the full report, placed right under the wheel. */
export function natalNodes(c: FullChart, cfg: any, item: (g: string, t: string, v: string, x: string) => HTMLElement, card: HTMLElement): HTMLElement[] {
  const N = cfg.natal, A = cfg.astro;
  const timed = c.timeKnown && !!c.angles;
  const degrees = (p: { deg: number; min: number }) => `${p.deg}°${String(p.min).padStart(2, '0')}′`;

  const wheel = el('div', 'nwheel');
  wheel.innerHTML = wheelSvg({ planets: c.planets, asc: c.angles?.asc.lon, cusps: c.houses?.cusps, aspects: c.aspects }, { size: 420, label: N.wheel });

  const table = el('table', 'ntab');
  table.append(el('caption', '', N.positions));
  const head = el('tr');
  for (const h of [N.planet, N.sign, ...(timed ? [N.house] : [])]) { const th = el('th', '', h); th.setAttribute('scope', 'col'); head.append(th); }
  const thead = el('thead'); thead.append(head);
  const body = el('tbody');
  const row = (name: string, signIndex: number, rest: string, house?: number) => {
    const tr = el('tr');
    const th = el('th', '', name); th.setAttribute('scope', 'row');
    const td = el('td'); td.append(el('span', 'gl', SIGN_GLYPHS[signIndex]), `${A.signs[signIndex]} ${rest}`);
    tr.append(th, td);
    if (timed) tr.append(el('td', '', house ? `${house}.` : ''));
    body.append(tr);
  };
  if (timed) row(cfg.asc, c.angles!.asc.signIndex, degrees(c.angles!.asc), 1);
  for (const p of c.planets) row(cfg.planets[p.id], p.signIndex, degrees(p) + (p.retro ? ` (${N.retro})` : ''), p.house);
  table.append(thead, body);

  const reading: HTMLElement[] = [el('h2', 'sf', N.readingH)];
  const by = Object.fromEntries(c.planets.map((p) => [p.id, p]));
  for (const id of ['sun', 'moon', 'asc', 'mercury', 'venus', 'mars']) {
    if (id === 'asc') {
      if (!timed) continue;
      const i = c.angles!.asc.signIndex;
      reading.push(item(SIGN_GLYPHS[i], cfg.asc, A.signs[i], `${N.role.asc} ${fill(N.ascActs, { signIn: A.signIn[i], trait: A.traits[i] })}`));
      continue;
    }
    const p = by[id], i = p.signIndex;
    const text = id === 'sun' ? fill(cfg.p1, { signIn: A.signIn[i], trait: A.traits[i] })
      : `${N.role[id]} ${fill(N.acts, { planet: cfg.planets[id], signIn: A.signIn[i], trait: A.traits[i] })}`;
    const house = timed && p.house ? ` ${fill(N.inHouse, { topic: cfg.houseTopics[p.house - 1], n: p.house })}` : '';
    reading.push(item(SIGN_GLYPHS[i], cfg.planets[id], A.signs[i], text + house));
  }

  // Closest aspects; those between two slow planets are shared by a whole generation.
  const asp = c.aspects.filter((a) => !(SLOW.includes(a.a) && SLOW.includes(a.b))).slice(0, 8);
  const out = [el('h2', 'sf', N.wheel), wheel, card, table, ...reading];
  if (asp.length) {
    const ul = el('ul', 'nasp');
    for (const a of asp) ul.append(el('li', '', `${cfg.planets[a.a]} – ${cfg.planets[a.b]}: ${N.aspect[a.type]} (${a.orb.toFixed(1).replace('.', ',')}°)`));
    out.push(el('h2', 'sf', N.aspectsH), ul);
  }
  return out;
}
