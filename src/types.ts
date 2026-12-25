// =============================================================================
// INTERFACCE TYPESCRIPT PER I DATI DEL PORTFOLIO
//
// Definire le interfacce separatamente dai dati ha diversi vantaggi:
//   1. Documentazione implicita: la "forma" dei dati è esplicita e leggibile
//   2. Riuso: stessa interfaccia usata in più componenti e nei file i18n
//   3. Type safety: TypeScript ci avvisa se un oggetto non rispetta la struttura
//
// `interface` vs `type`: entrambi funzionano per oggetti. `interface` è più
// leggibile per strutture dati, `type` è più flessibile per unioni/intersezioni.
// =============================================================================

/**
 * Rappresenta un progetto nel portfolio.
 *
 * `demo: string | null` — union type: il valore può essere una stringa OPPURE null.
 * È null quando il progetto non ha ancora un link live (es. WIP o solo su GitHub).
 */
export interface Project {
  title: string
  description: string
  stack: string[]       // Array di stringhe: es. ['React', 'TypeScript', 'Node.js']
  github: string
  demo: string | null   // null = nessun link live disponibile
  image: string | null  // screenshot URL o path locale, null se non disponibile
  features: string[]    // 3–5 bullet point sulle funzionalità principali
}

/**
 * Rappresenta una voce nella timeline — usata sia per formazione che per lavoro.
 * Riutilizzare la stessa interfaccia evita duplicazioni e mantiene la struttura coerente.
 */
export interface ExperienceItem {
  year: string          // es. '2021 – 2024' o '2023'
  title: string
  place: string
  description: string
}

/**
 * Rappresenta un hackathon o evento nella sezione dedicata.
 * `result` è null quando non c'è un piazzamento da mostrare (semplice partecipazione).
 */
export interface EventItem {
  date: string          // es. "Apr 2026"
  title: string
  organizer: string
  location: string
  summary: string           // una frase, sempre visibile; la descrizione completa si apre a parte
  description: string
  result: string | null // es. "1st Place", null se partecipazione
  tags: string[]
  upcoming?: boolean    // true = evento futuro, mostra badge diverso e bordo tratteggiato
  links?: { label: string; url: string }[] // link esterni opzionali, mostrati in fondo alla card
}

/**
 * Testi del blocco sul tedesco nella sezione About.
 */
export interface GermanBlock {
  title: string         // traduzione del titolo in tedesco, visibile al passaggio del mouse
  text: string
  streakLabel: string   // etichetta accanto al numero di giorni
  linkLabel: string     // mostrata solo se PROFILE_URL non è vuoto
}
