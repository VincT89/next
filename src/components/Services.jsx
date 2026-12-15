import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, liveAreas, liveServicesOf } from '../router/routes.js';
import Reveal from './Reveal.jsx';
import Split from './Split.jsx';

/* "Cosa progettiamo": le sei aree in elenco. L'area attiva (passaggio del mouse, focus o tocco)
   mostra accanto immagine, descrizione e servizi; su telefono il pannello si apre sotto la voce. */
export default function Services() {
  const { t, lang } = useLang();
  const areas = liveAreas(lang);
  const [active, setActive] = useState(areas[0]?.id);

  return (
    <section className="section services" id="services">
      <Reveal className="wrap services-head">
        <div>
          <p className="label">{t.navServices}</p>
          <h2 aria-label={t.servTitle}><Split text={t.servTitle} /></h2>
        </div>
        <Link className="btn btn-ghost" to={pathFor('services', lang)}>{t.servAll}</Link>
      </Reveal>

      <div className="wrap areas">
        <ul className="area-list">
          {areas.map((a, i) => {
            const c = a.content[lang];
            const on = a.id === active;
            return (
              <li key={a.id} className={on ? 'on' : ''} onMouseEnter={() => setActive(a.id)}>
                <button type="button" className="area-row" aria-expanded={on} aria-controls={'area-' + a.id}
                  onClick={() => setActive(a.id)} onFocus={() => setActive(a.id)}>
                  <span className="area-short">{c.short}</span>
                  <span className="area-name">{c.title}</span>
                </button>
                <AreaPanel area={a} lang={lang} t={t} on={on} index={i} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function AreaPanel({ area, lang, t, on }) {
  const c = area.content[lang];
  const services = liveServicesOf(area.id, lang);
  return (
    <div className={'area-panel' + (on ? ' on' : '')} id={'area-' + area.id} hidden={!on}>
      <img src={area.image} alt="" width="1344" height="768" loading="lazy" decoding="async" />
      <div className="area-panel-text">
        <p className="area-headline">{c.headline}</p>
        <p className="muted">{c.intro}</p>
        <ul className="area-services">
          {services.map((s) => <li key={s.id}><Link to={pathFor('service', lang, s.id)}>{s.content[lang].title}</Link></li>)}
        </ul>
        <Link className="btn btn-primary btn-sm" to={pathFor('area', lang, area.id)}>{t.explore} {c.title}</Link>
      </div>
    </div>
  );
}
