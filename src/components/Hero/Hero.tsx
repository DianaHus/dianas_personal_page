import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import './hero.css'

export function Hero() {
  const { t } = useLanguage()

  // Il saluto è "frase + NBSP + soprannome": le virgolette restano quelle della lingua
  const [phrase, nick] = t.hero.greeting.split('\u00A0')

  // "Diana Husanu, Computer Engineer" → nome + ruolo
  const [name, role] = t.hero.role.split(/,\s*/)

  const pages = [
    { to: '/about', label: t.nav.about },
    { to: '/projects', label: t.nav.projects },
    { to: '/experience', label: t.nav.experience },
    { to: '/events', label: t.nav.events },
    { to: '/contacts', label: t.nav.contacts },
  ]

  return (
    <section className="home bg-pop-burro text-pop-blu dark:bg-pop-blu dark:text-pop-burro">
      <div className="home-main">
        {/* Il soprannome gigante è un elemento a parte: qui resta per gli screen reader */}
        <h1 className="home-phrase font-display font-extrabold">
          {phrase}
          <span className="sr-only">{`\u00A0${nick}`}</span>
        </h1>
        <p className="home-nick font-display font-extrabold dark:text-pop-sole" aria-hidden="true">
          {nick}
        </p>
        <div className="home-text">
          <p>
            <strong className="font-semibold">{name}</strong>
            <br />
            {role}
          </p>
          <p className="mt-4">{t.hero.tagline}</p>
        </div>
      </div>

      <nav aria-label={name}>
        <ul className="home-pages font-display font-extrabold">
          {pages.map(page => (
            <li key={page.to}>
              <NavLink to={page.to}>{page.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
