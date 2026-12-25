import { useLanguage } from '../../i18n/LanguageContext'
import { PageHeader } from '../PageHeader/PageHeader'

// Versione breve da mostrare: senza "https://" e "www." (l'href resta completo)
function toDisplayUrl(value: string) {
  return value.replace(/^https?:\/\//i, '').replace(/^www\./i, '')
}

export function Contacts() {
  const { t } = useLanguage()
  const { contacts } = t

  const links = [
    { label: 'Email', value: contacts.email, href: `mailto:${contacts.email}`, external: false },
    { label: 'LinkedIn', value: toDisplayUrl(contacts.linkedin), href: contacts.linkedin, external: true },
    { label: 'GitHub', value: toDisplayUrl(contacts.github), href: contacts.github, external: true },
  ]

  return (
    <section className="page">
      <PageHeader title={contacts.title} />
      <p className="max-w-[42rem] py-8 text-xl leading-snug lg:py-10">{contacts.closing}</p>

      <ul className="border-b-[3px] border-current">
        {links.map(link => (
          <li key={link.label} className="border-t-[3px] border-current">
            <a
              href={link.href}
              // I link esterni si aprono in nuova scheda; mailto no
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="fill-row flex flex-col gap-x-8 gap-y-2 px-3 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-6 lg:py-8"
            >
              <span className="title text-[clamp(2.5rem,6vw,5rem)] leading-none">{link.label}</span>
              <span className="underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] sm:text-lg lg:text-xl">{link.value}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-10">
        © {new Date().getFullYear()} Diana Husanu — built with React & Tailwind
      </p>
    </section>
  )
}
