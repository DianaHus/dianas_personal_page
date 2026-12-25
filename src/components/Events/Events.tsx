import { useLanguage } from '../../i18n/LanguageContext'
import type { EventItem } from '../../types'
import { PageHeader } from '../PageHeader/PageHeader'

interface EventRowProps {
  item: EventItem
  upcomingLabel: string
  storyLabel: string
}

function EventRow({ item, upcomingLabel, storyLabel }: EventRowProps) {
  return (
    <li className="grid gap-x-12 gap-y-5 border-b-[3px] border-current py-7 lg:grid-cols-[1fr_1.35fr] lg:py-9">
      <div>
        {(item.upcoming || item.result) && (
          <p className="mb-4 flex flex-wrap gap-3 font-semibold">
            {item.upcoming && <span className="border-[3px] border-current px-3 py-1">{upcomingLabel}</span>}
            {item.result && <span className="bg-pop-sole px-3 py-1 text-pop-blu">{item.result}</span>}
          </p>
        )}
        <h2 className="title text-[clamp(2.1rem,3.8vw,3.5rem)] leading-none">{item.title}</h2>
        <p className="mt-4">{item.organizer}</p>
        <p className="mt-1 font-semibold">{item.date}</p>
        <p className="mt-1">{item.location}</p>
      </div>

      <div className="max-w-[42rem] space-y-5">
        <p className="text-[1.375rem] font-medium leading-snug">{item.summary}</p>
        <p className="font-semibold">{item.tags.join(', ')}</p>
        <details>
          <summary className="link w-fit cursor-pointer">{storyLabel}</summary>
          <p className="mt-4 text-lg leading-relaxed">{item.description}</p>
        </details>
        {item.links && item.links.length > 0 && (
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {item.links.map(link => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="link">
                {link.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </li>
  )
}

export function Events() {
  const { t } = useLanguage()
  const { events } = t

  return (
    <section className="page">
      <PageHeader title={events.title} />
      <ul>
        {events.items.map(item => (
          <EventRow key={item.title} item={item} upcomingLabel={events.upcomingLabel} storyLabel={events.storyLabel} />
        ))}
      </ul>
    </section>
  )
}
