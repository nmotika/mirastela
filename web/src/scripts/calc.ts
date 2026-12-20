// Free Ascendant, Moon sign and natal chart calculators (tool pages). Uses the same API as the funnel and,
// on the way to the funnel, hands over the birth data so the visitor does not type it again.
import { SIGN_GLYPHS } from './zodiac';
import { fill } from '../i18n/fill';
import { natalNodes, type FullChart } from './natal';
import { gaStep } from './track';

interface City { id: number; name: string; country: string; countryName: string; tz: string }

// Astro bundles page scripts per route, so this also loads on the other hubs: run only on the calculator.
const dataEl = document.getElementById('calc-data');
if (dataEl) init(JSON.parse(dataEl.textContent!));

function init(cfg: any) {
  const S = cfg.s;
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const place = $<HTMLInputElement>('cPlace');
  const list = $('cList');
  const err = $('cErr');
  let city: City | null = null;
  let timer = 0;
  let result: { date: string; time: string | null; city: City; chart: FullChart } | null = null;
  const regionNames = (() => { try { return new Intl.DisplayNames([document.documentElement.lang], { type: 'region' }); } catch { return null; } })();
  const label = (c: City) => `${c.name}, ${regionNames?.of(c.country) ?? c.countryName}`;

  function showErr(msg: string) { err.textContent = msg; err.hidden = !msg; }

  place.addEventListener('input', () => {
    city = null;
    clearTimeout(timer);
    const q = place.value.trim();
    if (q.length < 2) { list.hidden = true; place.setAttribute('aria-expanded', 'false'); return; }
    timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/cities?q=${encodeURIComponent(q)}&lang=${cfg.lang}`);
        const items: City[] = res.ok ? await res.json() : [];
        list.replaceChildren(...items.slice(0, 8).map((c) => {
          const b = document.createElement('button');
          b.type = 'button'; b.setAttribute('role', 'option'); b.textContent = label(c);
          b.addEventListener('click', () => { city = c; place.value = label(c); list.hidden = true; place.setAttribute('aria-expanded', 'false'); showErr(''); });
          return b;
        }));
        list.hidden = items.length === 0;
        place.setAttribute('aria-expanded', String(items.length > 0));
      } catch { list.hidden = true; }
    }, 250);
  });

  $<HTMLInputElement>('cNoTime').addEventListener('change', (e) => {
    const t = $<HTMLInputElement>('cTime');
    t.disabled = (e.target as HTMLInputElement).checked;
    if (t.disabled) t.value = '';
  });

  /** On to the report: the funnel gets the birth data and the chart (same tab, same storage it uses itself),
   *  so it opens on the short questions and nothing is typed or calculated twice. */
  function handOver(a: HTMLAnchorElement) {
    a.addEventListener('click', () => {
      if (!result) return;
      gaStep('chart_cta_click');
      const key = 'mirastela-funnel';
      try {
        const old = JSON.parse(sessionStorage.getItem(key) ?? '{}');
        sessionStorage.setItem(key, JSON.stringify({ focus: old.focus ?? [], name: old.name, status: old.status, email: old.email, disc: old.disc, ...result }));
        a.href = `${cfg.start}#quick`;
      } catch { /* storage blocked: the full quiz */ }
    });
    return a;
  }
  function button() {
    const a = document.createElement('a');
    a.className = 'btn'; a.href = cfg.start; a.textContent = cfg.card.btn;
    return handOver(a);
  }
  function card(rows = [['h2', 'sf', cfg.card.h], ['p', '', cfg.card.text], ['p', 'rprice', cfg.card.price]]) {
    const box = document.createElement('aside');
    box.className = 'rcard';
    for (const [tag, cls, text] of rows) {
      const n = document.createElement(tag); n.className = cls; n.textContent = text; box.append(n);
    }
    box.append(button());
    if (cfg.card.sample) { // a whole report to look at, in a new tab so the calculated chart stays
      const a = document.createElement('a');
      a.className = 'rsample'; a.href = cfg.card.sample.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = `${cfg.card.sample.label} ›`;
      box.append(a);
    }
    return box;
  }
  /** After the free reading: the question it leaves open for this very chart, which the report answers. */
  function question(sun: number, moon: number, more: string[][] = []) {
    const A = cfg.astro, C = cfg.card;
    const q = sun === moon ? C.qSame : fill(C.qBoth, { signIn: A.signIn[sun], moonIn: A.signIn[moon] });
    return card([['p', 'ek', C.eyebrow], ['h2', 'sf', q], ['p', '', C.gap], ...more, ['p', 'rprice', C.price]]);
  }
  document.querySelectorAll<HTMLAnchorElement>('.pcta .btn').forEach(handOver);

  function item(glyph: string, title: string, value: string, text: string) {
    const el = document.createElement('div');
    el.className = 'ci';
    el.innerHTML = `<span class="gl" aria-hidden="true"></span><div><b></b><strong></strong><p></p></div>`;
    el.querySelector('.gl')!.textContent = glyph;
    el.querySelector('b')!.textContent = title;
    el.querySelector('strong')!.textContent = value;
    el.querySelector('p')!.textContent = text;
    return el;
  }

  $('calcForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const date = $<HTMLInputElement>('cDate').value;
    const noTime = $<HTMLInputElement>('cNoTime').checked;
    const time = noTime ? null : ($<HTMLInputElement>('cTime').value || null);
    if (!date) { $('cDate').focus(); return; }
    const where = city;
    if (!where) { showErr(S.placeErr); place.focus(); return; }
    showErr('');
    const btn = $<HTMLButtonElement>('cGo');
    btn.disabled = true;
    try {
      const res = await fetch('/api/chart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date, time, cityId: where.id }) });
      if (!res.ok) throw new Error(String(res.status));
      const c: FullChart = await res.json();
      result = { date, time, city: where, chart: c };
      gaStep('chart_calculated');
      const A = cfg.astro;
      const sun = c.planets.find((p) => p.id === 'sun')!.signIndex;
      const moon = c.planets.find((p) => p.id === 'moon')!.signIndex;
      const out = $('cRes');
      const sunItem = item(SIGN_GLYPHS[sun], S.sun, A.signs[sun], fill(cfg.p1, { signIn: A.signIn[sun], trait: A.traits[sun] }));
      // On the Moon sign page the Moon comes first, with a short reading of the Moon in that sign.
      const nodes: HTMLElement[] = cfg.mode === 'natal' ? natalNodes(c, cfg, item, card()) : cfg.mode === 'moon'
        ? [item(SIGN_GLYPHS[moon], S.moon, A.signs[moon], `${S.explain.moon} ${fill(cfg.p3, { moonIn: A.signIn[moon], moonTrait: A.traits[moon] })}`), sunItem]
        : [sunItem, item(SIGN_GLYPHS[moon], S.moon, A.signs[moon], S.explain.moon)];
      if (cfg.mode !== 'natal' && c.timeKnown && c.angles) nodes.push(item(SIGN_GLYPHS[c.angles.asc.signIndex], S.asc, A.signs[c.angles.asc.signIndex], S.explain.asc));
      const notes = c.timeKnown ? [] : [S.ascNeedsTime, S.moonUnsure];
      for (const n of notes) { const p = document.createElement('p'); p.className = 'note'; p.textContent = n; nodes.push(p); }
      // The long natal result already has the card with the length and the PDF under the wheel.
      nodes.push(question(sun, moon, cfg.mode === 'natal' ? [] : [['p', '', cfg.card.text]]));
      out.replaceChildren(...nodes);
      out.hidden = false;
      const example = document.getElementById('natalExample');
      if (example) example.hidden = true;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      showErr(S.error);
    } finally {
      btn.disabled = false;
    }
  });
}
