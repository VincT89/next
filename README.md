# Next Visual – sito (React + Vite)

Next Visual è il marchio di Sodano Consulting S.R.L. dedicato a marketing e comunicazione.
Il sito ha la stessa base tecnica del sito Sodano Consulting (React, Vite, prerendering, 4 lingue),
con il marchio, la palette e i contenuti di Next Visual.

## Avvio
```bash
npm install
npm run dev      # sviluppo su http://localhost:5173
npm run build    # versione per la pubblicazione nella cartella dist/ (con prerendering)
npm run preview  # prova la versione di produzione
```
Serve Node.js 18 o superiore.

## Contenuti
- Struttura e indirizzi dal brief "Architettura del sito e piano SEO" del 1 ottobre 2026:
  `/servizi/<area>/<servizio>/`, Chi siamo, Contatti, Richiedi preventivo, Agenzia di comunicazione a Bari,
  Privacy e Cookie. Italiano nella radice, inglese, tedesco e olandese sotto `/en/`, `/de/`, `/nl/`.
- Testi italiani di aree e servizi ripresi dal progetto `next-visual-studio`: `src/content/areas.js`.
  Traduzioni: `src/content/i18n/areas.<lingua>.js` (da far rileggere a un madrelingua).
- Testi dell'interfaccia: `src/i18n/translations.js`; pagine interne: `src/i18n/pages.js`.
- Le immagini dei servizi (`public/assets/services/`) sono illustrazioni generate per il sito,
  non lavori per clienti. Nessun progetto, risultato, prezzo o recensione è stato inventato.

## Struttura
```
src/
  App.jsx                  sceglie la pagina in base all'indirizzo
  router/routes.js         tutti gli indirizzi del sito nelle 4 lingue
  router/head.js           titolo, descrizione, canonical, hreflang e dati strutturati (Organization, BreadcrumbList)
  content/areas.js         6 aree e 9 servizi
  config/media.js          dominio, video, logo, recapiti e dati societari
  components/
    Hero.jsx               video guidato dallo scroll + frasi (10,1 s: obiettivo, strada, telefono, logo)
    Services.jsx           le sei aree in home
    LeadForm.jsx           modulo breve (aree) e completo (servizi, località, budget) per il preventivo
  pages/ServicePage.jsx    pagina servizio
  pages/Pages.jsx          indice servizi, pagina area, Chi siamo, Contatti, Preventivo, Bari
  legal/legalTexts.js      Privacy e Cookie Policy (stesso testo del sito Sodano Consulting)
  styles/global.css        tutti gli stili
public/
  assets/brand/            logo (pixel del file nextvisual.png fornito), icona con le due frecce
  assets/hero-*.mp4        video della home (desktop 1280x720, telefono 960x960)
  contact.php              invio del modulo
```

## Prima della pubblicazione
- Dominio: `SITE.url` in `src/config/media.js` è https://www.nextvisual.it con `indexable: true`
  (canonical, hreflang, sitemap e robots.txt puntano a quel dominio).
- Modulo: `public/contact.php` invia a info@sodanoconsulting.it con mittente noreply@sodanoconsulting.it.
  Provare l'invio sul server definitivo.
- Privacy e Cookie: stesso testo e stesso banner del sito Sodano Consulting (Accetta, Rifiuta, Personalizza).
  Google Analytics e Meta Pixel si caricano solo con il consenso e solo se configurati in `TRACKING`
  (`src/config/media.js`); finché sono vuoti non viene caricato nessuno strumento esterno.
- Profili social di Next Visual: `COMPANY.social` in `src/config/media.js`.
