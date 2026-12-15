import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { FORM } from '../config/media.js';
import { pathFor, areaOf, liveAreas, liveServicesOf } from '../router/routes.js';
import { AREAS, SERVICES } from '../content/areas.js';
import Reveal from './Reveal.jsx';

/* Modulo di richiesta: in home, in fondo alle pagine e, in versione completa, nella pagina Richiedi preventivo.
   service: servizio o area preselezionati; page: pagina da cui arriva la richiesta (va nell'email).
   full: aggiunge l'elenco completo dei servizi, la località e il budget (facoltativi, come previsto dal brief). */
const EMPTY = { name: '', company: '', email: '', phone: '', service: '', location: '', budget: '', message: '', consent: false, website: '' };

export default function LeadForm({ service = '', page = '', full = false }) {
  const { t, lang } = useLang();
  // nel modulo breve si sceglie l'area: un servizio preselezionato porta alla sua area
  const initial = full ? service : (AREAS.some((a) => a.id === service) ? service : areaOf(service)?.id || '');
  const [data, setData] = useState({ ...EMPTY, service: initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const startedAt = useRef(Date.now());
  const formRef = useRef(null);

  // nella pagina preventivo il servizio può arrivare dall'indirizzo (?servizio=meta-ads)
  useEffect(() => {
    if (!full) return;
    const q = new URLSearchParams(window.location.search).get('servizio');
    if (q && SERVICES.some((s) => s.id === q)) setData((d) => ({ ...d, service: q }));
  }, [full]);

  const labelOf = (k) => {
    if (!k) return '';
    if (k === 'other') return t.fServiceOther;
    const a = AREAS.find((x) => x.id === k);
    if (a) return a.content[lang]?.title || a.content.it.title;
    const s = SERVICES.find((x) => x.id === k);
    return s ? `${areaOf(k).content.it.title} – ${s.content.it.title}` : k;
  };
  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate() {
    const er = {};
    if (!data.name.trim()) er.name = t.fRequired;
    if (!data.email.trim()) er.email = t.fRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) er.email = t.fInvalidEmail;
    if (!data.message.trim()) er.message = t.fRequired;
    if (!data.consent) er.consent = t.fConsentRequired;
    return er;
  }

  async function submit(e) {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      formRef.current.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const r = await fetch(FORM.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, service: labelOf(data.service), page, lang, elapsed: Date.now() - startedAt.current })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || r.status);
      setStatus('ok');
      setData({ ...EMPTY, service: initial });
    } catch (err) {
      setStatus('error');
    }
  }

  const field = (k, lbl, props = {}) => (
    <label className={errors[k] ? 'has-error' : ''}>
      <span>{lbl}</span>
      {props.as === 'textarea'
        ? <textarea name={k} rows="5" value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? k + '-err' : undefined} />
        : <input name={k} value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? k + '-err' : undefined} {...props} />}
      {errors[k] && <em className="field-error" id={k + '-err'}>{errors[k]}</em>}
    </label>
  );

  return (
    <Reveal className="form-wrap">
      {status === 'ok' ? (
        <div className="form form-done" role="status">
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" fill="none" stroke="#0075FF" strokeWidth="2.5" /><path d="M17 29l7 7 15-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw" /></svg>
          <p className="lead">{t.fSuccess}</p>
          <button type="button" className="btn btn-ghost" onClick={() => { setStatus('idle'); startedAt.current = Date.now(); }}>{t.fNew}</button>
        </div>
      ) : (
        <form ref={formRef} className="form" onSubmit={submit} noValidate>
          {full && (
            <label>
              <span>{t.fService}</span>
              <select name="service" value={data.service} onChange={set('service')}>
                <option value="">–</option>
                {liveAreas(lang).map((a) => (
                  <optgroup key={a.id} label={a.content[lang].title}>
                    <option value={a.id}>{a.content[lang].title}</option>
                    {liveServicesOf(a.id, lang).map((s) => <option key={s.id} value={s.id}>{s.content[lang].title}</option>)}
                  </optgroup>
                ))}
                <option value="other">{t.fServiceOther}</option>
              </select>
            </label>
          )}
          <div className="row">
            {field('name', t.fName + ' *', { type: 'text', autoComplete: 'name' })}
            {field('company', t.fCompany, { type: 'text', autoComplete: 'organization' })}
          </div>
          <div className="row">
            {field('email', 'Email *', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
            {field('phone', t.fPhone, { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
          </div>
          {full && (
            <div className="row">
              {field('location', t.fLocation, { type: 'text', autoComplete: 'address-level2' })}
              {field('budget', t.fBudget, { type: 'text' })}
            </div>
          )}
          {!full && (
            <fieldset className="chips">
              <legend>{t.fService}</legend>
              {[...liveAreas(lang).map((a) => a.id), 'other'].map((k) => (
                <label key={k} className={'chip' + (data.service === k ? ' on' : '')}>
                  <input type="radio" name="service" value={k} checked={data.service === k} onChange={set('service')} />
                  {labelOf(k)}
                </label>
              ))}
            </fieldset>
          )}
          {field('message', t.fMsg + ' *', { as: 'textarea' })}

          {/* trappola anti-spam: invisibile alle persone, i bot la compilano */}
          <div className="hp" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} /></label>
          </div>

          <label className={'consent' + (errors.consent ? ' has-error' : '')}>
            <input type="checkbox" name="consent" checked={data.consent} onChange={set('consent')} aria-invalid={!!errors.consent} />
            <span>{t.fConsentPre} <a href={pathFor('privacy', lang)} target="_blank" rel="noopener">{t.fPrivacyLink}</a> {t.fConsentPost} *</span>
          </label>
          {errors.consent && <em className="field-error">{errors.consent}</em>}

          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.fSending : t.fSend}
          </button>
          {status === 'error' && <p className="form-error" role="alert">{t.fError}</p>}
        </form>
      )}
    </Reveal>
  );
}
