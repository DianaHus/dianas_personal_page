import type { Project, ExperienceItem, EventItem, GermanBlock } from '../types'

// =============================================================================
// INTERFACCIA DELLE TRADUZIONI
//
// Definiamo qui la "forma" di tutte le traduzioni.
// Viene importata da `it.ts` e `de.ts` per garantire che tutte le lingue
// abbiano esattamente le stesse chiavi — TypeScript ci avvisa a compile time
// se ci dimentichiamo di tradurre qualcosa.
// =============================================================================
export interface Translations {
  nav: {
    about: string
    projects: string
    experience: string
    events: string
    contacts: string
  }
  hero: {
    greeting: string
    role: string
    tagline: string
  }
  about: {
    title: string
    bio: string[]   // ogni elemento è un paragrafo
    loves: { title: string; items: string[] }
    dislikes: { title: string; items: string[] }
    german: GermanBlock
  }
  projects: {
    title: string
    subtitle: string
    githubLabel: string
    demoLabel: string
    detailsLabel: string
    items: Project[]    // Usiamo l'interfaccia Project definita in types.ts
  }
  experience: {
    title: string
    education: { title: string; items: ExperienceItem[] }
    work: { title: string; items: ExperienceItem[] }
  }
  events: {
    title: string
    upcomingLabel: string   // badge degli eventi futuri
    storyLabel: string      // etichetta del racconto completo, chiuso all'inizio
    items: EventItem[]
  }
  contacts: {
    title: string
    closing: string
    email: string
    linkedin: string
    github: string
  }
}

// =============================================================================
// TRADUZIONI IN INGLESE
//
// `en` è tipizzato esplicitamente come `Translations`: se aggiungiamo una nuova
// chiave all'interfaccia, TypeScript ci obbliga ad aggiungerla anche qui, in it.ts e in de.ts.
// =============================================================================
export const en: Translations = {
  nav: {
    about: 'About Me',
    projects: 'My Projects',
    experience: 'My Experience',
    events: 'Hackathons & Events',
    contacts: 'Contact me :)',
  },

  hero: {
    greeting: 'Just Call Me\u00A0"Di"',
    role: 'Diana Husanu, Computer Engineer @ Empatica',
    tagline: 'Code that (mostly) works, powered by curiosity and caffeine.',
  },

  about: {
    title: 'About me',
    bio: [
      "Computer engineer. In my free time I go to hackathons, so I may have misunderstood the concept of free time.",
      "I did quite a few in 2026. I won the first one, which made it hard to stop. For the latest, I lived in a glass cube in Zurich for five days. Voluntarily.",
      "I work at Empatica, which builds medical wearables for clinical research. I started in the Data team, where I automated a manual task nobody wanted to do. Now the code does almost all of it, and so far it hasn't complained. These days I'm in Mobile, but I also work with the firmware team: one team didn't seem like enough.",
      "I studied at Politecnico di Torino. I started out programming in C and, despite that, I kept going. For my thesis I brought the tolerances of car components into virtual reality: very tedious, very satisfying.",
      "I recently moved to Milan and I sit still as little as possible: gym, walks, drawing, conversations that go on for hours. I'm also learning to meditate. It's going about as well as you'd expect.",
      "Next goals: a drawing class and beach volleyball. Milan has no sea, but that doesn't seem like a good reason to give up. If your team is one player short, write to me.",
    ],
    loves: {
      title: 'Things I love',
      items: [
        'Dark mode (obviously)',
        'Python notebooks that turn into experiments',
        'Sunday morning brioches',
        'Learning new tech just for the fun of it',
        'Playing with AI models until something interesting happens',
      ],
    },
    dislikes: {
      title: 'Things I could do without',
      items: [
        'Bugs that disappear when you try to show them',
        'Docs that are two versions behind',
        'Overly complicated solutions',
        '"Just one quick change" requests',
      ],
    },
    german: {
      title: "Hellooo! I only understand “train station”",
      text: "I swear it's a real German idiom: it means “I don't understand a thing”. I'm learning, one green owl at a time.",
      streakLabel: "day streak on Duolingo",
      linkLabel: "Follow me on Duolingo",
    },
  },

  projects: {
    title: 'My projects',
    subtitle:
      "Things I built: some for accademical work, some for fun, some because I couldn't sleep.",
    githubLabel: 'GitHub',
    demoLabel: 'Live demo',
    detailsLabel: 'Details',
    items: [
      {
        title: 'Anomaly Detection (MVTec AD)',
        description:
          'Anomaly detection and defect localization pipeline for manufacturing images, trained only on defect-free samples (one-class / cold-start setting). PatchCore-style approach: patch descriptors extracted from a frozen, ImageNet-pretrained ResNet18, a memory bank of "normal" patches, and anomaly scores computed as k-NN distance. On the "bottle" category: 0.994 image-level AUROC.',
        stack: ['Python', 'PyTorch', 'torchvision', 'scikit-learn', 'OpenCV', 'Google Colab'],
        github: 'https://github.com/DianaHus/anomaly-detection-mvtec',
        demo: null,
        image: null,
        features: [
          'Feature extraction with a frozen, pretrained ResNet18 truncated at layer2 (no training)',
          'Memory bank of normal patches with anomaly score as mean distance to the k nearest neighbours',
          'Defect localization heatmap and binary mask via Gaussian smoothing, percentile thresholding, and morphological operations',
          'Image-level (0.994 AUROC) and pixel-level (IoU, Dice) evaluation following the MVTec AD convention',
          'Notebook runnable end-to-end on free Colab GPU, with explanatory markdown for every section',
        ],
      },
      {
        title: 'VR Tolerance Chain Analysis',
        description:
          'Master\'s thesis project (completed). A Python plugin for Autodesk VRED that analyses tolerance chain data from 3DCS and visualises gap/flush measurements on automotive components directly in the 3D scene.',
        stack: ['Python', 'Autodesk VRED', '3DCS', 'pandas', 'VR'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Parses 3DCS output tables with pandas for gap and flush tolerance data',
          'Places interactive 3D spheres at exact measurement coordinates in VRED scene',
          'Click a sphere to inspect measurement details and select it for export',
          'Generates the input file for the nVIZ Perceived Quality Plugin',
          'Enables real-time visualisation of min/max/mean tolerance deformations in VR',
        ],
      },
      {
        title: 'TravelMates',
        description:
          'REST API backend for managing group trips: shared expenses with automatic debt calculation optimised to minimise the number of transactions, activity planning, document storage, and group notes.',
        stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Cloudinary', 'Mailgun'],
        github: 'https://github.com/DianaHus/backend-travelmates',
        demo: null,
        image: null,
        features: [
          'JWT auth with three permission levels (Admin, Organizer, Traveler)',
          'Shared and personal expenses with automatic split and debt optimisation',
          'Activity calendar with booking confirmation and cancellation',
          'Document upload and full-text search via Cloudinary',
          'Async email notifications via Mailgun (invites, expenses, payments)',
        ],
      },
      {
        title: 'Music Mood Classifier',
        description:
          'Neural network that classifies songs into mood categories (energetic, melancholic, calm, happy) using audio features extracted via the Spotify API (tempo, energy, valence, danceability). Pipeline includes data collection, preprocessing, model training, and comparison against baseline classifiers (RandomForest, SVM). Deployed as a REST endpoint with FastAPI. In progress.',
        stack: ['Python', 'PyTorch', 'scikit-learn', 'Spotify API', 'FastAPI'],
        github: '',
        demo: null,
        image: null,
        features: [
          'Spotify API ingestion for track-level audio features',
          'End-to-end ML pipeline: collection, preprocessing, training, and evaluation',
          'Model benchmarking against RandomForest and SVM baselines',
          'REST inference endpoint built with FastAPI',
        ],
      },
      {
        title: 'Stuff Happens',
        description:
          'Full stack card game inspired by "Shit Happens", with the original theme "Transportation Woes". Draw a card and place it in the correct position by misfortune index: 3 wrong placements and you lose, 3 correct in a row and you win.',
        stack: ['Node.js', 'Express.js', 'React', 'JavaScript', 'SQLite'],
        github: 'https://github.com/DianaHus/exam-Web-Applications-1-Stuff-Happens',
        demo: null,
        image: null,
        features: [
          'User authentication with persistent sessions via SQLite',
          'Turn timer: let it expire and you lose the round',
          'Up to 3 attempts per card before game over',
          'Full match history for logged-in users',
          'Cards sorted and displayed by misfortune index',
        ],
      },
    ],
  },

  experience: {
    title: 'Education & Experience',
    education: {
      title: 'Education',
      items: [
        {
          year: 'Dec 2022 – Jul 2026',
          title: "Master's Degree in Computer Engineering – Software Track",
          place: 'Politecnico di Torino',
          description:
            'Advanced programme focused on designing and managing large-scale software systems. The Software track emphasises software architecture, quality, and maintenance of complex projects involving large teams.',
        },
        {
          year: 'Oct 2018 – Dec 2022',
          title: "Bachelor's Degree in Computer Engineering",
          place: 'Politecnico di Torino',
          description:
            'Three-year programme focused on software engineering, computer systems, and digital infrastructure. Covered algorithms, operating systems, databases, and software development methodologies at one of Italy\'s top technical universities.',
        },
        {
          year: '2026',
          title: 'Google Machine Learning Crash Course',
          place: 'Google Developers (online)',
          description:
            'Self-directed course covering the fundamentals of machine learning, including supervised learning, neural networks, and practical applications.',
        },
      ],
    },
    work: {
      title: 'Work Experience',
      items: [
        {
          year: 'Sep 2026 – Present',
          title: 'Graduate Engineer',
          place: 'Empatica, Milan',
          description:
            "Graduate Program at a company building medical wearables for clinical research and patient monitoring. Data rotation (completed): I automated a manual process that took one team member, in turn, 8 hours a month, cutting it to 30-60 minutes and clearing the backlog. I still own it. I also ran data analyses to support technical decisions. Mobile rotation (current): I'm implementing the solution that came out of one of my analyses, and I also own the changes developed together with the firmware team.",
        },
        {
          year: 'Nov 2025 – Jun 2026',
          title: 'Thesis Intern – VR Tolerance Chain Analysis Project',
          place: 'Italdesign, Moncalieri (TO)',
          description:
            "Developed a Virtual Reality application for tolerance chain analysis in automotive design as part of my master's thesis, bridging software engineering and industrial design workflows.",
        },
        {
          year: '2018 – Present',
          title: 'Private Tutor',
          place: 'Self-employed',
          description:
            'Six+ years tutoring computer science, mathematics, physics, and chemistry. Teaching complex topics sharpened my ability to communicate clearly and adapt to different learning styles. Watching students grow passionate about subjects they once struggled with is what motivates me most.',
        },
      ],
    },
  },

  events: {
    title: 'Hackathons & Events',
    upcomingLabel: 'Coming up',
    storyLabel: 'Full story',
    items: [
      {
        date: '20-30 Oct 2026',
        title: 'InCube Challenge 2026',
        organizer: 'ETH Entrepreneur Club × Glencore',
        location: 'Laax & Zurich, Switzerland',
        result: '2nd Place',
        summary: 'Five days in a glass cube in Zurich, on the Glencore team, building Aval: an AI platform that checks water models.',
        description:
          "First came OutCube: five intense days of learning, mostly in Laax, in the Swiss Alps. Workshops on communication, human-centred design, AI, business and moonshot thinking, talks from companies like Roche, ABB and On, a design sprint, and a panel with people who had lived in the cube before us. Midway through the week came the team reveal. Then InCube: five days in Zurich, five of us living and working inside a glass cube, on the Glencore team. The question was how to use AI to build and connect complex water models faster and more reliably. We started from a fictional site where acidic groundwater, a legacy of historic mining, had travelled about 25 km. That led to Aval, a platform that sits between the components of a water model: it checks every uploaded file, suggests fixes to approve, and alerts only the teams affected. I took care of the software engineering. We pitched it at the final at ETH and came second.",
        tags: ['Startup', 'AI', 'Environment'],
        links: [
          { label: 'Glencore', url: 'https://www.glencore.com/media-and-insights/insights/2026-11-glencore-incube-challenge' },
        ],
      },
      {
        date: '16-17 Oct 2026',
        title: 'BCG Platinion Hackathon 26',
        organizer: 'BCG Platinion',
        location: 'Milan, Italy',
        result: null,
        summary: 'Felix Field, a prototype platform that helps an agricultural officer in Malawi see which fields need attention first.',
        description:
          "Two days against world hunger, in a hackathon held simultaneously in several cities around the world. We started from Felix, a fictional agricultural officer who looks after 600 fields on his own in Kasungu, Malawi. For him we built Felix Field, a prototype platform combining soil sensors, drone imagery, plant photos and weather data. It flags disease, water or fertiliser needs and the right time to harvest, then ranks actions by priority so scarce resources go where they matter most. Farmers without smartphones get the alert from a colour-coded lamp post in their field. There were five of us: two guys who knew more about models, two girls who did a great job on the business side, and me building the app. Someone told me it shows that I love developing, and I'm holding on to that one. Sensor and drone data were simulated in the demo. Stack: Next.js, TypeScript, Claude.",
        tags: ['AI for Good', 'Agriculture', 'Social Impact'],
        links: [
          { label: 'GitHub', url: 'https://github.com/AnaseDouramane/Hackathon-BCG' },
          { label: 'BCG Platinion', url: 'https://www.bcgplatinion.com/hackathon' },
        ],
      },
      {
        date: '24 Jun 2026',
        title: 'Lovable × Databricks Hackathon',
        organizer: 'Lovable × Databricks',
        location: 'London, UK',
        result: null,
        summary: "Patient Insights Hub, a clinical dashboard with AI summaries and chat based on a single patient's data.",
        description:
          "One-day hackathon at Databricks' London office to explore the connectors linking Lovable to Databricks lakehouses. Among the databases provided, I picked the one with a GP's patient records and built Patient Insights Hub: a clinical dashboard to search patients and explore encounters, prescriptions, lab results, and notes, with data read live from Databricks via SQL. I added two generative AI features scoped to a single patient: an automatic clinical summary and a Q&A chat, both strictly constrained to the retrieved data only, with no medical advice or diagnostic inference. Stack: React 19, TanStack Start/Router, Vercel AI SDK with Gemini.",
        tags: ['Databricks', 'Lovable', 'Healthcare AI'],
      },
      {
        date: '13 Jun 2026',
        title: 'The Triage: Empatica Technical Day',
        organizer: 'Empatica',
        location: 'Milan, Italy',
        result: null,
        summary: 'A web app that helps nurses decide which patients to see first, using data from wearable sensors.',
        description:
          "A day at Empatica's offices working on a medical triage challenge: build a tool to rank 6 patients with chronic neurological conditions by care priority, using 7 days of wearable sensor data (HR, EDA, temperature, accelerometry + self-reports) fetched via REST API. Our team built a nurse-facing web app and delivered a strong presentation. Great team coordination: some of the most enjoyable collaborative work I've had.",
        tags: ['Healthcare', 'Data Analysis', 'Wearables'],
      },
      {
        date: '9 Jun 2026',
        title: 'TIM Innovation Lab Experience: Women in STEM',
        organizer: 'TIM',
        location: 'Turin, Italy (OGR)',
        result: null,
        summary: "An idea for a VR headset app that explains patients' diagnoses to them, stage by stage.",
        description:
          "Selected for a morning of group work at TIM's Customer Innovation Center at OGR Turin. Our team designed an XR solution (a VR headset tool) to help patients with serious conditions (oncological, autoimmune) understand their diagnosis, treatment journey, and what to expect at each stage. The solution was praised as genuinely innovative by TIM's team.",
        tags: ['XR / VR', 'Healthcare', 'Women in STEM'],
      },
      {
        date: '23 May 2026',
        title: 'Vibathon',
        organizer: 'LifeAtPolito × Lovable',
        location: 'Turin, Italy',
        result: null,
        summary: 'An app that creates events for local venues through an AI voice chat.',
        description:
          'Built an app that lets local venues (restaurants, clubs, associations) create events through a voice AI chat (OpenAI API integration). Events flow into Parley, a Turin-based startup whose chatbot connects users looking for social activities (aperitivo with strangers, a tennis match, a study group) to what\'s happening nearby. Proud of the work even though we didn\'t place.',
        tags: ['Voice AI', 'OpenAI', 'Social'],
      },
      {
        date: '17 Apr 2026',
        title: 'Hackathon SIAE & DataPizza',
        organizer: 'SIAE & DataPizza',
        location: 'Rome, Italy',
        result: 'Top 10 out of 650+',
        summary: 'A Claude Code plugin built from scratch, then used live to develop SIAE+.',
        description:
          'Selected among the top 10 out of 650+ applicants. Built a Claude Code plugin from scratch: SessionStart hook, Conventional Commits gate, a reviewer agent with token budget, and 4 skill files (brainstorming, TDD, implementation, verification). Then used the plugin live to build SIAE+: Vue 3 frontend, TypeScript/Express backend, JWT auth, bcrypt, and 70% Vitest coverage.',
        tags: ['Plugin Dev', 'Full Stack', 'Claude Code'],
      },
      {
        date: '28 Mar 2026',
        title: 'BEST × NTT DATA Hackathon',
        organizer: 'BEST Politecnico di Torino × NTT DATA',
        location: 'Turin, Italy',
        result: '1st Place (143 participants, 40+ teams)',
        summary: 'My first hackathon: leading a team of four to work out where to use AI in the automotive industry.',
        description:
          'My first hackathon. We won it. Led a cross-disciplinary team of 4 through the full challenge: pick an industry vertical, map AI opportunities across its value chain, score and prioritise use cases, and deliver a Make vs Buy strategic recommendation. We chose automotive. Evaluated 20 AI use cases across four process areas (Embedded SW Development, Cybersecurity Engineering, V&V, and Predictive Maintenance) and presented four final recommendations before a jury of NTT DATA experts.',
        tags: ['AI Strategy', 'Automotive', 'Team Lead'],
      },
    ],
  },

  contacts: {
    title: "Let's talk",
    closing:
      "Whether it's a project, a collaboration, or a Rubik's cube speedsolve challenge, my inbox is friendly :)",
    email: 'di.husanu@gmail.com',
    linkedin: 'https://www.linkedin.com/in/dianahusanu/',
    github: 'https://github.com/DianaHus',
  },
}
