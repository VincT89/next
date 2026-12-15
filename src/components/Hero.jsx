import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { MEDIA } from '../config/media.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';

/* Momenti del racconto in base all'avanzamento dello scroll (0 → 1) */
// Video (10,1 s): obiettivo 0–2,4 s · strada con furgone e insegna 2,4–5,6 s · feed sul telefono 5,6–7,9 s · logo 7,9–10,1 s
function beatFor(p) {
  if (p < 0.03) return 0;
  if (p < 0.24) return 1; // obiettivo
  if (p < 0.55) return 2; // strada, furgone e insegna
  if (p < 0.78) return 3; // telefono
  return 4; // finale: solo il logo
}

export default function Hero() {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const [beat, setBeat] = useState(0);
  const [loaded, setLoaded] = useState(0); // 0-100
  const [ready, setReady] = useState(false);

  // Scarica il video intero in memoria: ogni fotogramma è subito disponibile durante lo scroll
  useEffect(() => {
    const video = videoRef.current;
    const mobile = window.matchMedia('(max-width: 820px), (max-aspect-ratio: 4/5)').matches;
    const src = mobile ? MEDIA.heroMobile : MEDIA.heroDesktop;
    if (mobile) video.poster = MEDIA.heroPosterMobile; // finché il video non è pronto si vede il suo primo fotogramma
    let objectUrl = null;
    let cancelled = false;

    async function load() {
      try {
        const r = await fetch(src);
        if (!r.ok || !r.body) throw new Error(String(r.status));
        const total = Number(r.headers.get('Content-Length')) || 0;
        const reader = r.body.getReader();
        const chunks = [];
        let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
          if (total && !cancelled) {
            const pct = Math.round((got / total) * 100);
            setLoaded(pct);
            window.dispatchEvent(new CustomEvent('nv:progress', { detail: pct }));
          }
        }
        if (cancelled) return;
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
        video.src = objectUrl;
      } catch (e) {
        video.src = src; // streaming diretto se il download non è consentito
      }
      if (!cancelled) { setReady(true); window.dispatchEvent(new Event('nv:ready')); }
    }
    load();
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, []);

  // Collega il tempo del video allo scroll
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const reduce = prefersReducedMotion();
    let duration = 0, current = 0, seeking = false, raf = 0, lastBeat = -1, playing = null;
    const root = document.documentElement;

    const onMeta = () => {
      duration = video.duration || 20;
      video.play().then(() => video.pause()).catch(() => {});
    };
    const onSeeked = () => { seeking = false; };
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('seeked', onSeeked);

    const tick = () => {
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      if (barRef.current) barRef.current.style.width = (p * 100).toFixed(2) + '%';
      if (duration) {
        const target = p * (duration - 0.05);
        current += (target - current) * (reduce ? 1 : 0.18);
        if (!seeking && Math.abs(video.currentTime - current) > 1 / 48) {
          seeking = true;
          try { video.currentTime = current; } catch (e) { seeking = false; }
        }
      }
      // l'intestazione resta nascosta mentre il video scorre e compare quando arriva alla fine
      const nowPlaying = p < 0.97 && r.bottom > 0;
      if (nowPlaying !== playing) { playing = nowPlaying; root.classList.toggle('hero-playing', nowPlaying); }
      const b = beatFor(p);
      if (b !== lastBeat) { lastBeat = b; setBeat(b); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('hero-playing');
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('seeked', onSeeked);
    };
  }, []);

  const beats = [
    { tag: t.beat1Tag, text: t.beat1 },
    { tag: t.beat2Tag, text: t.beat2 },
    { tag: t.beat3Tag, text: t.beat3 }
  ];

  return (
    <section ref={sectionRef} className={'hero' + (beat === 4 ? ' at-end' : '')} id="hero" aria-label="Next Visual">
      <div className="hero-sticky">
        <video ref={videoRef} className="hero-video" muted playsInline preload="auto" poster={MEDIA.heroPoster} aria-hidden="true" />
        <div className={'hero-loading' + (ready ? ' done' : '')} aria-hidden="true"><span style={{ width: loaded + '%' }} /></div>
        <div className="hero-shade" />

        <div className={'hero-beat' + (beat === 0 ? ' is-active' : '')}>
          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1 className="hero-title">
            <span className="w">{t.w1}</span>
            <span className="w">{t.w2}</span>
            <span className="w red">{t.w3}</span>
          </h1>
        </div>

        <p className={'scroll-hint' + (beat === 0 ? ' is-active' : '')}>
          <span className="cubes" aria-hidden="true"><i /><i /><i /></span>
          <span className="sr-only">{t.scrollHint}</span>
        </p>

        {beats.map((b, i) => (
          <div key={b.tag} className={'hero-beat' + (beat === i + 1 ? ' is-active' : '')}>
            <p className="beat-tag">{b.tag}</p>
            <p className="beat-text">{b.text}</p>
          </div>
        ))}

        <div className="hero-progress" aria-hidden="true"><span ref={barRef} /></div>
      </div>
    </section>
  );
}
