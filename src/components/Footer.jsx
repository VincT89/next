import { useLang } from '../i18n/LanguageContext.jsx';
import { useConsent } from '../consent/ConsentContext.jsx';
import { MEDIA, COMPANY, CONTACTS } from '../config/media.js';
import { Link } from '../router/Router.jsx';
import { pathFor, liveAreas, liveServicesOf } from '../router/routes.js';

export default function Footer() {
  const { t, lang } = useLang();
  const { openPreferences } = useConsent();
  const areas = liveAreas(lang);
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img className="footer-logo" src={MEDIA.logoLight} alt="Next Visual – Marketing & Content" width="917" height="107" loading="lazy" />
          <p>{t.tagline}</p>
          <p>{t.brandOf} {COMPANY.name}<br />{COMPANY.address}<br />{t.vat} {COMPANY.vat} · {t.capital} {COMPANY.capital}</p>
        </div>
        <div className="footer-col">
          <p className="footer-head">{t.navContact}</p>
          <a href={'mailto:' + CONTACTS.email}>{CONTACTS.email}</a>
          <a href={'mailto:' + CONTACTS.pec}>PEC {CONTACTS.pec}</a>
          {CONTACTS.offices.map((o) => <a key={o.key} href={o.phoneHref}>{o.city} · {o.phone}</a>)}
          <Link to={pathFor('bari', lang)}>{t.bTitle}</Link>
        </div>
        <div className="footer-col footer-services">
          <p className="footer-head"><Link to={pathFor('services', lang)}>{t.navServices}</Link></p>
          {/* servizi raggruppati per area, in righe compatte */}
          {areas.map((a) => (
            <div className="footer-area" key={a.id}>
              <Link className="footer-area-name" to={pathFor('area', lang, a.id)}>{a.content[lang].title}</Link>
              <span className="footer-area-links">
                {liveServicesOf(a.id, lang).map((s) => <Link key={s.id} to={pathFor('service', lang, s.id)}>{s.content[lang].title}</Link>)}
              </span>
            </div>
          ))}
        </div>
        <div className="footer-col">
          <p className="footer-head">{t.legal}</p>
          <Link to={pathFor('about', lang)}>{t.navAbout}</Link>
          <Link to={pathFor('quote', lang)}>{t.navQuote}</Link>
          <Link to={pathFor('privacy', lang)}>{t.legalPrivacy}</Link>
          <Link to={pathFor('cookie', lang)}>{t.legalCookie}</Link>
          <button type="button" className="footer-link" onClick={openPreferences}>{t.ckManage}</button>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY.name} · {t.rights}</span>
        <span>Marketing · Content · Identity</span>
      </div>
    </footer>
  );
}
