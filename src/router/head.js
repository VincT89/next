import { SITE, COMPANY, CONTACTS, MEDIA } from '../config/media.js';
import { TRANSLATIONS } from '../i18n/translations.js';
import { PAGE_TEXT } from '../i18n/pages.js';
import { LEGAL } from '../legal/legalTexts.js';
import { AREAS, SERVICES } from '../content/areas.js';
import { alternatesFor, pathFor, areaOf } from './routes.js';

const HREFLANG = { it: 'it', en: 'en', de: 'de', nl: 'nl' };
const OG_LOCALE = { it: 'it_IT', en: 'en_GB', de: 'de_DE', nl: 'nl_NL' };
const BRAND = 'Next Visual';

/* Dati per i motori di ricerca: Organization e BreadcrumbList, come chiede il brief.
   LocalBusiness non viene usato finché non ci sono dati locali dedicati a Next Visual. */
const ORG_ID = SITE.url + '/#organization';
const ORGANIZATION = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: BRAND,
  url: SITE.url + '/',
  logo: SITE.url + MEDIA.logoDark,
  email: CONTACTS.email,
  telephone: CONTACTS.offices[0].phoneHref.replace('tel:', ''),
  address: { '@type': 'PostalAddress', streetAddress: 'Via Eduardo De Filippo, 4', postalCode: '70010', addressLocality: 'Valenzano', addressRegion: 'BA', addressCountry: 'IT' },
  parentOrganization: { '@type': 'Organization', name: COMPANY.name, vatID: 'IT' + COMPANY.vat, url: 'https://www.sodanoconsulting.it/' },
  ...(COMPANY.social.length ? { sameAs: COMPANY.social } : {})
};

const ogImageFor = (route) => {
  if (route.page === 'service') return SITE.url + SERVICES.find((s) => s.id === route.id).image.replace('.webp', '.jpg');
  if (route.page === 'area') return SITE.url + AREAS.find((a) => a.id === route.id).image.replace('.webp', '.jpg');
  return SITE.url + '/assets/og-home.jpg';
};

function crumbsFor(route, t) {
  const L = route.lang;
  const list = [[t.home, pathFor('home', L)]];
  if (route.page === 'services') list.push([t.navServices, route.path]);
  else if (route.page === 'area') list.push([t.navServices, pathFor('services', L)], [AREAS.find((a) => a.id === route.id).content[L].title, route.path]);
  else if (route.page === 'service') {
    const a = areaOf(route.id);
    list.push([t.navServices, pathFor('services', L)], [a.content[L].title, pathFor('area', L, a.id)], [SERVICES.find((s) => s.id === route.id).content[L].title, route.path]);
  } else return null;
  return { '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })) };
}

/* Titolo, descrizione e collegamenti di ogni pagina (usati dal prerendering e dal browser) */
export function headFor(route) {
  const L = route.lang;
  const t = { ...TRANSLATIONS[L], ...PAGE_TEXT[L] };
  let title = t.metaTitle, description = t.metaDesc, extra = null;
  const page = route.page;
  if (page === 'privacy' || page === 'cookie') title = `${LEGAL[L][page].title} | ${BRAND}`;
  else if (page === 'services') { title = `${t.hubTitle} | ${BRAND}`; description = t.hubMeta; }
  else if (page === 'area') {
    const c = AREAS.find((a) => a.id === route.id).content[L];
    title = `${c.title} | ${BRAND}`; description = c.intro;
  } else if (page === 'service') {
    const c = SERVICES.find((s) => s.id === route.id).content[L];
    title = `${c.title} | ${BRAND}`; description = c.intro;
    extra = { '@type': 'Service', name: c.title, description: c.intro, provider: { '@id': ORG_ID } };
  } else if (page === 'about') { title = `${t.navAbout} | ${BRAND}`; description = t.abMeta; }
  else if (page === 'contact') { title = `${t.ctTitle} | ${BRAND}`; description = t.ctMeta; }
  else if (page === 'quote') { title = `${t.navQuote} | ${BRAND}`; description = t.qMeta; }
  else if (page === 'bari') { title = `${t.bTitle} | ${BRAND}`; description = t.bMeta; }
  else if (page === 'notfound') title = `${t.nfTitle} | ${BRAND}`;
  const alternates = alternatesFor(route).map((a) => ({ hreflang: HREFLANG[a.lang], href: SITE.url + a.path }));
  const crumbs = crumbsFor(route, t);
  return {
    title,
    description,
    lang: L,
    canonical: page === 'notfound' ? null : SITE.url + route.path,
    alternates,
    xDefault: alternates.find((a) => a.hreflang === 'it')?.href || null,
    ogLocale: OG_LOCALE[L],
    robots: page === 'notfound' || !SITE.indexable ? 'noindex' : null,
    ogImage: ogImageFor(route),
    jsonld: page === 'notfound' ? null : { '@context': 'https://schema.org', '@graph': [ORGANIZATION, ...(page === 'home' ? [{ '@type': 'WebSite', url: SITE.url + '/', name: BRAND, publisher: { '@id': ORG_ID }, inLanguage: L }] : []), ...(crumbs ? [crumbs] : []), ...(extra ? [extra] : [])] }
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* Versione testuale per l'HTML generato in build */
export function headToHtml(h) {
  const out = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Next Visual" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:locale" content="${h.ogLocale}" />`,
    `<meta property="og:image" content="${h.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(h.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  ];
  if (h.canonical) out.push(`<link rel="canonical" href="${h.canonical}" />`, `<meta property="og:url" content="${h.canonical}" />`);
  if (h.robots) out.push(`<meta name="robots" content="${h.robots}" />`);
  if (h.alternates.length > 1) {
    for (const a of h.alternates) out.push(`<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`);
    if (h.xDefault) out.push(`<link rel="alternate" hreflang="x-default" href="${h.xDefault}" />`);
  }
  if (h.jsonld) out.push(`<script type="application/ld+json">${JSON.stringify(h.jsonld).replace(/</g, '\\u003c')}</script>`);
  return out.join('\n    ');
}

/* Nel browser: aggiorna titolo e descrizione quando si cambia pagina senza ricaricare */
export function applyHead(h) {
  document.title = h.title;
  const set = (sel, attr, val) => {
    let el = document.head.querySelector(sel);
    if (!val) { el?.remove(); return; }
    if (!el) {
      el = document.createElement(sel.startsWith('link') ? 'link' : 'meta');
      const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, val);
  };
  set('meta[name="description"]', 'content', h.description);
  set('meta[property="og:title"]', 'content', h.title);
  set('meta[property="og:description"]', 'content', h.description);
  set('meta[property="og:url"]', 'content', h.canonical);
  set('meta[property="og:image"]', 'content', h.ogImage);
  set('meta[property="og:image:alt"]', 'content', h.title);
  set('link[rel="canonical"]', 'href', h.canonical);
  set('meta[name="robots"]', 'content', h.robots);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  if (h.alternates.length > 1) {
    for (const a of [...h.alternates, ...(h.xDefault ? [{ hreflang: 'x-default', href: h.xDefault }] : [])]) {
      const l = document.createElement('link');
      l.rel = 'alternate'; l.hreflang = a.hreflang; l.href = a.href;
      document.head.appendChild(l);
    }
  }
}
