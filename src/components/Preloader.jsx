import { useEffect, useState } from 'react';
import { MEDIA } from '../config/media.js';
import { useLang } from '../i18n/LanguageContext.jsx';
import { prefersReducedMotion } from '../hooks/useReveal.js';

/* Schermata iniziale: il logo di Next Visual si scopre e la barra segue il caricamento del video della hero.
   Si chiude quando il video è pronto (minimo ~2,2 s, massimo 6 s). */
export default function Preloader() {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const MIN = reduce ? 300 : 2200, MAX = 6000;
    const t0 = performance.now();
    let ready = false, closed = false;
    document.documentElement.classList.add('is-loading');

    const close = () => {
      if (closed) return;
      closed = true;
      setProgress(100);
      setLeaving(true);
      document.documentElement.classList.remove('is-loading');
      setTimeout(() => setGone(true), 900);
    };
    const tryClose = () => {
      const wait = Math.max(0, MIN - (performance.now() - t0));
      setTimeout(close, wait);
    };
    const onProgress = (e) => setProgress((p) => Math.max(p, Math.min(99, e.detail)));
    const onReady = () => { ready = true; tryClose(); };
    window.addEventListener('nv:progress', onProgress);
    window.addEventListener('nv:ready', onReady);
    const fallback = setTimeout(close, MAX);
    return () => {
      window.removeEventListener('nv:progress', onProgress);
      window.removeEventListener('nv:ready', onReady);
      clearTimeout(fallback);
      document.documentElement.classList.remove('is-loading');
    };
  }, []);

  if (gone) return null;
  return (
    <div className={'preloader' + (leaving ? ' leaving' : '')} aria-hidden={leaving} role="status" aria-label={t.loading}>
      <div className="pre-inner">
        {/* il logo si scopre da sinistra a destra, seguendo le due frecce */}
        <img className="pre-brand" src={MEDIA.logoLight} alt="" width="917" height="107" />
        <div className="pre-bar"><span style={{ width: progress + '%' }} /></div>
      </div>
    </div>
  );
}
