import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LANGUAGES, useLanguage, type Language } from '../../i18n/LanguageContext'
import { useTheme } from '../../theme/ThemeContext'

// Nome di ogni lingua nella lingua stessa, per gli screen reader
const LANGUAGE_NAMES: Record<Language, string> = {
  it: 'Italiano',
  en: 'English',
  de: 'Deutsch',
}

// Anello di focus ben visibile su tutti i colori del sito
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pop-blu dark:focus-visible:outline-pop-burro'

export function Navbar() {
  const { lang, t, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  // Sulla home i link non compaiono: la navigazione è l'elenco delle pagine nell'hero
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Stato locale per il menu mobile — non serve nel context perché
  // è rilevante solo per questo componente
  const [menuOpen, setMenuOpen] = useState(false)

  // Array di link — usiamo `t.nav.*` così cambiano automaticamente con la lingua
  const links = [
    { to: '/about', label: t.nav.about },
    { to: '/projects', label: t.nav.projects },
    { to: '/experience', label: t.nav.experience },
    { to: '/events', label: t.nav.events },
    { to: '/contacts', label: t.nav.contacts },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-pop-burro dark:bg-pop-blu text-pop-blu dark:text-pop-burro">
      <div className="h-16 flex items-center justify-between px-6 lg:px-16">

        {/* Brand / logo */}
        <NavLink
          to="/"
          end
          onClick={() => setMenuOpen(false)}
          className={`font-display text-2xl font-extrabold ${FOCUS}`}
        >
          &lt;Di <span>/</span>&gt;
        </NavLink>

        {/* Nav links — visibili solo da lg in su (sotto, i testi più lunghi non ci starebbero) */}
        {!isHome && (
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `text-sm xl:text-base decoration-[3px] underline-offset-[6px] hover:underline ${FOCUS} ${isActive ? 'font-semibold underline' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        {/* Theme toggle + selettore lingua + hamburger (mobile e tablet) */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Toggle tema: ☀️ in dark mode per tornare al chiaro, 🌙 in light mode per il buio */}
          <button
            onClick={toggleTheme}
            className={`w-9 h-9 flex items-center justify-center rounded-full border-2 border-pop-blu dark:border-pop-burro hover:bg-pop-sole hover:text-pop-blu transition-colors ${FOCUS}`}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              // Sun icon — light mode
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              // Moon icon — dark mode
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Selettore lingua: un bottone per lingua, quella attiva è evidenziata */}
          <div
            role="group"
            aria-label="Lingua / Language / Sprache"
            className="flex items-center p-0.5 rounded-full border-2 border-pop-blu dark:border-pop-burro"
          >
            {LANGUAGES.map(code => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={`${code.toUpperCase()} – ${LANGUAGE_NAMES[code]}`}
                className={`text-xs font-semibold tracking-wider uppercase px-2 sm:px-2.5 py-1.5 rounded-full transition-colors ${FOCUS} ${lang === code
                  ? 'bg-pop-blu text-pop-burro dark:bg-pop-burro dark:text-pop-blu'
                  : 'hover:bg-pop-sole hover:text-pop-blu'
                  }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Hamburger — visibile sotto lg, mai sulla home */}
          {!isHome && (
            <button
              className={`lg:hidden -mr-1.5 p-1.5 ${FOCUS}`}
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeWidth={3} d={menuOpen ? 'M5 19L19 5M5 5l14 14' : 'M3 6h18M3 12h18M3 18h18'} />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Menu mobile — si apre sotto la navbar quando menuOpen è true */}
      {!isHome && menuOpen && (
        <nav className="lg:hidden max-h-[calc(100svh-4rem)] overflow-y-auto px-6 pb-6">
          <ul className="border-b-[3px] border-current">
            {links.map(link => (
              <li key={link.to} className="border-t-[3px] border-current">
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `fill-row flex min-h-[4rem] items-center px-3 font-display text-2xl font-extrabold tracking-[-0.03em] decoration-[3px] underline-offset-[6px] ${isActive ? 'underline' : ''}`}
                  onClick={() => setMenuOpen(false)}   // chiudi il menu dopo il click
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
