// Texts for the compatibility tool, one file per language, loaded when a visitor picks a pair.
import { LOCALES, type Lang } from '../../../i18n/config';
import { hasAny, page, pairKey } from '../../../lib/seo';

export const getStaticPaths = () => LOCALES.filter((l) => hasAny('compat', l)).map((lang) => ({ params: { lang } }));

const KEYS = ['overall', 'love', 'friendship', 'challenges', 'advice'] as const;
export function GET({ params }: { params: { lang: Lang } }) {
  const out: Record<string, Record<string, string>> = {};
  for (let i = 0; i < 12; i++) for (let j = i; j < 12; j++) {
    const p = page('compat', params.lang, pairKey(i, j));
    if (p) out[`${i}-${j}`] = Object.fromEntries(KEYS.map((k) => [k, p[k]]));
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
