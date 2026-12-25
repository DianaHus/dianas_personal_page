import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { en, type Translations } from './en'
import { it } from './it'
import { de } from './de'

// =============================================================================
// LANGUAGE CONTEXT
//
// Un Context React rende un valore disponibile a tutti i componenti nell'albero
// senza doverlo passare manualmente come prop a ogni livello ("prop drilling").
//
// Pattern:
//   1. createContext() — crea il "contenitore"
//   2. <Provider> in App.tsx — fornisce il valore a tutta l'app
//   3. useLanguage() nei componenti — legge il valore dal context
// =============================================================================

// Dizionari disponibili: per aggiungere una lingua basta una riga qui
const translations = { it, en, de } satisfies Record<string, Translations>

// Union type ricavato dalle chiavi: 'it' | 'en' | 'de'
export type Language = keyof typeof translations

export const LANGUAGES = Object.keys(translations) as Language[]

const STORAGE_KEY = 'lang'

// Il tipo del valore che il context espone ai componenti figli
interface LanguageContextType {
  lang: Language
  t: Translations       // `t` = translations (convenzione comune nelle app i18n)
  setLang: (lang: Language) => void
}

// Creiamo il context con `null` come valore iniziale.
// `null` indica che il context non è ancora stato inizializzato dal Provider.
// Il tipo generico `<LanguageContextType | null>` è necessario proprio per questo.
const LanguageContext = createContext<LanguageContextType | null>(null)

// =============================================================================
// PROVIDER
// Questo componente avvolge l'app in App.tsx e fornisce le traduzioni.
// `{ children: ReactNode }` è il pattern standard per componenti wrapper.
// =============================================================================
export function LanguageProvider({ children }: { children: ReactNode }) {
  // Inizializzazione lazy: riprende l'ultima lingua scelta, altrimenti italiano
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return LANGUAGES.find(l => l === saved) ?? 'it'
  })

  // Aggiorna <html lang> (screen reader, sillabazione, traduttori) e ricorda la scelta
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  // Selezioniamo il dizionario corretto in base allo stato corrente
  const t: Translations = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

// =============================================================================
// HOOK PERSONALIZZATO
// Invece di scrivere `useContext(LanguageContext)` in ogni componente,
// usiamo questo hook che gestisce anche il caso di errore.
// =============================================================================
export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext)

  // Se il hook viene chiamato fuori dal Provider, `ctx` è null.
  // Il type narrowing di TypeScript capisce che dopo questo if, ctx non è null.
  if (!ctx) {
    throw new Error('useLanguage() deve essere usato dentro <LanguageProvider>')
  }

  return ctx
}
