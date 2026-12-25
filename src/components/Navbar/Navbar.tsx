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

export function Navbar() {
  const { lang, t, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  // La home è una "cover" con colori suoi: la navigazione principale vive già nell'hero
  // (l'elenco delle pagine in fondo), quindi qui nascondiamo i link — restano solo logo,
  // tema e lingua. Su tutte le altre pagine la navbar è invariata.
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Anello di focus ben visibile sui colori della home
  const homeFocus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pop-blu dark:focus-visible:outline-pop-burro'

  const languageColors = (active: boolean) => {
    if (isHome) {
      return active
        ? 'bg-pop-blu text-pop-burro dark:bg-pop-burro dark:text-pop-blu'
        : 'hover:bg-pop-sole hover:text-pop-blu'
    }
    return active
      ? 'bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300'
      : 'text-gray-500 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400'
  }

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
    <header className={`fixed top-0 left-0 right-0 z-50 ${isHome
      ? 'bg-pop-burro dark:bg-pop-blu text-pop-blu dark:text-pop-burro'
      : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md transition-colors duration-300 border-b border-gray-100 dark:border-gray-800'}`}>
      <div className={`h-16 flex items-center justify-between px-6 ${isHome ? 'lg:px-16' : 'max-w-6xl mx-auto'}`}>

        {/* Brand / logo */}
        <NavLink
          to="/"
          end
          className={isHome
            ? `font-display text-2xl font-extrabold rounded ${homeFocus}`
            : 'font-serif text-xl font-medium text-gray-900 dark:text-gray-100 hover:opacity-70 transition-opacity'}
        >
          &lt;Di <span className={isHome ? undefined : 'text-pink-400'}>/</span>&gt;
        </NavLink>

        {/* Nav links — visibili solo da lg in su (sotto, i testi più lunghi non ci starebbero).
            Sulla home non compaiono: la navigazione è l'indice nell'hero. */}
        {!isHome && (
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `text-sm transition-colors ${isActive
                  ? 'text-pink-500 dark:text-pink-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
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
            className={`flex items-center justify-center rounded-full transition-colors ${isHome
              ? `w-9 h-9 border-2 border-pop-blu dark:border-pop-burro hover:bg-pop-sole hover:text-pop-blu ${homeFocus}`
              : 'w-8 h-8 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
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
            className={`flex items-center p-0.5 rounded-full ${isHome
              ? 'border-2 border-pop-blu dark:border-pop-burro'
              : 'border border-pink-200 dark:border-pink-800'}`}
          >
            {LANGUAGES.map(code => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={`${code.toUpperCase()} – ${LANGUAGE_NAMES[code]}`}
                className={`text-xs font-semibold tracking-wider uppercase px-2 sm:px-2.5 py-1.5 rounded-full transition-colors ${isHome ? homeFocus : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pink-400'} ${languageColors(lang === code)}`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Hamburger — visibile sotto lg, mai sulla home */}
          {!isHome && (
            <button
              className="lg:hidden p-1.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Menu mobile — si apre sotto la navbar quando menuOpen è true */}
      {!isHome && menuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 py-5 flex flex-col gap-4">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `text-sm transition-colors py-1 ${isActive
                ? 'text-pink-500 dark:text-pink-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              onClick={() => setMenuOpen(false)}   // chiudi il menu dopo il click
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
