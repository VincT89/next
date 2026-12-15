import { AREAS, SERVICES } from '../content/areas.js';

/* Tutti gli indirizzi del sito, secondo il brief "Architettura del sito e piano SEO" (1 ottobre 2026).
   L'italiano sta nella radice, le altre lingue sotto /en/, /de/, /nl/.
   Ogni indirizzo finisce con "/" perché in build ogni pagina diventa una cartella con il suo index.html. */
export const LANGS = ['it', 'en', 'de', 'nl'];
export const SERVICES_SEGMENT = { it: 'servizi', en: 'services', de: 'leistungen', nl: 'diensten' };
const PAGE_SLUG = {
  about: { it: 'chi-siamo', en: 'about-us', de: 'ueber-uns', nl: 'over-ons' },
  contact: { it: 'contatti', en: 'contact', de: 'kontakt', nl: 'contact' },
  quote: { it: 'richiedi-preventivo', en: 'request-a-quote', de: 'angebot-anfordern', nl: 'offerte-aanvragen' },
  bari: { it: 'agenzia-comunicazione-bari', en: 'communication-agency-bari', de: 'kommunikationsagentur-bari', nl: 'communicatiebureau-bari' },
  privacy: { it: 'privacy-policy', en: 'privacy-policy', de: 'datenschutz', nl: 'privacybeleid' },
  cookie: { it: 'cookie-policy', en: 'cookie-policy', de: 'cookie-richtlinie', nl: 'cookiebeleid' }
};

const prefix = (lang) => (lang === 'it' ? '' : '/' + lang);
const has = (entry, lang) => !!(entry && entry.content[lang]);

export function normalizePath(p) {
  let s = (p || '/').split(/[?#]/)[0];
  if (!s.startsWith('/')) s = '/' + s;
  return s.endsWith('/') ? s : s + '/';
}

export const areaOf = (serviceId) => AREAS.find((a) => a.services.some((s) => s.id === serviceId));

export function pathFor(page, lang, id) {
  const p = prefix(lang);
  if (page === 'home') return p + '/';
  if (PAGE_SLUG[page]) return `${p}/${PAGE_SLUG[page][lang]}/`;
  if (page === 'services') return `${p}/${SERVICES_SEGMENT[lang]}/`;
  if (page === 'area') {
    const a = AREAS.find((x) => x.id === id);
    return has(a, lang) ? `${p}/${SERVICES_SEGMENT[lang]}/${a.slugs[lang]}/` : null;
  }
  if (page === 'service') {
    const s = SERVICES.find((x) => x.id === id);
    const a = s && AREAS.find((x) => x.id === s.area);
    return has(s, lang) && has(a, lang) ? `${p}/${SERVICES_SEGMENT[lang]}/${a.slugs[lang]}/${s.slugs[lang]}/` : null;
  }
  return null;
}

export function allRoutes() {
  const out = [];
  for (const lang of LANGS) {
    for (const page of ['home', 'services', 'about', 'contact', 'quote', 'bari', 'privacy', 'cookie']) {
      out.push({ page, lang, path: pathFor(page, lang) });
    }
    for (const a of AREAS) {
      const path = pathFor('area', lang, a.id);
      if (path) out.push({ page: 'area', lang, id: a.id, path });
    }
    for (const s of SERVICES) {
      const path = pathFor('service', lang, s.id);
      if (path) out.push({ page: 'service', lang, id: s.id, path });
    }
  }
  return out;
}

const TABLE = new Map(allRoutes().map((r) => [r.path, r]));

export function matchPath(pathname) {
  const path = normalizePath(pathname);
  const found = TABLE.get(path);
  if (found) return found;
  const first = path.split('/')[1];
  return { page: 'notfound', lang: LANGS.includes(first) && first !== 'it' ? first : 'it', path };
}

/* Le versioni della stessa pagina nelle altre lingue (per il selettore lingua e per hreflang) */
export function alternatesFor(route) {
  if (route.page === 'notfound') return [];
  return LANGS.map((lang) => ({ lang, path: pathFor(route.page, lang, route.id) })).filter((a) => a.path);
}

/* Aree e servizi disponibili in una lingua, nell'ordine del brief */
export const liveAreas = (lang) => AREAS.filter((a) => has(a, lang));
export const liveServicesOf = (areaId, lang) => (AREAS.find((a) => a.id === areaId)?.services || []).filter((s) => has(s, lang));
