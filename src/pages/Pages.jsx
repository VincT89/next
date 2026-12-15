import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, liveAreas, liveServicesOf } from '../router/routes.js';
import { AREAS } from '../content/areas.js';
import { CONTACTS } from '../config/media.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';
import LeadForm from '../components/LeadForm.jsx';
import Crumbs from '../components/Crumbs.jsx';
import { FormSection } from './ServicePage.jsx';

/* Apertura comune alle pagine interne: percorso, titolo grande, introduzione */
function PageHead({ crumbs, eyebrow, title, lead, children, className = '' }) {
  return (
    <section className={'page-head ' + className}>
      <div className="wrap">
        <Crumbs items={crumbs} />
        <Reveal className="page-head-grid">
          <div>
            {eyebrow && <p className="label">{eyebrow}</p>}
            <h1 aria-label={title}><Split text={title} /></h1>
          </div>
          <div>
            {lead && <p className="lead">{lead}</p>}
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* /servizi/: le sei aree con i loro servizi */
export function ServicesHub() {
  const { t, lang } = useLang();
  return (
    <main className="page">
      <PageHead crumbs={[[t.home, pathFor('home', lang)], [t.navServices]]} title={t.hubTitle} lead={t.hubLead} />
      <section className="section hub">
        <div className="wrap hub-list">
          {liveAreas(lang).map((a) => {
            const c = a.content[lang];
            return (
              <Reveal className="hub-area" key={a.id}>
                <Link className="hub-img" to={pathFor('area', lang, a.id)} tabIndex={-1} aria-hidden="true">
                  <img src={a.image} alt="" width="1600" height="900" loading="lazy" decoding="async" />
                </Link>
                <div>
                  <p className="area-short">{c.short}</p>
                  <h2><Link to={pathFor('area', lang, a.id)}>{c.title}</Link></h2>
                  <p className="muted">{c.intro}</p>
                  <ul className="area-services">
                    {liveServicesOf(a.id, lang).map((s) => <li key={s.id}><Link to={pathFor('service', lang, s.id)}>{s.content[lang].title}</Link></li>)}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <FormSection t={t} page={t.hubTitle} />
    </main>
  );
}

/* /servizi/<area>/: presenta e confronta i servizi dell'area */
export function AreaPage({ id }) {
  const { t, lang } = useLang();
  const a = AREAS.find((x) => x.id === id);
  const c = a.content[lang];
  const services = liveServicesOf(id, lang);
  return (
    <main className="page area-page">
      <section className="area-hero">
        <img className="svc-img" src={a.image} alt="" width="1600" height="900" fetchpriority="high" decoding="async" />
        <div className="wrap area-hero-inner">
          <Crumbs items={[[t.home, pathFor('home', lang)], [t.navServices, pathFor('services', lang)], [c.title]]} />
          <Reveal className="hero-copy">
            <p className="label">{c.short}</p>
            <h1 aria-label={c.title}><Split text={c.title} /></h1>
            <p className="lead">{c.intro}</p>
            <a className="btn btn-primary" href="#contact">{t.aRequest}</a>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <Reveal>
            <h2 aria-label={c.headline}><Split text={c.headline} /></h2>
          </Reveal>
          <Reveal>
            <p className="lead">{c.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="section area-svc-sec">
        <div className="wrap">
          <Reveal><p className="label">{t.aServices}</p></Reveal>
          <div className="area-svc-list">
            {services.map((s) => {
              const sc = s.content[lang];
              return (
                <Reveal className="area-svc" key={s.id}>
                  <Link className="area-svc-img" to={pathFor('service', lang, s.id)} tabIndex={-1} aria-hidden="true">
                    <img src={s.image} alt="" width="1600" height="900" loading="lazy" decoding="async" />
                  </Link>
                  <div>
                    <h3><Link to={pathFor('service', lang, s.id)}>{sc.title}</Link></h3>
                    <p className="muted">{sc.intro}</p>
                    <Link className="btn btn-ghost btn-sm" to={pathFor('service', lang, s.id)}>{t.discover}</Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="area-scope">
            <p className="footer-head">{t.aScope}</p>
            <p className="muted">{c.scope}</p>
          </Reveal>
        </div>
      </section>

      <FormSection t={t} service={services[0]?.id} page={c.title} />
    </main>
  );
}

/* /chi-siamo/ */
export function AboutPage() {
  const { t, lang } = useLang();
  const main = CONTACTS.offices[0];
  return (
    <main className="page">
      <PageHead crumbs={[[t.home, pathFor('home', lang)], [t.navAbout]]} eyebrow={t.navAbout} title={t.abTitle} lead={t.abLead} />
      <section className="section">
        <div className="wrap grid-2">
          <Reveal>
            <h2 aria-label={t.abH2}><Split text={t.abH2} /></h2>
            <p className="muted about-note">{t.abNote}</p>
          </Reveal>
          <Reveal>
            <p className="lead">{t.abP1}</p>
            <p className="muted">{t.abP2}</p>
            <p className="muted">{t.abP3}</p>
            <p className="inline-links">
              {liveAreas(lang).map((a) => <Link key={a.id} to={pathFor('area', lang, a.id)}>{a.content[lang].title}</Link>)}
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section band">
        <div className="wrap grid-2">
          <Reveal>
            <h2 aria-label={t.abGroupTitle}><Split text={t.abGroupTitle} /></h2>
          </Reveal>
          <Reveal>
            <p className="lead">{t.abGroup}</p>
            <a className="btn btn-ghost" href="https://www.sodanoconsulting.it/" rel="noopener">sodanoconsulting.it</a>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <Reveal>
            <h2 aria-label={t.abWhereTitle}><Split text={t.abWhereTitle} /></h2>
            <address className="lead">{main.address}</address>
          </Reveal>
          <Reveal>
            <p className="muted">{t.abWhere}</p>
            <dl className="info">
              <div><dt>Email</dt><dd><a href={'mailto:' + CONTACTS.email}>{CONTACTS.email}</a></dd></div>
              <div><dt>{t.officeMain}</dt><dd><a href={main.phoneHref}>{main.phone}</a></dd></div>
            </dl>
            <Link className="btn btn-ghost" to={pathFor('contact', lang)}>{t.navContact}</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

/* /contatti/ */
export function ContactPage() {
  const { t, lang } = useLang();
  return (
    <main className="page">
      <PageHead crumbs={[[t.home, pathFor('home', lang)], [t.navContact]]} title={t.ctTitle} lead={t.ctLead}>
        <a className="contact-mail" href={'mailto:' + CONTACTS.email}>{CONTACTS.email}</a>
      </PageHead>
      <section className="section contact">
        <div className="wrap grid-2">
          <Reveal>
            <div className="offices">
              {CONTACTS.offices.map((o) => (
                <div className="office" key={o.key}>
                  <p className="office-type">{t[o.key]}</p>
                  <p className="office-city">{o.city}</p>
                  {o.address && <p className="office-line">{o.address}</p>}
                  <p className="office-line"><a href={o.phoneHref}>{o.phone}</a></p>
                  {o.map && <p className="office-line"><a href={o.map} rel="noopener">{t.mapLink}</a></p>}
                </div>
              ))}
            </div>
            <dl className="info">
              <div><dt>PEC</dt><dd><a href={'mailto:' + CONTACTS.pec}>{CONTACTS.pec}</a></dd></div>
            </dl>
          </Reveal>
          <LeadForm page={t.ctTitle} />
        </div>
      </section>
    </main>
  );
}

/* /richiedi-preventivo/: il modulo completo, con località e budget facoltativi (campi previsti dal brief) */
export function QuotePage() {
  const { t, lang } = useLang();
  return (
    <main className="page">
      <PageHead crumbs={[[t.home, pathFor('home', lang)], [t.navQuote]]} eyebrow={t.qEyebrow} title={t.qTitle} lead={t.qLead} />
      <section className="section contact quote">
        <div className="wrap quote-wrap">
          <LeadForm full page={t.navQuote} />
        </div>
      </section>
    </main>
  );
}

/* /agenzia-comunicazione-bari/: pagina territoriale. La sede è a Valenzano: nessun ufficio a Bari città */
export function BariPage() {
  const { t, lang } = useLang();
  const main = CONTACTS.offices[0];
  return (
    <main className="page">
      <PageHead crumbs={[[t.home, pathFor('home', lang)], [t.bTitle]]} title={t.bTitle} lead={t.bLead} className="bari-head" />
      <section className="section">
        <div className="wrap grid-2">
          <Reveal>
            <h2 aria-label={t.bWhereTitle}><Split text={t.bWhereTitle} /></h2>
            <address className="lead">{main.address}</address>
            {main.map && <a className="btn btn-ghost" href={main.map} rel="noopener">{t.mapLink}</a>}
          </Reveal>
          <Reveal>
            <h2 className="h-sm">{t.bContextTitle}</h2>
            <p className="muted">{t.bContext}</p>
          </Reveal>
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <Reveal><h2 className="h-sm">{t.bServices}</h2></Reveal>
          <ul className="bari-areas">
            {liveAreas(lang).map((a) => (
              <li key={a.id}><Link to={pathFor('area', lang, a.id)}><span className="area-short">{a.content[lang].short}</span><span>{a.content[lang].title}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap svc-block">
          <h2>{t.bFaq}</h2>
          <div className="faq">
            {t.bFaqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
      <FormSection t={t} page={t.bTitle} />
    </main>
  );
}
