import type { Lang } from '../config';
import hrMd from '../../samples/natal-hr.md?raw';
import hrChart from '../../samples/natal-hr.json';

// A whole report for an invented person, written by the live system (ordered like any other), so visitors can see
// what they would buy. Only the languages listed here have the page; the text must be a real report in that language.
export interface Sample {
  slug: string; link: string; title: string; desc: string; h1: string; birth: string; note: string;
  ctaH: string; ctaText: string; ctaBtn: string;
  md: string; chart: typeof hrChart;
}

export const SAMPLE: Partial<Record<Lang, Sample>> = {
  hr: {
    slug: 'primjer-izvjestaja', link: 'Pročitaj primjer cijelog izvještaja',
    title: 'Primjer izvještaja natalne karte · Mirastela',
    desc: 'Pročitaj cijeli primjer osobnog izvještaja natalne karte: osobnost, osjećaji, ljubav, karijera, novac i osobni rast, jednostavnim jezikom.',
    h1: 'Iva', birth: '17. lipnja 1992. · 18:29 · Zagreb, Hrvatska',
    note: 'Iva je izmišljena osoba, a izvještaj je pravi: izradio ga je isti sustav koji piše izvještaje kupcima. Odabrana su sva četiri područja. Prije objave ispravili smo tri jezične pogreške.',
    ctaH: 'Što piše u tvojoj karti?', ctaText: 'Izračunaj kartu besplatno i bez e-maila. Za cijeli izvještaj odlučuješ tek kad je vidiš.', ctaBtn: 'Izračunaj besplatnu kartu',
    md: hrMd, chart: hrChart,
  },
};
