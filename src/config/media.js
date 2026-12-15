/* Indirizzo pubblico del sito: serve per canonical, hreflang e sitemap.
   indexable: false aggiungerebbe noindex a tutte le pagine (da usare solo su copie di prova). */
export const SITE = { url: 'https://www.nextvisual.it', indexable: true, name: 'Next Visual' };

/* Video e immagini del sito (cartella public/assets) */
export const MEDIA = {
  logoLight: '/assets/brand/logo-light.png',   // pixel del logo fornito, versione per fondo scuro
  logoDark: '/assets/brand/logo-dark.png',     // colori originali, per fondo chiaro
  mark: '/assets/brand/mark.png',              // solo le due frecce: favicon e piccoli spazi
  heroDesktop: '/assets/hero-desktop.mp4',     // 10,1 s: obiettivo → strada con furgone e insegna → feed sul telefono → logo. 1280x720, ogni fotogramma è chiave (scroll fluido)
  heroMobile: '/assets/hero-mobile.mp4',       // 540x960 verticale per telefono, ogni fotogramma è chiave
  heroPoster: '/assets/hero-poster.jpg',
  heroPosterMobile: '/assets/hero-poster-mobile.jpg', // primo fotogramma del video verticale
};

/* Nextvisual è un marchio di Sodano Consulting S.R.L.: i recapiti sono quelli della società
   (come nel progetto next-visual-studio, fonte: pagine Contatti e About di sodanoconsulting.it, verifica 8 ottobre 2026). */
export const CONTACTS = {
  email: 'info@sodanoconsulting.it',
  pec: 'sodanoconsulting@pec.it',
  offices: [
    { key: 'officeMain', city: 'Valenzano (BA)', address: 'Via Eduardo De Filippo, 4 · 70010 Valenzano (BA)', phone: '+39 334 104 3006', phoneHref: 'tel:+393341043006', map: 'https://www.google.com/maps/search/?api=1&query=Via+Eduardo+De+Filippo+4+70010+Valenzano+BA' }
  ]
};

/* Dati societari (obbligatori nel footer di un sito aziendale italiano) */
export const COMPANY = {
  name: 'Sodano Consulting S.R.L.',
  address: 'Via Eduardo De Filippo, 4 · 70010 Valenzano (BA)',
  vat: '08962440726',
  capital: '10.000 €',
  social: [],   // profili social di Nextvisual, da aggiungere quando esistono
  rea: null
};

/* Strumenti di statistica e marketing: nessuno, come deciso per Nextvisual ("nessun tracciamento").
   Se un giorno se ne aggiungono, il banner chiede il consenso e le informative vanno aggiornate. */
export const TRACKING = {
  ga4Id: null,
  metaPixelId: null
};

/* Modulo contatti e preventivo (vedi public/contact.php) */
export const FORM = {
  endpoint: '/contact.php'
};
