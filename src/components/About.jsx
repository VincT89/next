import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import Reveal from './Reveal.jsx';
import Split from './Split.jsx';

/* "È sempre la tua identità": la frase del progetto Next Visual che lega carta, telefono e strada */
export default function About() {
  const { t, lang } = useLang();
  return (
    <section className="section about" id="about">
      <Reveal className="wrap grid-2">
        <div>
          <p className="label">{t.navAbout}</p>
          <h2 aria-label={t.aboutTitle}><Split text={t.aboutTitle} /></h2>
        </div>
        <div>
          <p className="lead">{t.aboutLead}</p>
          <p className="muted">{t.aboutBody}</p>
          <Link className="btn btn-ghost about-link" to={pathFor('about', lang)}>{t.aboutLink}</Link>
        </div>
      </Reveal>
    </section>
  );
}
