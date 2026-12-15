/* Aree e servizi di Nextvisual.
   Fonte dei testi italiani: progetto next-visual-studio (src/content.cjs), ricavato dal brief
   "Architettura del sito e piano SEO" del 1 ottobre 2026. Nessun progetto, risultato o prezzo inventato.
   Le traduzioni stanno in i18n/areas.<lingua>.js e vengono unite qui sotto. */
import EN from './i18n/areas.en.js';
import DE from './i18n/areas.de.js';
import NL from './i18n/areas.nl.js';

const BASE = [
  {
    "id": "digital-marketing",
    "slugs": {
      "it": "digital-marketing",
      "en": "digital-marketing",
      "de": "digital-marketing",
      "nl": "digitale-marketing"
    },
    "image": "/assets/services/strategia-marketing.webp",
    "content": {
      "it": {
        "title": "Digital Marketing",
        "short": "Strategia e direzione",
        "headline": "Prima la direzione. Poi il movimento.",
        "intro": "Dare una direzione alla comunicazione significa scegliere a chi rivolgersi, che cosa dire e su quali canali investire. La strategia tiene insieme queste decisioni.",
        "body": "Analisi, posizionamento e piano operativo sono il punto di partenza per coordinare contenuti, social e advertising. Gli strumenti si scelgono in funzione del progetto, del pubblico e delle risorse disponibili.",
        "scope": "Il piano definisce priorità e attività. La produzione dei contenuti e la gestione delle campagne vengono concordate in base al perimetro del progetto."
      }
    },
    "services": [
      {
        "id": "strategia-marketing",
        "slugs": {
          "it": "strategia-marketing",
          "en": "marketing-strategy",
          "de": "marketingstrategie",
          "nl": "marketingstrategie"
        },
        "image": "/assets/services/strategia-marketing.webp",
        "related": [
          "brand-identity",
          "meta-ads"
        ],
        "content": {
          "it": {
            "title": "Strategia e consulenza marketing",
            "heading": "Una direzione chiara, prima di scegliere i canali.",
            "intro": "Per aziende che devono mettere a fuoco il proprio posizionamento, lanciare una proposta o rendere coerenti attività di comunicazione già avviate.",
            "lead": "Il piano comincia dal contesto.",
            "text": "Prodotti, pubblico e concorrenza aiutano a capire dove concentrare gli sforzi. L’analisi serve a formulare scelte utili: un messaggio riconoscibile, canali pertinenti e obiettivi da misurare.",
            "activities": [
              {
                "t": "Analisi e posizionamento",
                "d": "Lettura dell’offerta, dei destinatari e della comunicazione esistente per individuare la direzione del brand."
              },
              {
                "t": "Obiettivi e priorità",
                "d": "Definizione degli obiettivi e delle attività su cui concentrare tempo e investimento."
              },
              {
                "t": "Piano operativo",
                "d": "Coordinamento di canali, contenuti e campagne in un piano di lavoro condiviso."
              }
            ],
            "method": "Il confronto parte dai materiali disponibili e dalle esigenze dell’azienda. Le scelte strategiche vengono tradotte in un piano operativo, con attività e criteri di verifica concordati.",
            "faq": [
              {
                "q": "Serve avere già un’identità di marca?",
                "a": "È utile condividere logo, materiali e comunicazione esistente. Se l’identità deve essere definita o aggiornata, la strategia può essere coordinata con il lavoro di branding."
              },
              {
                "q": "La consulenza comprende la gestione dei canali?",
                "a": "Consulenza, produzione e gestione sono attività differenti. Il preventivo precisa quali attività vengono comprese nel progetto."
              }
            ]
          }
        }
      }
    ]
  },
  {
    "id": "social-media",
    "slugs": {
      "it": "social-media",
      "en": "social-media",
      "de": "social-media",
      "nl": "social-media"
    },
    "image": "/assets/services/gestione-social-media.webp",
    "content": {
      "it": {
        "title": "Social Media",
        "short": "Presenza e relazione",
        "headline": "Una presenza che si riconosce.",
        "intro": "I canali social hanno bisogno di una linea editoriale, contenuti pertinenti e continuità. Ogni pubblicazione deve avere un motivo per esserci.",
        "body": "La gestione collega piano editoriale, pubblicazione e relazione con la community. I canali e i formati vengono scelti sulla base del pubblico e degli obiettivi dell’azienda.",
        "scope": "La produzione di foto e video e l’investimento in campagne pubblicitarie sono definiti nel progetto. Gestione del profilo e advertising restano attività distinte."
      }
    },
    "services": [
      {
        "id": "gestione-social-media",
        "slugs": {
          "it": "gestione-social-media",
          "en": "social-media-management",
          "de": "social-media-betreuung",
          "nl": "social-media-beheer"
        },
        "image": "/assets/services/gestione-social-media.webp",
        "related": [
          "reel-video-social",
          "meta-ads"
        ],
        "content": {
          "it": {
            "title": "Gestione social media",
            "heading": "Il tuo brand, con continuità.",
            "intro": "Una gestione coordinata dei profili aziendali: dal piano editoriale alle pubblicazioni, dalla community alla lettura dei risultati.",
            "lead": "Una linea editoriale, anche quando cambia il formato.",
            "text": "Temi, tono e linguaggio visivo danno coerenza ai contenuti. Il piano tiene conto dei canali scelti e dei materiali disponibili, senza replicare automaticamente lo stesso messaggio ovunque.",
            "activities": [
              {
                "t": "Piano editoriale",
                "d": "Scelta dei temi, organizzazione dei contenuti e programmazione delle pubblicazioni."
              },
              {
                "t": "Pubblicazione e community",
                "d": "Gestione dei contenuti e delle interazioni secondo modalità, canali e responsabilità concordati."
              },
              {
                "t": "Report e lettura dei dati",
                "d": "Analisi dell’andamento dei profili per valutare i contenuti e orientare le attività successive."
              }
            ],
            "method": "Si parte dai profili e dagli obiettivi dell’azienda. Il piano editoriale viene condiviso prima della pubblicazione; il confronto sui dati accompagna l’evoluzione dei contenuti.",
            "faq": [
              {
                "q": "Quali social vengono gestiti?",
                "a": "I canali vengono scelti in base al pubblico e al progetto. Non è necessario essere presenti su ogni piattaforma."
              },
              {
                "q": "Foto, reel e campagne sono inclusi?",
                "a": "La gestione può essere coordinata con produzione di contenuti e advertising. Quantità, formati e attività incluse vengono specificati nel preventivo."
              }
            ]
          }
        }
      }
    ]
  },
  {
    "id": "advertising",
    "slugs": {
      "it": "advertising",
      "en": "advertising",
      "de": "werbung",
      "nl": "adverteren"
    },
    "image": "/assets/services/meta-ads.webp",
    "content": {
      "it": {
        "title": "Advertising",
        "short": "Campagne e obiettivi",
        "headline": "Il messaggio giusto ha una destinazione.",
        "intro": "Campagne pubblicitarie con obiettivi, creatività e una destinazione coerente. Meta Ads e Google Ads rispondono a esigenze diverse e si valutano nel contesto del progetto.",
        "body": "Il lavoro comprende l’impostazione delle campagne, la gestione e l’ottimizzazione. La scelta del canale parte dal pubblico, dalla domanda e dall’obiettivo: contatti o vendite, secondo il progetto.",
        "scope": "Il compenso per la gestione è distinto dall’investimento pubblicitario destinato alle piattaforme. Budget, tracciamento e materiali vengono concordati prima dell’attivazione."
      }
    },
    "services": [
      {
        "id": "meta-ads",
        "slugs": {
          "it": "meta-ads",
          "en": "meta-ads",
          "de": "meta-ads",
          "nl": "meta-ads"
        },
        "image": "/assets/services/meta-ads.webp",
        "related": [
          "gestione-social-media",
          "reel-video-social"
        ],
        "content": {
          "it": {
            "title": "Meta Ads",
            "heading": "Dalla creatività alla campagna.",
            "intro": "Campagne su Facebook e Instagram che collegano pubblico, messaggio e obiettivo. La creatività lavora insieme all’impostazione e all’ottimizzazione.",
            "lead": "Un annuncio è parte di un percorso.",
            "text": "Il contenuto cattura l’attenzione; la destinazione deve mantenere la promessa. Per questo campagne, materiali e pagina di arrivo vengono valutati insieme.",
            "activities": [
              {
                "t": "Impostazione delle campagne",
                "d": "Definizione di obiettivi, pubblici e struttura delle campagne su Facebook e Instagram."
              },
              {
                "t": "Creatività e messaggi",
                "d": "Coordinamento degli annunci e dei formati con l’identità del brand e la proposta commerciale."
              },
              {
                "t": "Monitoraggio e ottimizzazione",
                "d": "Verifica dell’andamento, gestione del budget e aggiornamento delle campagne in base ai dati disponibili."
              }
            ],
            "method": "Prima dell’attivazione si condividono obiettivo, materiali, destinazione e investimento. La gestione prosegue con monitoraggio e ottimizzazione; eventuali attività di remarketing e tracciamento sono definite nel progetto.",
            "faq": [
              {
                "q": "Il budget pubblicitario è compreso nel compenso?",
                "a": "No: investimento sulla piattaforma e compenso di gestione sono voci distinte da concordare nel preventivo."
              },
              {
                "q": "Una campagna garantisce contatti o vendite?",
                "a": "I risultati dipendono anche da offerta, pubblico, investimento e percorso di conversione. Gli obiettivi guidano il lavoro, senza costituire una garanzia di risultato."
              }
            ]
          }
        }
      },
      {
        "id": "google-ads",
        "slugs": {
          "it": "google-ads",
          "en": "google-ads",
          "de": "google-ads",
          "nl": "google-ads"
        },
        "image": "/assets/services/google-ads.webp",
        "related": [
          "strategia-marketing",
          "meta-ads"
        ],
        "content": {
          "it": {
            "title": "Google Ads",
            "heading": "Quando la ricerca incontra la tua offerta.",
            "intro": "Campagne Google Ads orientate a contatti o vendite, progettate in relazione all’offerta dell’azienda e alla domanda da intercettare.",
            "lead": "La destinazione conta quanto l’annuncio.",
            "text": "Un messaggio pertinente deve portare a una pagina capace di rispondere alla ricerca. Obiettivi, annunci e percorso sul sito vengono quindi valutati come parti dello stesso progetto.",
            "activities": [
              {
                "t": "Obiettivi e struttura",
                "d": "Impostazione delle campagne in funzione dell’offerta e del tipo di conversione da perseguire."
              },
              {
                "t": "Annunci e destinazioni",
                "d": "Coordinamento dei messaggi pubblicitari con le pagine di arrivo e i contenuti dell’azienda."
              },
              {
                "t": "Budget e misurazione",
                "d": "Gestione e ottimizzazione delle campagne sulla base dell’investimento e dei dati disponibili."
              }
            ],
            "method": "L’attivazione parte da un confronto sull’offerta, sulle pagine disponibili e sugli obiettivi. Il progetto definisce anche il monitoraggio delle conversioni e gli accessi necessari alla gestione.",
            "faq": [
              {
                "q": "Gestione e investimento pubblicitario sono separati?",
                "a": "Sì. Il budget destinato a Google e il compenso per la gestione vengono indicati separatamente."
              },
              {
                "q": "Serve già un sito?",
                "a": "È necessario valutare una destinazione coerente con la campagna. Il sito o la pagina disponibile vengono analizzati prima di definire il progetto."
              }
            ]
          }
        }
      }
    ]
  },
  {
    "id": "content-creation",
    "slugs": {
      "it": "content-creation",
      "en": "content-creation",
      "de": "content-creation",
      "nl": "contentcreatie"
    },
    "image": "/assets/services/reel-video-social.webp",
    "content": {
      "it": {
        "title": "Content Creation",
        "short": "Immagini e movimento",
        "headline": "Qualcosa che valga la pena guardare.",
        "intro": "Contenuti pensati per il linguaggio e il formato in cui saranno visti. L’idea, le immagini e il montaggio devono sostenere lo stesso messaggio.",
        "body": "Reel e video social trasformano un tema in un contenuto verticale. La produzione viene progettata in funzione del brand, dei canali e dei materiali da realizzare.",
        "scope": "La creazione dei contenuti è distinta dalla gestione continuativa dei profili. Riprese, trasferte e materiali da fornire vengono concordati in base al progetto."
      }
    },
    "services": [
      {
        "id": "reel-video-social",
        "slugs": {
          "it": "reel-video-social",
          "en": "reels-social-video",
          "de": "reels-social-media-videos",
          "nl": "reels-social-video"
        },
        "image": "/assets/services/reel-video-social.webp",
        "related": [
          "gestione-social-media",
          "meta-ads"
        ],
        "content": {
          "it": {
            "title": "Reel e video social",
            "heading": "Una buona idea deve reggere anche in verticale.",
            "intro": "Produzione di contenuti video verticali per i social: un messaggio leggibile, un ritmo pertinente e un’identità riconoscibile.",
            "lead": "Prima di riprendere, capire cosa raccontare.",
            "text": "Un prodotto, una persona o un’attività richiedono scelte diverse. La preparazione mette a fuoco il tema, il formato e i materiali necessari per arrivare al contenuto finale.",
            "activities": [
              {
                "t": "Idea e preparazione",
                "d": "Definizione del messaggio e dell’impostazione del contenuto in relazione al canale e all’obiettivo."
              },
              {
                "t": "Produzione",
                "d": "Organizzazione dei materiali e delle riprese previste nel progetto, con modalità concordate."
              },
              {
                "t": "Montaggio e formato",
                "d": "Lavorazione del video per il formato verticale e per gli utilizzi definiti nel brief."
              }
            ],
            "method": "Il brief chiarisce soggetti, contesto, materiali e destinazione del contenuto. Quantità, durata, riprese e revisioni vengono definite prima della produzione.",
            "faq": [
              {
                "q": "Vi occupate anche della pubblicazione?",
                "a": "La produzione del video e la gestione dei profili sono servizi distinti. La pubblicazione può essere prevista nel progetto di gestione social."
              },
              {
                "q": "Le riprese possono svolgersi nella nostra sede?",
                "a": "La possibilità di effettuare riprese in sede, le località servite e le eventuali trasferte vanno concordate prima del preventivo."
              }
            ]
          }
        }
      }
    ]
  },
  {
    "id": "branding-grafica",
    "slugs": {
      "it": "branding-grafica",
      "en": "branding-graphic-design",
      "de": "branding-grafikdesign",
      "nl": "branding-grafisch-ontwerp"
    },
    "image": "/assets/services/brand-identity.webp",
    "content": {
      "it": {
        "title": "Branding & Graphic Design",
        "short": "Segno e identità",
        "headline": "Riconoscibile, prima ancora di essere letto.",
        "intro": "Un’identità visiva collega logo, colori, caratteri e applicazioni. È il sistema che rende riconoscibile il brand quando cambiano il formato e il contesto.",
        "body": "Il progetto può partire da un nuovo marchio, aggiornare un logo esistente o costruire un’identità coordinata. La grafica traduce le scelte del brand nei materiali che usa ogni giorno.",
        "scope": "Logo e brand identity hanno perimetri differenti. File, applicazioni, materiali e linee guida vengono definiti nel brief e precisati nel preventivo."
      }
    },
    "services": [
      {
        "id": "brand-identity",
        "slugs": {
          "it": "brand-identity",
          "en": "brand-identity",
          "de": "markenidentitaet",
          "nl": "merkidentiteit"
        },
        "image": "/assets/services/brand-identity.webp",
        "related": [
          "creazione-loghi",
          "car-wrapping"
        ],
        "content": {
          "it": {
            "title": "Brand identity",
            "heading": "Un segno diventa un sistema.",
            "intro": "Identità visiva, palette, tipografia e immagine coordinata per dare coerenza alle diverse espressioni del brand.",
            "lead": "La riconoscibilità vive nelle applicazioni.",
            "text": "L’identità deve funzionare sui materiali reali: una pagina, un documento, un contenuto digitale. Le scelte visive acquistano valore quando sono chiare da utilizzare.",
            "activities": [
              {
                "t": "Sistema visivo",
                "d": "Definizione di colori, tipografia e linguaggio grafico in relazione al posizionamento del brand."
              },
              {
                "t": "Immagine coordinata",
                "d": "Progettazione dei materiali concordati, come biglietti da visita, carta intestata e applicazioni digitali."
              },
              {
                "t": "Linee guida",
                "d": "Indicazioni per mantenere coerenza nell’utilizzo degli elementi dell’identità."
              }
            ],
            "method": "Il lavoro parte dal brand e dai suoi utilizzi. La direzione visiva viene sviluppata e verificata sulle applicazioni previste, fino alla preparazione dei materiali e delle indicazioni d’uso concordate.",
            "faq": [
              {
                "q": "Il logo è incluso nella brand identity?",
                "a": "Il progetto può includere un logo nuovo, un restyling o partire dal marchio esistente. Il perimetro viene definito nel brief."
              },
              {
                "q": "Possiamo partire da materiali già esistenti?",
                "a": "Sì, il materiale disponibile aiuta a capire quali elementi mantenere e quali aggiornare. Non ogni progetto richiede di ricominciare da zero."
              }
            ]
          }
        }
      },
      {
        "id": "creazione-loghi",
        "slugs": {
          "it": "creazione-loghi",
          "en": "logo-design",
          "de": "logodesign",
          "nl": "logo-ontwerp"
        },
        "image": "/assets/services/creazione-loghi.webp",
        "related": [
          "brand-identity",
          "insegne-pubblicitarie"
        ],
        "content": {
          "it": {
            "title": "Creazione e restyling loghi",
            "heading": "Un segno che ti appartiene.",
            "intro": "Progettazione e aggiornamento del logo, con attenzione alla sua leggibilità e alle applicazioni previste.",
            "lead": "Nuovo marchio o evoluzione di quello che c’è.",
            "text": "Un logo può nascere da un nuovo progetto o accompagnare un cambiamento dell’azienda. Nel restyling è importante capire quali elementi conservano valore e quali richiedono una revisione.",
            "activities": [
              {
                "t": "Direzione del marchio",
                "d": "Confronto su identità, destinatari e contesti di utilizzo per orientare il lavoro grafico."
              },
              {
                "t": "Disegno e restyling",
                "d": "Sviluppo del segno e del logotipo, oppure aggiornamento del marchio esistente."
              },
              {
                "t": "Applicazioni",
                "d": "Verifica del logo negli utilizzi concordati e preparazione dei materiali previsti dal progetto."
              }
            ],
            "method": "La progettazione procede dal brief alla definizione del marchio. Le verifiche sui formati e sui supporti aiutano a valutare il segno prima della consegna.",
            "faq": [
              {
                "q": "È necessario cambiare completamente il logo?",
                "a": "Non sempre. Un restyling può conservare gli elementi riconoscibili e intervenire sugli aspetti che limitano l’uso del marchio."
              },
              {
                "q": "Il progetto comprende tutta l’immagine coordinata?",
                "a": "Il logo è una parte dell’identità visiva. Palette, tipografia, materiali e linee guida estese possono essere inclusi in un progetto di brand identity."
              }
            ]
          }
        }
      }
    ]
  },
  {
    "id": "veicoli-impianti-allestimenti",
    "slugs": {
      "it": "veicoli-impianti-allestimenti",
      "en": "vehicles-signs-installations",
      "de": "fahrzeuge-schilder-installationen",
      "nl": "voertuigen-borden-installaties"
    },
    "image": "/assets/services/car-wrapping.webp",
    "content": {
      "it": {
        "title": "Allestimenti pubblicitari",
        "short": "Presenza nello spazio",
        "headline": "Il brand esce dallo schermo.",
        "intro": "Veicoli e insegne trasformano superfici e luoghi in punti di contatto con il brand. La grafica deve essere leggibile, coerente e adatta al supporto.",
        "body": "Il progetto tiene conto delle dimensioni, dei materiali e delle condizioni di utilizzo. Car wrapping e insegne hanno esigenze differenti, da valutare prima della realizzazione.",
        "scope": "Progettazione, produzione, posa e assistenza vengono precisate nel preventivo. Località, disponibilità di intervento ed eventuali trasferte devono essere confermate per il singolo progetto."
      }
    },
    "services": [
      {
        "id": "car-wrapping",
        "slugs": {
          "it": "car-wrapping",
          "en": "vehicle-wrapping",
          "de": "fahrzeugfolierung",
          "nl": "autobelettering"
        },
        "image": "/assets/services/car-wrapping.webp",
        "related": [
          "brand-identity",
          "insegne-pubblicitarie"
        ],
        "content": {
          "it": {
            "title": "Car wrapping e veicoli aziendali",
            "heading": "La tua identità, in movimento.",
            "intro": "Decorazione di auto, furgoni e flotte aziendali, con soluzioni complete o parziali da valutare sul veicolo e sull’obiettivo di comunicazione.",
            "lead": "Una superficie reale, con regole proprie.",
            "text": "Porte, giunzioni, curve e distanze di lettura condizionano il progetto. La grafica deve mantenere il messaggio chiaro quando passa dal disegno al veicolo.",
            "activities": [
              {
                "t": "Studio grafico",
                "d": "Impostazione della decorazione in relazione al marchio, al messaggio e alle superfici del veicolo."
              },
              {
                "t": "Wrapping completo o parziale",
                "d": "Valutazione del tipo di intervento in base al mezzo, alle condizioni e al progetto."
              },
              {
                "t": "Realizzazione da concordare",
                "d": "Definizione delle attività di produzione e applicazione, della località e delle eventuali esigenze di assistenza."
              }
            ],
            "method": "Per formulare il progetto servono modello del veicolo, immagini delle superfici e indicazioni sul risultato desiderato. Materiali, condizioni del mezzo e modalità di applicazione vengono verificati prima della realizzazione.",
            "faq": [
              {
                "q": "È possibile decorare solo una parte del mezzo?",
                "a": "Il brief prevede soluzioni complete o parziali. La scelta dipende dal veicolo e dal progetto grafico."
              },
              {
                "q": "Dove viene eseguita l’applicazione?",
                "a": "Luogo, disponibilità, tempi ed eventuali trasferte vengono concordati per il singolo intervento. Non è prevista una copertura territoriale automatica."
              }
            ]
          }
        }
      },
      {
        "id": "insegne-pubblicitarie",
        "slugs": {
          "it": "insegne-pubblicitarie",
          "en": "business-signs",
          "de": "werbeschilder",
          "nl": "reclameborden"
        },
        "image": "/assets/services/insegne-pubblicitarie.webp",
        "related": [
          "creazione-loghi",
          "car-wrapping"
        ],
        "content": {
          "it": {
            "title": "Insegne pubblicitarie",
            "heading": "Renditi riconoscibile, anche da lontano.",
            "intro": "Progettazione di insegne luminose e non luminose, a partire dall’identità del brand e dal contesto in cui devono essere viste.",
            "lead": "Il contesto cambia il modo di leggere un marchio.",
            "text": "Dimensioni, visibilità e supporto orientano le scelte. L’insegna va progettata per il luogo in cui verrà utilizzata, oltre che per il suo aspetto grafico.",
            "activities": [
              {
                "t": "Progetto e leggibilità",
                "d": "Studio dell’impostazione grafica e delle dimensioni in relazione al marchio e al contesto."
              },
              {
                "t": "Soluzione luminosa o non luminosa",
                "d": "Valutazione della tipologia di insegna coerente con le esigenze del progetto."
              },
              {
                "t": "Produzione e posa da definire",
                "d": "Precisazione nel preventivo delle attività incluse, delle modalità di intervento e dell’eventuale assistenza."
              }
            ],
            "method": "Il confronto parte dal luogo, dalle misure e dai materiali disponibili. Condizioni del supporto, realizzazione, posa ed eventuali adempimenti vengono verificati prima di avviare l’intervento.",
            "faq": [
              {
                "q": "Il preventivo comprende anche la posa?",
                "a": "La posa e le altre attività devono essere indicate espressamente nel preventivo. Il perimetro dipende dal progetto e dalla località."
              },
              {
                "q": "Sono disponibili insegne luminose?",
                "a": "Il servizio comprende lo studio di soluzioni luminose e non luminose. La tipologia viene valutata in base al contesto e alle esigenze."
              }
            ]
          }
        }
      }
    ]
  }
];

const LANG_TEXT = { en: EN, de: DE, nl: NL };
for (const a of BASE) {
  for (const [lang, T] of Object.entries(LANG_TEXT)) {
    if (T.areas?.[a.id]) a.content[lang] = T.areas[a.id];
    for (const s of a.services) if (T.services?.[s.id]) s.content[lang] = T.services[s.id];
  }
}

export const AREAS = BASE;
export const SERVICES = BASE.flatMap((a) => a.services.map((s) => ({ ...s, area: a.id })));
