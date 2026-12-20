import { LOCALES, ARTICLE_LOCALES, articleIndexed, type Lang } from '../i18n/config';
import { t } from '../i18n';
import { SEO } from '../i18n/lang/seo';
import { SEO2 } from '../i18n/lang/seo2';
import { GIFT } from '../i18n/lang/gift';
import { TRUST } from '../i18n/lang/trust';
import { PARTNER } from '../i18n/lang/partner';
import { NATAL } from '../i18n/lang/natal';
import { SAMPLE } from '../i18n/lang/sample';
import { SIGN_KEYS, page, hasAny } from '../lib/seo';

const SITE = 'https://mirastela.com';

/** Indexable pages only, with hreflang alternates: home, daily horoscope and the tools in every language, articles in ARTICLE_LOCALES. */
export function GET() {
  const groups: Record<Lang, string>[] = [];
  const per = (f: (l: Lang) => string) => Object.fromEntries(LOCALES.map((l) => [l, f(l)])) as Record<Lang, string>;
  groups.push(per(() => ''));
  groups.push(per((l) => `${t(l).horo.slug}/`));
  for (let i = 0; i < 12; i++) groups.push(per((l) => `${t(l).horo.slug}/${t(l).horo.signSlugs[i]}/`));
  const urls = groups.flatMap((g) => LOCALES.map((l) => {
    const alts = LOCALES.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}/${a}/${g[a]}"/>`).join('');
    const daily = g[l] !== '';
    return `<url><loc>${SITE}/${l}/${g[l]}</loc>${daily ? '<changefreq>daily</changefreq>' : ''}${alts}${daily ? '' : `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`}</url>`;
  }));
  urls.unshift(`<url><loc>${SITE}/</loc>${LOCALES.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}/${a}/"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/></url>`);
  // Evergreen pages: only languages where the page exists are listed as alternates.
  const evergreen: Partial<Record<Lang, string>>[] = [];
  const hub = (k: 'year' | 'signs' | 'compat' | 'calc') => evergreen.push(Object.fromEntries(LOCALES.filter((l) => k === 'calc' || (articleIndexed(l) && hasAny(k, l))).map((l) => [l, `${SEO[l].slugs[k]}/`])));
  (['year', 'signs', 'compat', 'calc'] as const).forEach(hub);
  evergreen.push(Object.fromEntries(LOCALES.map((l) => [l, `${SEO2[l].moonSlug}/`])));
  evergreen.push(Object.fromEntries(LOCALES.filter((l) => NATAL[l]).map((l) => [l, `${NATAL[l]!.slug}/`])));
  evergreen.push(Object.fromEntries(LOCALES.filter((l) => SAMPLE[l]).map((l) => [l, `${SAMPLE[l]!.slug}/`])));
  evergreen.push(Object.fromEntries(LOCALES.map((l) => [l, `${GIFT[l].slug}/`])));
  evergreen.push(Object.fromEntries(LOCALES.map((l) => [l, `${PARTNER[l].slug}/`])));
  evergreen.push(Object.fromEntries(LOCALES.map((l) => [l, `${TRUST[l].slug}/`])));
  for (let i = 0; i < 12; i++) {
    for (const k of ['year', 'signs'] as const) {
      evergreen.push(Object.fromEntries(ARTICLE_LOCALES.filter((l) => page(k, l, SIGN_KEYS[i])).map((l) => [l, `${SEO[l].slugs[k]}/${t(l).horo.signSlugs[i]}/`])));
    }
  }
  for (const g of evergreen.filter((x) => Object.keys(x).length)) {
    const ls = Object.keys(g) as Lang[];
    const alts = ls.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}/${a}/${g[a]}"/>`).join('')
      + (g.en ? `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/en/${g.en}"/>` : '');
    for (const l of ls) urls.push(`<url><loc>${SITE}/${l}/${g[l]}</loc>${alts}</url>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
