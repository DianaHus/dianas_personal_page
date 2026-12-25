// Importiamo il tipo `Translations` da `en.ts`.
// In questo modo TypeScript garantisce che `it` abbia esattamente le stesse chiavi
// di `en` — se ci dimentichiamo di tradurre qualcosa, errore a compile time.
import type { Translations } from './en'

export const it: Translations = {
  nav: {
    about: 'Chi sono',
    projects: 'I Miei Progetti',
    experience: 'Il Mio Percorso',
    events: 'Hackathon & Eventi',
    contacts: 'Contattami :)',
  },

  hero: {
    greeting: 'Puoi Chiamarmi\u00A0"Di"',
    role: 'Diana Husanu, Computer Engineer @ Empatica',
    tagline: 'Codice che funziona (quasi) sempre, a colpi di curiosità e caffeina.',
  },

  about: {
    title: 'Chi sono',
    bio: [
      "Ingegnera informatica. Nel tempo libero vado agli hackathon, quindi forse ho frainteso il concetto di tempo libero.",
      "Nel 2026 ne ho fatti parecchi. Il primo l'ho vinto, e da lì è stato difficile smettere. Per l'ultimo ho vissuto cinque giorni in un cubo di vetro a Zurigo. Volontariamente.",
      "Lavoro in Empatica, che sviluppa wearable medicali per la ricerca clinica. Ho iniziato nel team Data, dove ho automatizzato un lavoro manuale che nessuno voleva fare. Ora se ne occupa quasi tutto il codice, che per il momento non si è lamentato. Adesso sono in Mobile, ma lavoro anche con il team firmware: un team solo mi sembrava poco.",
      "Ho studiato al Politecnico di Torino. Ho iniziato programmando in C e, nonostante questo, ho continuato. Per la tesi ho portato in realtà virtuale le tolleranze dei componenti di un'auto: molto tedioso, molto soddisfacente.",
      "Vivo a Milano da poco e sto ferma il meno possibile: palestra, passeggiate, disegno, chiacchierate che durano ore. Sto anche imparando a meditare. Sta andando come potete immaginare.",
      "Prossimi obiettivi: un corso di disegno e il beach volley. Milano non ha il mare, ma non mi sembra un buon motivo per rinunciare. Se vi manca una persona in squadra, scrivetemi.",
    ],
    loves: {
      title: 'Cose che adoro',
      items: [
        'La dark mode (ovviamente)',
        'I notebook Python che diventano esperimenti',
        'Le brioche della domenica mattina',
        'Imparare nuove tecnologie solo per il gusto di farlo',
        'Giocare con i modelli di AI finché non succede qualcosa di interessante',
      ],
    },
    dislikes: {
      title: 'Cose di cui farei a meno',
      items: [
        'I bug che spariscono quando provi a mostrarli',
        'La documentazione ferma a due versioni fa',
        'Le soluzioni inutilmente complicate',
        'Richieste tipo "Solo una modifica veloce"',
      ],
    },
    german: {
      title: "Ciaooo! Capisco solo «stazione»",
      text: "Giuro che è un vero modo di dire tedesco: significa «non ci capisco niente». Sto imparando, un gufo verde alla volta.",
      streakLabel: "giorni di fila su Duolingo",
      linkLabel: "Seguimi su Duolingo",
    },
  },

  projects: {
    title: 'I miei progetti',
    subtitle:
      'Cose che ho costruito: alcune accademiche, alcune per divertimento, alcune perché non riuscivo a dormire.',
    githubLabel: 'GitHub',
    demoLabel: 'Demo live',
    detailsLabel: 'Dettagli',
    items: [
      {
        title: 'Anomaly Detection (MVTec AD)',
        description:
          'Pipeline di anomaly detection e localizzazione di difetti di produzione su immagini, addestrata solo su campioni conformi (setting one-class / cold-start). Approccio PatchCore-style: descrittori di patch estratti da una ResNet18 pre-addestrata su ImageNet e congelata, memory bank dei patch "normali" e anomaly score come distanza k-NN. Sulla categoria "bottle": AUROC a livello immagine 0.994.',
        stack: ['Python', 'PyTorch', 'torchvision', 'scikit-learn', 'OpenCV', 'Google Colab'],
        github: 'https://github.com/DianaHus/anomaly-detection-mvtec',
        demo: null,
        image: null,
        features: [
          'Feature extraction con ResNet18 pre-addestrata e congelata, troncata a layer2 (nessun training)',
          'Memory bank dei patch normali e anomaly score come distanza media ai k vicini più prossimi',
          'Heatmap di localizzazione del difetto e maschera binaria via smoothing gaussiano, soglia a percentile e operazioni morfologiche',
          'Valutazione a livello immagine (AUROC 0.994) e a livello pixel (IoU, Dice) secondo la convenzione MVTec AD',
          'Notebook eseguibile end-to-end su GPU Colab gratuita, con markdown esplicativi per ogni sezione',
        ],
      },
      {
        title: 'VR Tolerance Chain Analysis',
        description:
          'Progetto di tesi magistrale (concluso). Plugin Python per Autodesk VRED che analizza i dati di tolleranza da 3DCS e visualizza le misure di gap e flush su componenti automotive direttamente nella scena 3D.',
        stack: ['Python', 'Autodesk VRED', '3DCS', 'pandas', 'VR'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Parsing delle tabelle 3DCS con pandas per dati di tolleranza gap e flush',
          'Posizionamento di sfere 3D interattive alle coordinate esatte delle misure in VRED',
          'Click su una sfera per ispezionare i dettagli e selezionarla per l\'export',
          'Generazione del file di input per il plugin nVIZ Perceived Quality Plugin',
          'Visualizzazione in VR delle deformazioni geometriche a tolleranza min/max/media',
        ],
      },
      {
        title: 'TravelMates',
        description:
          'Backend REST API per la gestione di viaggi di gruppo: spese condivise con calcolo automatico dei debiti ottimizzato per ridurre al minimo le transazioni, pianificazione attività, archivio documenti e note di gruppo.',
        stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Cloudinary', 'Mailgun'],
        github: 'https://github.com/DianaHus/backend-travelmates',
        demo: null,
        image: null,
        features: [
          'Autenticazione JWT con tre livelli di permesso (Admin, Organizer, Traveler)',
          'Spese condivise e personali con suddivisione automatica e ottimizzazione debiti',
          'Calendario attività con conferma e cancellazione prenotazioni',
          'Upload documenti e ricerca full-text tramite Cloudinary',
          'Notifiche email asincrone via Mailgun (inviti, spese, pagamenti)',
        ],
      },
      {
        title: 'Music Mood Classifier',
        description:
          'Rete neurale che classifica i brani in categorie di mood (energetico, malinconico, calmo, felice) usando feature audio estratte tramite Spotify API (tempo, energy, valence, danceability). La pipeline include raccolta dati, preprocessing, training del modello e confronto con classificatori baseline (RandomForest, SVM). Deploy come endpoint REST con FastAPI. In corso.',
        stack: ['Python', 'PyTorch', 'scikit-learn', 'Spotify API', 'FastAPI'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Integrazione Spotify API per feature audio a livello traccia',
          'Pipeline ML end-to-end: raccolta, preprocessing, training e valutazione',
          'Benchmark del modello contro baseline RandomForest e SVM',
          'Endpoint REST per inferenza realizzato con FastAPI',
        ],
      },
      {
        title: 'Stuff Happens',
        description:
          "Applicazione full stack ispirata al gioco \"Shit Happens\", con tema originale \"Transportation Woes\". Pescate una carta e posizionatela nell'ordine corretto per indice di sfiga: 3 errori e si perde, 3 corrette di fila e si vince.",
        stack: ['Node.js', 'Express.js', 'React', 'JavaScript', 'SQLite'],
        github: 'https://github.com/DianaHus/exam-Web-Applications-1-Stuff-Happens',
        demo: null,
        image: null,
        features: [
          'Autenticazione utenti con sessioni persistenti su SQLite',
          'Timer per turno: scade il tempo e si perde la domanda',
          'Massimo 3 tentativi per carta prima del game over',
          'Storico partite consultabile per gli utenti loggati',
          'Carte visualizzate e ordinate per indice di sfiga',
        ],
      },
    ],
  },

  experience: {
    title: 'Formazione & Esperienza',
    education: {
      title: 'Formazione',
      items: [
        {
          year: 'Dic 2022 – Lug 2026',
          title: 'Laurea Magistrale in Ingegneria Informatica – Percorso Software',
          place: 'Politecnico di Torino',
          description:
            'Percorso avanzato focalizzato sulla progettazione e gestione di sistemi software complessi. Il percorso Software approfondisce architettura, qualità del codice e manutenzione di progetti che coinvolgono team numerosi.',
        },
        {
          year: 'Ott 2018 – Dic 2022',
          title: 'Laurea Triennale in Ingegneria Informatica',
          place: 'Politecnico di Torino',
          description:
            'Percorso triennale focalizzato su ingegneria del software, sistemi informatici e infrastrutture digitali. Copre algoritmi, sistemi operativi, basi di dati e metodologie di sviluppo software, in uno dei principali atenei tecnici d\'Italia.',
        },
        {
          year: '2026',
          title: 'Google Machine Learning Crash Course',
          place: 'Google Developers (online)',
          description:
            'Corso online sui fondamenti del machine learning: supervised learning, reti neurali e applicazioni pratiche.',
        },
      ],
    },
    work: {
      title: 'Esperienza',
      items: [
        {
          year: 'Set 2026 – In corso',
          title: 'Graduate Engineer',
          place: 'Empatica, Milano',
          description:
            "Graduate Program in un'azienda che sviluppa wearable medicali per la ricerca clinica e il monitoraggio dei pazienti. Rotazione in Data (conclusa): ho automatizzato un processo manuale che richiedeva 8 ore al mese a una persona del team, a turno, portandolo a 30-60 minuti e azzerando il backlog. Ne mantengo l'ownership. Ho svolto anche analisi dati a supporto delle scelte tecniche. Rotazione in Mobile (in corso): implemento la soluzione emersa da una mia analisi, con ownership anche sulle modifiche sviluppate insieme al team firmware.",
        },
        {
          year: 'Nov 2025 – Giu 2026',
          title: 'Tirocinante Tesi – Progetto VR Tolerance Chain Analysis',
          place: 'Italdesign, Moncalieri (TO)',
          description:
            'Ho sviluppato un\'applicazione in Realtà Virtuale per l\'analisi delle catene di tolleranza nel design automotive, nell\'ambito della tesi magistrale, integrando ingegneria del software e processi di progettazione industriale.',
        },
        {
          year: '2018 – In corso',
          title: 'Tutor Privato',
          place: 'Libera professionista',
          description:
            'Oltre sei anni di ripetizioni in informatica, matematica, fisica e chimica. Spiegare concetti complessi mi ha insegnato a comunicare con chiarezza e ad adattarmi a diversi stili di apprendimento. Vedere gli studenti appassionarsi alle materie con cui prima facevano fatica è la mia motivazione più grande.',
        },
      ],
    },
  },

  events: {
    title: 'Hackathon & Eventi',
    upcomingLabel: 'In arrivo',
    storyLabel: 'Racconto completo',
    items: [
      {
        date: '20-30 Ott 2026',
        title: 'InCube Challenge 2026',
        organizer: 'ETH Entrepreneur Club × Glencore',
        location: 'Laax e Zurigo, Svizzera',
        result: '2° posto',
        summary: 'Cinque giorni in un cubo di vetro a Zurigo per costruire Aval, una piattaforma AI che controlla i modelli idrici, nel team di Glencore.',
        description:
          "Prima l'OutCube: cinque giorni super formativi, quasi tutti a Laax, sulle Alpi svizzere. Workshop su comunicazione, human-centred design, AI, business e idee moonshot, incontri con aziende come Roche, ABB e On, un design sprint e il confronto con chi aveva vissuto il cubo prima di noi. A metà settimana, la rivelazione delle squadre. Poi l'InCube: cinque giorni a Zurigo a vivere e lavorare in cinque dentro un cubo di vetro, nel team di Glencore. La domanda era come usare l'AI per costruire e collegare modelli idrici complessi in modo più veloce e affidabile. Siamo partiti da un sito fittizio in cui acque sotterranee acide, eredità di vecchie miniere, avevano percorso circa 25 km. Da lì è nata Aval, una piattaforma che si inserisce tra i componenti del modello: controlla ogni file caricato, propone correzioni da approvare e avvisa solo i team coinvolti. Io mi sono occupata della parte di software engineering. L'abbiamo presentata in finale all'ETH e siamo arrivati secondi.",
        tags: ['Startup', 'AI', 'Ambiente'],
        links: [
          { label: 'Glencore', url: 'https://www.glencore.com/media-and-insights/insights/2026-11-glencore-incube-challenge' },
        ],
      },
      {
        date: '16-17 Ott 2026',
        title: 'BCG Platinion Hackathon 26',
        organizer: 'BCG Platinion',
        location: 'Milano, Italia',
        result: null,
        summary: 'Felix Field, il prototipo di una piattaforma che aiuta un consulente agricolo in Malawi a capire in quali campi intervenire prima.',
        description:
          "Due giorni contro la fame nel mondo, in un hackathon che si è svolto in contemporanea in più città del mondo. Siamo partiti da Felix, un consulente agricolo immaginario che a Kasungu, in Malawi, segue da solo 600 campi. Per lui abbiamo costruito Felix Field, il prototipo di una piattaforma che unisce sensori nel suolo, immagini da drone, foto delle piante e meteo. Segnala malattie, bisogno di acqua o fertilizzante e momento giusto per il raccolto, poi ordina gli interventi per priorità, così le poche risorse vanno dove servono di più. Agli agricoltori senza smartphone l'avviso arriva da un lampione colorato nel campo. Eravamo in cinque: due ragazzi più esperti di modelli, due ragazze che hanno fatto un gran lavoro sul business e io sull'implementazione dell'app. Mi hanno detto che si vede che mi piace sviluppare, e me lo tengo stretto. Nella demo i dati di sensori e droni erano simulati. Stack: Next.js, TypeScript, Claude.",
        tags: ['AI for Good', 'Agricoltura', 'Impatto Sociale'],
        links: [
          { label: 'GitHub', url: 'https://github.com/AnaseDouramane/Hackathon-BCG' },
          { label: 'BCG Platinion', url: 'https://www.bcgplatinion.com/hackathon' },
        ],
      },
      {
        date: '24 Giu 2026',
        title: 'Lovable × Databricks Hackathon',
        organizer: 'Lovable × Databricks',
        location: 'Londra, UK',
        result: null,
        summary: 'Patient Insights Hub, un cruscotto clinico con riassunti e chat AI sui dati del singolo paziente.',
        description:
          'Hackathon di una giornata negli uffici Databricks a Londra, per esplorare i connector che collegano Lovable ai lakehouse Databricks. Tra i database messi a disposizione ho scelto quello con le cartelle cliniche di un medico di base e costruito Patient Insights Hub: un cruscotto clinico per cercare pazienti ed esplorare visite, prescrizioni, esami di laboratorio e note, con dati letti live da Databricks via SQL. Ho aggiunto due funzionalità di AI generativa scoped al singolo paziente: un riassunto clinico automatico e una chat Q&A, entrambe vincolate rigidamente ai soli dati recuperati, senza consigli medici né inferenze diagnostiche. Stack: React 19, TanStack Start/Router, Vercel AI SDK con Gemini.',
        tags: ['Databricks', 'Lovable', 'Healthcare AI'],
      },
      {
        date: '13 Giu 2026',
        title: 'The Triage: Empatica Technical Day',
        organizer: 'Empatica',
        location: 'Milano, Italia',
        result: null,
        summary: 'Una web app che aiuta gli infermieri a decidere quali pazienti vedere prima, con i dati dei sensori indossabili.',
        description:
          'Una giornata negli uffici di Empatica su una sfida di triage medico: costruire uno strumento per classificare 6 pazienti con condizioni neurologiche croniche per priorità di cura, usando 7 giorni di dati da sensori indossabili (HR, EDA, temperatura, accelerometria + auto-report) recuperati via REST API. Il nostro team ha sviluppato una web app per infermieri e tenuto una presentazione convincente. Coordinamento di squadra ottimo: uno dei lavori collaborativi più belli che abbia fatto.',
        tags: ['Healthcare', 'Data Analysis', 'Wearables'],
      },
      {
        date: '9 Giu 2026',
        title: 'TIM Innovation Lab Experience: Women in STEM',
        organizer: 'TIM',
        location: 'Torino, Italia (OGR)',
        result: null,
        summary: "L'idea di un'app per visore VR che spiega ai pazienti la loro diagnosi, fase per fase.",
        description:
          'Selezionata per una mattinata di lavoro di gruppo al Customer Innovation Center di TIM all\'OGR di Torino. Il nostro team ha progettato una soluzione XR (un tool tramite visore VR) per aiutare pazienti con patologie serie (oncologiche, autoimmuni) a capire la propria diagnosi, il decorso della malattia e cosa aspettarsi in ogni fase. La soluzione è stata definita genuinamente innovativa dal team TIM.',
        tags: ['XR / VR', 'Healthcare', 'Women in STEM'],
      },
      {
        date: '23 Mag 2026',
        title: 'Vibathon',
        organizer: 'LifeAtPolito × Lovable',
        location: 'Torino, Italia',
        result: null,
        summary: "Un'app che crea eventi per i locali con una chat vocale AI.",
        description:
          'App che permette a locali (ristoranti, circoli, associazioni) di creare eventi tramite una chat vocale con l\'AI (integrazione API OpenAI). Gli eventi confluiscono in Parley, una startup torinese il cui chatbot mette in contatto persone che cercano attività sociali (un aperitivo tra sconosciuti, una partita a tennis, un gruppo studio) con quello che succede vicino a loro. Fiera del lavoro fatto anche se non siamo arrivate in cima.',
        tags: ['Voice AI', 'OpenAI', 'Social'],
      },
      {
        date: '17 Apr 2026',
        title: 'Hackathon SIAE & DataPizza',
        organizer: 'SIAE & DataPizza',
        location: 'Roma, Italia',
        result: 'Tra le prime 10 su 650+',
        summary: 'Un plugin per Claude Code costruito da zero, poi usato dal vivo per sviluppare SIAE+.',
        description:
          'Selezionata tra le prime 10 su 650+ candidate. Ho costruito da zero un plugin per Claude Code: hook SessionStart, gate Conventional Commits, un agente reviewer con budget token, e 4 skill file (brainstorming, TDD, implementazione, verifica). Poi ho usato il plugin dal vivo per sviluppare SIAE+: frontend Vue 3, backend TypeScript/Express, JWT auth, bcrypt e 70% di copertura Vitest.',
        tags: ['Plugin Dev', 'Full Stack', 'Claude Code'],
      },
      {
        date: '28 Mar 2026',
        title: 'BEST × NTT DATA Hackathon',
        organizer: 'BEST Politecnico di Torino × NTT DATA',
        location: 'Torino, Italia',
        result: '1° Posto (143 partecipanti, 40+ team)',
        summary: "Il mio primo hackathon: alla guida di quattro persone, per decidere dove usare l'AI nell'automotive.",
        description:
          'Il mio primo hackathon. Lo abbiamo vinto. Ho guidato un team cross-disciplinare di 4 persone attraverso la sfida completa: scegliere un verticale industriale, mappare le opportunità AI lungo la catena del valore, prioritizzare i casi d\'uso e consegnare una raccomandazione strategica Make vs Buy. Abbiamo scelto l\'automotive. Valutati 20 casi d\'uso AI su quattro aree di processo (Embedded SW Development, Cybersecurity Engineering, V&V e Predictive Maintenance) e presentato quattro raccomandazioni finali davanti a una giuria di esperti NTT DATA.',
        tags: ['AI Strategy', 'Automotive', 'Team Lead'],
      },
    ],
  },

  contacts: {
    title: 'Parliamoci',
    closing:
      'Che sia per un progetto, una collaborazione, o una sfida a chi risolve il cubo di Rubik per primo, la mia inbox è friendly :)',
    email: 'di.husanu@gmail.com',
    linkedin: 'https://www.linkedin.com/in/dianahusanu/',
    github: 'https://github.com/DianaHus',
  },
}
