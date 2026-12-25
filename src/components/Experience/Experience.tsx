import { useLanguage } from '../../i18n/LanguageContext'
import type { ExperienceItem } from '../../types'
import { PageHeader } from '../PageHeader/PageHeader'

interface ColumnProps {
  title: string
  items: ExperienceItem[]
  className: string   // rientro verso la linea centrale: le linee la toccano, i testi no
}

function Column({ title, items, className }: ColumnProps) {
  return (
    <div>
      <h2 className={`title py-8 text-[clamp(2.1rem,3.8vw,3.5rem)] leading-none ${className}`}>{title}</h2>
      <ul>
        {items.map(item => (
          <li key={item.title} className={`border-t-[3px] border-current py-8 ${className}`}>
            <p className="font-semibold">{item.year}</p>
            <h3 className="title mt-2 max-w-[42rem] text-[1.75rem] leading-[1.1]">{item.title}</h3>
            <p className="mt-2">{item.place}</p>
            <p className="mt-4 max-w-[42rem] leading-relaxed">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Experience() {
  const { t } = useLanguage()
  const { experience } = t

  return (
    <section className="page">
      <PageHeader title={experience.title} />
      <div className="lg:grid lg:grid-cols-2">
        <Column {...experience.work} className="lg:pr-10" />
        <div className="border-t-[3px] border-current lg:border-l-[3px] lg:border-t-0">
          <Column {...experience.education} className="lg:pl-10" />
        </div>
      </div>
    </section>
  )
}
