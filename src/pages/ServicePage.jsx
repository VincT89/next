import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, areaOf } from '../router/routes.js';
import { SERVICES } from '../content/areas.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';
import LeadForm from '../components/LeadForm.jsx';
import Crumbs from '../components/Crumbs.jsx';

/* Apertura diversa per ogni servizio, come nelle pagine di Sodano Consulting */
const HERO = {
  'strategia-marketing': 'banner',
  'gestione-social-media': 'splitLeft',
  'meta-ads': 'split',
  'google-ads': 'full',
  'reel-video-social': 'center',
  'brand-identity': 'banner',
  'creazione-loghi': 'split',
  'car-wrapping': 'full',
  'insegne-pubblicitarie': 'center'
};

/* Pagina di un singolo servizio. Struttura dal brief SEO: introduzione e destinatari → attività →
   metodo → domande → servizi correlati → richiesta di preventivo. Testi: src/content/areas.js */
export default function ServicePage({ id }) {
  const { t, lang } = useLang();
  const s = SERVICES.find((x) => x.id === id);
  const area = areaOf(id);
  const c = s.content[lang];
  const ac = area.content[lang];
  const hero = HERO[id] || 'split';
  const related = s.related.map((r) => SERVICES.find((x) => x.id === r)).filter((r) => r && r.content[lang]);

  const back = <Link className="back page-back" to={pathFor('area', lang, area.id)}>← {ac.title}</Link>;
  const crumbs = (
    <Crumbs items={[
      [t.home, pathFor('home', lang)],
      [t.navServices, pathFor('services', lang)],
      [ac.title, pathFor('area', lang, area.id)],
      [c.title]
    ]} />
  );
  const title = <h1 aria-label={c.title}><Split text={c.title} /></h1>;
  const lead = <p className="lead">{c.intro}</p>;
  const cta = <a className="btn btn-primary" href="#contact">{t.sCta}</a>;
  const img = <img className="svc-img" src={s.image} alt="" width="1600" height="900" fetchpriority="high" decoding="async" />;

  return (
    <main className={`svc hero-${hero}`}>
      {hero === 'banner' ? (
        <section className="svc-hero">
          <div className="wrap">
            {back}{crumbs}
            <Reveal className="banner-text">
              <div>{title}</div>
              <div>{lead}{cta}</div>
            </Reveal>
          </div>
          <div className="wrap banner-img">{img}</div>
        </section>
      ) : (
        <section className="svc-hero">
          {img}
          <div className="wrap svc-hero-inner">
            {back}{crumbs}
            <Reveal className="hero-copy">{title}{lead}{cta}</Reveal>
          </div>
        </section>
      )}

      <section className="section svc-body">
        <div className="wrap svc-cols">
          <Reveal className="svc-intro">
            <p className="svc-heading">{c.heading}</p>
            <p><strong>{c.lead}</strong> {c.text}</p>
          </Reveal>

          <Reveal className="svc-block inc-columns">
            <h2>{t.sActivities}</h2>
            <ul className="svc-list">
              {c.activities.map((a) => (
                <li key={a.t}><h3>{a.t}</h3><p>{a.d}</p></li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="svc-block">
            <h2>{t.sApproach}</h2>
            <p className="svc-text">{c.method}</p>
            <p className="svc-text svc-scope">{ac.scope}</p>
          </Reveal>

          <Reveal className="svc-block">
            <h2>{t.sFaq}</h2>
            <div className="faq">
              {c.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="svc-related">
          <div className="wrap">
            <h2>{t.sRelated}</h2>
            <ul>
              {related.map((r) => (
                <li key={r.id}>
                  <Link to={pathFor('service', lang, r.id)}>
                    <span className="rel-area">{areaOf(r.id).content[lang].title}</span>
                    <span className="rel-title">{r.content[lang].title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FormSection t={t} service={id} page={c.title} />
    </main>
  );
}

export function FormSection({ t, service, page }) {
  return (
    <section className="section contact svc-contact" id="contact">
      <div className="wrap grid-2">
        <Reveal>
          <h2 aria-label={t.sFormTitle}><Split text={t.sFormTitle} /></h2>
          <p className="muted">{t.sFormSub}</p>
        </Reveal>
        <LeadForm service={service} page={page} />
      </div>
    </section>
  );
}
