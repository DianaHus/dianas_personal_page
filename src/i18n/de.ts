// Come per `it.ts`: il tipo `Translations` garantisce che ci siano tutte le chiavi.
import type { Translations } from './en'

export const de: Translations = {
  nav: {
    about: 'Über mich',
    projects: 'Meine Projekte',
    experience: 'Mein Werdegang',
    events: 'Hackathons & Events',
    contacts: 'Schreib mir :)',
  },

  hero: {
    greeting: 'Nenn mich einfach\u00A0„Di“',
    role: 'Diana Husanu, Computer Engineer',
    tagline: 'Code, der (fast) immer funktioniert, angetrieben von Neugier und Koffein.',
  },

  about: {
    title: 'Über mich',
    bio: [
      'Ich habe gerade mein Masterstudium in Computer Engineering am Politecnico di Torino abgeschlossen.',
      'Angefangen habe ich mit C, und wahrscheinlich kommt daher meine Angewohnheit, immer verstehen zu wollen, was unter der Haube passiert. Seitdem bin ich ganz schön herumgekommen: Python, Java mit Spring Boot, JavaScript und TypeScript. Ich habe Webanwendungen gebaut und neue Technologien ausprobiert, wann immer ich einen Vorwand dafür hatte.',
      'Für meine Masterarbeit habe ich die gewohnte akademische Umgebung verlassen und mich in etwas Konkretes gestürzt: ein Python-Plugin für Autodesk VRED aus dem Automotive-Bereich, mit dem Designer und Ingenieure die Toleranzen aus statistischen Analysetools wie 3DCS direkt in der VR-Szene sehen können. Glamourös war das nicht gerade: ziemlich mühsam und mit einer fast schon obsessiven Liebe zum Detail verbunden. Aber dabei habe ich zum ersten Mal klar gemerkt, wie viel Spaß es mir macht, etwas Abstraktes (Zahlen, statistische Verteilungen) in etwas zu verwandeln, das man buchstäblich anschauen und intuitiv verstehen kann. Besonders gefreut hat mich, dass das Projekt gut genug ankam, um im Unternehmen zu bleiben: Dort soll es weiterentwickelt und validiert werden, bis es fester Bestandteil des Designprozesses ist.',
      'Seit September 2026 bin ich Graduate Engineer bei Empatica in Mailand. Dort entstehen medizinische Wearables mit FDA- und CE-Zertifizierung für die klinische Forschung: Geräte, die physiologische Signale messen und in validierte digitale Biomarker verwandeln. Es ist dieselbe Art von Problem, die mich schon bei VRED gepackt hat, nur in einem anderen Bereich: Man nimmt einen Wert, der für sich allein niemandem etwas sagt (eine Toleranz, ein Signal), und baut alles drumherum, damit man ihm vertrauen und auf seiner Grundlage entscheiden kann. Das Programm umfasst drei viermonatige Rotationen in den Bereichen Embedded Software, Data Science, Cloud Engineering und Mobile Development: vier Etappen auf dem Weg, den ein Messwert vom Sensor am Handgelenk bis zu den Menschen zurücklegt, die ihn auswerten. An der ganzen Kette mitzuarbeiten, und das in einem Umfeld, in dem Software als Medizinprodukt reguliert ist: Genau diesen Blick aufs große Ganze habe ich mir für den Einstieg gewünscht.',
      'Meine erste Rotation war im Data-Team, und besser hätte ich das Unternehmen nicht von Grund auf kennenlernen können, denn dort fängt alles mit Daten an. Ich habe einen Prozess automatisiert, den niemand mochte: manuell, eintönig, mit einem riesigen Backlog, und jeden Monat musste jemand einen ganzen Tag dafür opfern. Heute ist der Backlog weg, und das Ganze dauert weniger als eine Stunde im Monat. Das Team habe ich gewechselt, aber das Projekt ist meins geblieben. Jetzt bin ich im Mobile-Team, mit einem Bein in der Firmware: Demnächst setze ich eine Lösung um, auf die ich selbst bei der Datenanalyse gekommen bin. Von „die Daten sagen, so sollten wir es machen“ zu „okay, dann baue ich das“: Das ist der Teil, der mir am meisten Spaß macht.',
    ],
    loves: {
      title: 'Was ich liebe',
      items: [
        'Dark Mode (ist doch klar)',
        'Python-Notebooks, aus denen Experimente werden',
        'Brioches am Sonntagmorgen',
        'Neue Technologien lernen, einfach weil es Spaß macht',
        'Mit KI-Modellen herumspielen, bis etwas Interessantes passiert',
      ],
    },
    dislikes: {
      title: 'Muss nicht sein',
      items: [
        'Bugs, die verschwinden, sobald man sie jemandem zeigen will',
        'Dokumentation, die zwei Versionen hinterherhinkt',
        'Unnötig komplizierte Lösungen',
        'Anfragen wie „Nur eine ganz kleine Änderung“',
      ],
    },
    german: {
      title: 'Also: Ich verstehe gar nichts',
      text: 'Ja, den Spruch kenne ich schon. Den Rest lerne ich noch, eine grüne Eule nach der anderen.',
      streakLabel: 'Tage in Folge auf Duolingo',
      linkLabel: 'Folge mir auf Duolingo',
    },
  },

  projects: {
    title: 'Meine Projekte',
    subtitle:
      'Dinge, die ich gebaut habe: manche fürs Studium, manche zum Spaß und manche, weil ich nicht schlafen konnte.',
    githubLabel: 'GitHub',
    demoLabel: 'Live-Demo',
    items: [
      {
        title: 'VR Tolerance Chain Analysis',
        description:
          'Masterarbeit (abgeschlossen). Ein Python-Plugin für Autodesk VRED, das Toleranzdaten aus 3DCS analysiert und die Spalt- und Bündigkeitsmaße (Gap & Flush) von Fahrzeugbauteilen direkt in der 3D-Szene visualisiert.',
        stack: ['Python', 'Autodesk VRED', '3DCS', 'pandas', 'VR'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Einlesen der 3DCS-Tabellen mit Gap- und Flush-Toleranzdaten über pandas',
          'Interaktive 3D-Kugeln an den exakten Messkoordinaten in der VRED-Szene',
          'Klick auf eine Kugel zeigt die Messdetails und wählt sie für den Export aus',
          'Erzeugung der Eingabedatei für das nVIZ Perceived Quality Plugin',
          'VR-Visualisierung der geometrischen Verformungen bei minimaler, maximaler und mittlerer Toleranz',
        ],
      },
      {
        title: 'Music Mood Classifier',
        description:
          'Neuronales Netz, das Songs anhand von Audio-Features aus der Spotify API (tempo, energy, valence, danceability) in Stimmungen einteilt (energiegeladen, melancholisch, ruhig, fröhlich). Die Pipeline umfasst Datensammlung, Preprocessing, Modelltraining und den Vergleich mit Baseline-Klassifikatoren (RandomForest, SVM). Deployment als REST-Endpoint mit FastAPI. In Arbeit.',
        stack: ['Python', 'PyTorch', 'scikit-learn', 'Spotify API', 'FastAPI'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Anbindung der Spotify API für Audio-Features auf Track-Ebene',
          'End-to-End-ML-Pipeline: Datensammlung, Preprocessing, Training und Evaluation',
          'Benchmark des Modells gegen RandomForest- und SVM-Baselines',
          'REST-Endpoint für die Inferenz mit FastAPI',
        ],
      },
      {
        title: 'Anomaly Detection (MVTec AD)',
        description:
          'Pipeline zur Erkennung und Lokalisierung von Produktionsfehlern auf Bildern, trainiert ausschließlich mit fehlerfreien Beispielen (One-Class- bzw. Cold-Start-Setting). Ansatz im Stil von PatchCore: Patch-Deskriptoren aus einem auf ImageNet vortrainierten, eingefrorenen ResNet18, eine Memory Bank der „normalen“ Patches und ein Anomaly Score als k-NN-Distanz. In der Kategorie „bottle“: AUROC von 0,994 auf Bildebene.',
        stack: ['Python', 'PyTorch', 'torchvision', 'scikit-learn', 'OpenCV', 'Google Colab'],
        github: 'https://github.com/DianaHus/anomaly-detection-mvtec',
        demo: null,
        image: null,
        features: [
          'Feature Extraction mit vortrainiertem, eingefrorenem ResNet18, abgeschnitten nach layer2 (ganz ohne Training)',
          'Memory Bank normaler Patches, Anomaly Score als mittlere Distanz zu den k nächsten Nachbarn',
          'Heatmap zur Fehlerlokalisierung und Binärmaske durch Gauß-Glättung, Perzentil-Schwellenwert und morphologische Operationen',
          'Auswertung auf Bildebene (AUROC 0,994) und auf Pixelebene (IoU, Dice) nach der MVTec-AD-Konvention',
          'Notebook, das komplett auf einer kostenlosen Colab-GPU läuft, mit Markdown-Erklärungen zu jedem Abschnitt',
        ],
      },
      {
        title: 'TravelMates',
        description:
          'REST-API-Backend zur Organisation von Gruppenreisen: gemeinsame Ausgaben mit automatischer Schuldenberechnung, optimiert auf möglichst wenige Überweisungen, dazu Aktivitätenplanung, Dokumentenablage und Gruppennotizen.',
        stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Cloudinary', 'Mailgun'],
        github: 'https://github.com/DianaHus/backend-travelmates',
        demo: null,
        image: null,
        features: [
          'JWT-Authentifizierung mit drei Berechtigungsstufen (Admin, Organizer, Traveler)',
          'Gemeinsame und persönliche Ausgaben mit automatischer Aufteilung und Schuldenoptimierung',
          'Aktivitätenkalender mit Bestätigung und Stornierung von Buchungen',
          'Dokumenten-Upload und Volltextsuche über Cloudinary',
          'Asynchrone E-Mail-Benachrichtigungen über Mailgun (Einladungen, Ausgaben, Zahlungen)',
        ],
      },
      {
        title: 'Stuff Happens',
        description:
          'Full-Stack-Anwendung, inspiriert vom Kartenspiel „Shit Happens“, mit dem eigenen Thema „Transportation Hoes“. Zieh eine Karte und ordne sie nach Pech-Index richtig ein: Bei 3 Fehlern hast du verloren, bei 3 richtigen in Folge gewonnen.',
        stack: ['Node.js', 'Express.js', 'React', 'JavaScript', 'SQLite'],
        github: 'https://github.com/DianaHus/exam-Web-Applications-1-Stuff-Happens',
        demo: null,
        image: null,
        features: [
          'Benutzer-Login mit persistenten Sessions über SQLite',
          'Timer pro Zug: Läuft die Zeit ab, ist die Runde verloren',
          'Maximal 3 Versuche pro Karte bis zum Game Over',
          'Spielverlauf für eingeloggte Benutzer',
          'Karten nach Pech-Index sortiert und angezeigt',
        ],
      },
    ],
  },

  experience: {
    title: 'Ausbildung & Erfahrung',
    education: {
      title: 'Ausbildung',
      items: [
        {
          year: 'Okt. 2018 – Dez. 2022',
          title: 'Bachelor in Computer Engineering',
          place: 'Politecnico di Torino',
          description:
            'Dreijähriger Studiengang mit Schwerpunkt auf Softwareentwicklung, Computersystemen und digitaler Infrastruktur. Inhalte: Algorithmen, Betriebssysteme, Datenbanken und Methoden der Softwareentwicklung, an einer der führenden technischen Universitäten Italiens.',
        },
        {
          year: 'Dez. 2022 – Juli 2026',
          title: 'Master in Computer Engineering – Schwerpunkt Software',
          place: 'Politecnico di Torino',
          description:
            'Weiterführender Studiengang mit Fokus auf Entwurf und Management komplexer Softwaresysteme. Der Schwerpunkt Software vertieft Architektur, Codequalität und die Wartung von Projekten, an denen große Teams arbeiten.',
        },
        {
          year: '2026',
          title: 'Google Machine Learning Crash Course',
          place: 'Google Developers (online)',
          description:
            'Onlinekurs zu den Grundlagen des Machine Learning: Supervised Learning, neuronale Netze und praktische Anwendungen.',
        },
      ],
    },
    work: {
      title: 'Berufserfahrung',
      items: [
        {
          year: '2018 – heute',
          title: 'Private Nachhilfelehrerin',
          place: 'Freiberuflich',
          description:
            'Über sechs Jahre Nachhilfe in Informatik, Mathematik, Physik und Chemie. Komplexe Themen zu erklären hat mir beigebracht, klar zu kommunizieren und mich auf unterschiedliche Lerntypen einzustellen. Wenn sich jemand plötzlich für ein Fach begeistert, das vorher eine Qual war, ist das meine größte Motivation.',
        },
        {
          year: 'Nov. 2025 – Juni 2026',
          title: 'Masterandin – Projekt VR Tolerance Chain Analysis',
          place: 'Italdesign, Moncalieri (TO)',
          description:
            'Im Rahmen meiner Masterarbeit habe ich eine Virtual-Reality-Anwendung zur Analyse von Toleranzketten im Automobildesign entwickelt und dabei Softwareentwicklung und industrielle Designprozesse zusammengebracht.',
        },
        {
          year: 'Sept. 2026 – heute',
          title: 'Graduate Engineer',
          place: 'Empatica, Mailand',
          description:
            'Graduate Program in einem Unternehmen, das medizinische Wearables für die klinische Forschung und das Patientenmonitoring entwickelt. Data-Rotation (abgeschlossen): Ich habe einen manuellen Prozess automatisiert, der reihum jeweils eine Person im Team 8 Stunden im Monat gekostet hat. Jetzt dauert er 30 bis 60 Minuten, und der Backlog ist abgebaut. Die Verantwortung dafür liegt weiterhin bei mir. Außerdem habe ich Datenanalysen als Grundlage für technische Entscheidungen durchgeführt. Mobile-Rotation (aktuell): Ich setze die Lösung um, die sich aus einer meiner Analysen ergeben hat, und verantworte auch die Änderungen, die gemeinsam mit dem Firmware-Team entstehen.',
        },
      ],
    },
  },

  events: {
    title: 'Hackathons & Events',
    upcomingLabel: 'Demnächst',
    items: [
      {
        date: '20.–30. Okt. 2026',
        title: 'InCube Challenge 2026',
        organizer: 'ETH Entrepreneur Club × Glencore',
        location: 'Laax & Zürich, Schweiz',
        result: '2. Platz',
        description:
          'Zuerst das OutCube: fünf unglaublich lehrreiche Tage, fast alle in Laax in den Schweizer Alpen. Workshops zu Kommunikation, Human-Centred Design, KI, Business und Moonshot-Ideen, Treffen mit Unternehmen wie Roche, ABB und On, ein Design Sprint und der Austausch mit Leuten, die schon vor uns im Würfel gelebt hatten. Mitte der Woche dann die große Enthüllung der Teams. Danach das InCube: fünf Tage in Zürich, zu fünft in einem Glaswürfel leben und arbeiten, im Team von Glencore. Die Frage war, wie man mit KI komplexe Wassermodelle schneller und zuverlässiger erstellen und miteinander verbinden kann. Ausgangspunkt war ein fiktiver Standort, an dem saures Grundwasser, eine Altlast früherer Minen, rund 25 km weit gewandert war. Daraus entstand Aval, eine Plattform, die sich zwischen die Komponenten des Modells schaltet: Sie prüft jede hochgeladene Datei, schlägt Korrekturen zur Freigabe vor und benachrichtigt nur die betroffenen Teams. Ich habe mich um das Software Engineering gekümmert. Im Finale an der ETH haben wir Aval präsentiert und den zweiten Platz geholt.',
        tags: ['Startup', 'KI', 'Umwelt'],
        links: [
          { label: 'Glencore', url: 'https://www.glencore.com/media-and-insights/insights/2026-11-glencore-incube-challenge' },
        ],
      },
      {
        date: '16.–17. Okt. 2026',
        title: 'BCG Platinion Hackathon 26',
        organizer: 'BCG Platinion',
        location: 'Mailand, Italien',
        result: null,
        description:
          'Zwei Tage gegen den Welthunger, bei einem Hackathon, der gleichzeitig in mehreren Städten weltweit stattfand. Ausgangspunkt war Felix, ein fiktiver Agrarberater, der in Kasungu in Malawi ganz allein 600 Felder betreut. Für ihn haben wir Felix Field gebaut, den Prototyp einer Plattform, die Bodensensoren, Drohnenbilder, Pflanzenfotos und Wetterdaten zusammenführt. Sie meldet Krankheiten, Wasser- oder Düngerbedarf und den richtigen Erntezeitpunkt und ordnet die Maßnahmen nach Priorität, damit die knappen Ressourcen dort landen, wo sie am dringendsten gebraucht werden. Wer kein Smartphone hat, bekommt die Warnung über eine farbige Laterne auf dem Feld. Wir waren zu fünft: zwei Jungs, die sich besser mit Modellen auskannten, zwei Mädels, die beim Business-Teil Großartiges geleistet haben, und ich, zuständig für die Umsetzung der App. Man hat mir gesagt, man merke mir an, wie gern ich entwickle, und das behalte ich gut in Erinnerung. Die Sensor- und Drohnendaten waren in der Demo simuliert. Stack: Next.js, TypeScript, Claude.',
        tags: ['AI for Good', 'Landwirtschaft', 'Soziale Wirkung'],
        links: [
          { label: 'GitHub', url: 'https://github.com/AnaseDouramane/Hackathon-BCG' },
          { label: 'BCG Platinion', url: 'https://www.bcgplatinion.com/hackathon' },
        ],
      },
      {
        date: '24. Juni 2026',
        title: 'Lovable × Databricks Hackathon',
        organizer: 'Lovable × Databricks',
        location: 'London, UK',
        result: null,
        description:
          'Eintägiger Hackathon im Londoner Büro von Databricks rund um die Konnektoren, die Lovable mit den Lakehouses von Databricks verbinden. Aus den bereitgestellten Datenbanken habe ich mir die mit den Patientenakten einer Hausarztpraxis ausgesucht und Patient Insights Hub gebaut: ein klinisches Dashboard, mit dem man Patienten suchen und Besuche, Verschreibungen, Laborwerte und Notizen durchsehen kann, mit Daten, die per SQL live aus Databricks kommen. Dazu kamen zwei Funktionen mit generativer KI, jeweils auf einen einzelnen Patienten beschränkt: eine automatische klinische Zusammenfassung und ein Q&A-Chat. Beide stützen sich strikt auf die abgerufenen Daten, ohne medizinische Ratschläge oder diagnostische Schlüsse. Stack: React 19, TanStack Start/Router, Vercel AI SDK mit Gemini.',
        tags: ['Databricks', 'Lovable', 'Healthcare AI'],
      },
      {
        date: '13. Juni 2026',
        title: 'The Triage: Empatica Technical Day',
        organizer: 'Empatica',
        location: 'Mailand, Italien',
        result: null,
        description:
          'Ein Tag in den Büros von Empatica mit einer Aufgabe aus der medizinischen Triage: ein Tool bauen, das 6 Patienten mit chronischen neurologischen Erkrankungen nach Behandlungspriorität ordnet, auf Basis von 7 Tagen Wearable-Daten (HR, EDA, Temperatur, Beschleunigung + Selbstauskünfte), abgerufen über eine REST API. Unser Team hat eine Web-App für Pflegekräfte entwickelt und eine überzeugende Präsentation gehalten. Die Zusammenarbeit lief hervorragend: eine der schönsten Teamarbeiten, die ich je erlebt habe.',
        tags: ['Healthcare', 'Data Analysis', 'Wearables'],
      },
      {
        date: '9. Juni 2026',
        title: 'TIM Innovation Lab Experience: Women in STEM',
        organizer: 'TIM',
        location: 'Turin, Italien (OGR)',
        result: null,
        description:
          'Ausgewählt für einen Vormittag Gruppenarbeit im Customer Innovation Center von TIM in den OGR in Turin. Unser Team hat eine XR-Lösung (ein Tool für die VR-Brille) entworfen, die Menschen mit schweren Erkrankungen (Krebs, Autoimmunerkrankungen) hilft, ihre Diagnose und den Krankheitsverlauf zu verstehen und zu wissen, was sie in jeder Phase erwartet. Das Team von TIM bezeichnete die Lösung als wirklich innovativ.',
        tags: ['XR / VR', 'Healthcare', 'Women in STEM'],
      },
      {
        date: '23. Mai 2026',
        title: 'Vibathon',
        organizer: 'LifeAtPolito × Lovable',
        location: 'Turin, Italien',
        result: null,
        description:
          'Eine App, mit der Lokale und Vereine per KI-Sprachchat Events anlegen können (mit Anbindung an die OpenAI API). Die Events landen bei Parley, einem Startup aus Turin, dessen Chatbot Menschen auf der Suche nach gemeinsamen Aktivitäten (ein Aperitivo mit Unbekannten, ein Tennismatch, eine Lerngruppe) mit dem zusammenbringt, was in ihrer Nähe los ist. Ich bin stolz auf unsere Arbeit, auch wenn es nicht fürs Treppchen gereicht hat.',
        tags: ['Voice AI', 'OpenAI', 'Social'],
      },
      {
        date: '17. Apr. 2026',
        title: 'Hackathon SIAE & DataPizza',
        organizer: 'SIAE & DataPizza',
        location: 'Rom, Italien',
        result: null,
        description:
          'Unter den Top 10 von über 650 Bewerbungen ausgewählt. Ich habe von Grund auf ein Plugin für Claude Code gebaut: SessionStart-Hook, Conventional-Commits-Gate, ein Reviewer-Agent mit Token-Budget und 4 Skill-Dateien (Brainstorming, TDD, Implementierung, Verifikation). Danach habe ich das Plugin live eingesetzt, um SIAE+ zu entwickeln: Vue-3-Frontend, TypeScript/Express-Backend, JWT-Auth, bcrypt und 70 % Testabdeckung mit Vitest.',
        tags: ['Plugin Dev', 'Full Stack', 'Claude Code'],
      },
      {
        date: '28. März 2026',
        title: 'BEST × NTT DATA Hackathon',
        organizer: 'BEST Politecnico di Torino × NTT DATA',
        location: 'Turin, Italien',
        result: '1. Platz (143 Teilnehmende, 40+ Teams)',
        description:
          'Mein erster Hackathon. Und wir haben ihn gewonnen. Ich habe ein interdisziplinäres Team von 4 Personen durch die gesamte Challenge geführt: eine Branche auswählen, KI-Potenziale entlang der Wertschöpfungskette identifizieren, Use Cases priorisieren und eine strategische Make-or-Buy-Empfehlung abgeben. Unsere Wahl fiel auf Automotive. Wir haben 20 KI-Use-Cases in vier Prozessbereichen bewertet (Embedded SW Development, Cybersecurity Engineering, V&V und Predictive Maintenance) und einer Jury aus Fachleuten von NTT DATA vier abschließende Empfehlungen präsentiert.',
        tags: ['AI Strategy', 'Automotive', 'Team Lead'],
      },
    ],
  },

  contacts: {
    title: 'Lass uns quatschen',
    closing:
      'Ob Projekt, Zusammenarbeit oder ein Wettkampf, wer den Zauberwürfel zuerst löst: Meine Inbox beißt nicht :)',
    email: 'di.husanu@gmail.com',
    linkedin: 'https://www.linkedin.com/in/dianahusanu/',
    github: 'https://github.com/DianaHus',
  },
}
