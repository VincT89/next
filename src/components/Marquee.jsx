import { useLang } from '../i18n/LanguageContext.jsx';
import { liveAreas } from '../router/routes.js';

/* Nastro con i nomi delle sei aree, separati dalle due frecce del marchio */
export default function Marquee() {
  const { lang } = useLang();
  const words = liveAreas(lang).map((a) => a.content[lang].title);
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} style={{ display: 'contents' }}><span>{w}</span><i>»</i></span>
        ))}
      </div>
    </div>
  );
}
