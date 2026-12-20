// Scripts for the evergreen hubs (one bundle for the route; each part runs only where its markup is).
import './calc';

// Compatibility tool: the texts of all pairs are one file per language, shown here without leaving the page.
const pairEl = document.getElementById('pair-data');
if (pairEl) {
  const cfg = JSON.parse(pairEl.textContent!);
  const a = document.getElementById('pa') as HTMLSelectElement;
  const b = document.getElementById('pb') as HTMLSelectElement;
  const out = document.getElementById('pairRes')!;
  const err = document.getElementById('pairErr')!;
  let texts: Record<string, Record<string, string>> | null = null;
  const key = () => `${Math.min(+a.value, +b.value)}-${Math.max(+a.value, +b.value)}`;

  async function show() {
    const k = key();
    err.hidden = true;
    try {
      if (!texts) {
        const res = await fetch(cfg.url);
        if (!res.ok) throw new Error(String(res.status));
        texts = await res.json();
      }
      if (k !== key()) return; // another pair was picked meanwhile
      const p = texts![k];
      const [i, j] = k.split('-').map(Number);
      const h = document.createElement('h2');
      h.className = 'sf';
      h.textContent = cfg.h1.replace('{a}', cfg.signs[i]).replace('{b}', cfg.signs[j]);
      out.replaceChildren(h, ...Object.entries(p).map(([name, text]) => {
        const d = document.createElement('div');
        d.className = 'rd';
        const t = document.createElement('h2');
        t.textContent = cfg.h[name];
        d.append(t, ...text.split(/\n\s*\n/).map((x) => { const el = document.createElement('p'); el.textContent = x.trim(); return el; }));
        return d;
      }));
      out.hidden = false;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch { err.textContent = cfg.error; err.hidden = false; }
  }
  // Sign pages link to a pair as #i-j.
  function fromHash() {
    const m = /^#(\d{1,2})-(\d{1,2})$/.exec(location.hash);
    if (!m || +m[1] > 11 || +m[2] > 11) return;
    a.value = m[1]; b.value = m[2];
    show();
  }
  document.getElementById('pairForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (location.hash === `#${key()}`) show(); else location.hash = key();
  });
  window.addEventListener('hashchange', fromHash);
  fromHash();
}
