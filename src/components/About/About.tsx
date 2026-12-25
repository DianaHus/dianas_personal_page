import { useLanguage } from '../../i18n/LanguageContext'
import { PageHeader } from '../PageHeader/PageHeader'
import { GermanStreak } from './GermanStreak'

export function About() {
  const { t } = useLanguage()
  const { about } = t
  const [intro, ...paragraphs] = about.bio

  return (
    <section className="page">
      <PageHeader title={about.title} />

      <div className="lg:grid lg:grid-cols-[1.35fr_1fr]">

        {/* Colonna sinistra: bio, con il primo paragrafo grande */}
        <div className="space-y-6 py-10 lg:py-12 lg:pr-12">
          <p className="title max-w-[42rem] text-[clamp(1.5rem,6.5vw,1.9rem)] leading-[1.15]">{intro}</p>
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="max-w-[42rem] text-lg leading-relaxed">{paragraph}</p>
          ))}
        </div>

        {/* Colonna destra: le due liste e il blocco sul tedesco, separati da linee */}
        <div className="border-t-[3px] border-current lg:border-l-[3px] lg:border-t-0">
          {[about.loves, about.dislikes].map(list => (
            <div key={list.title} className="border-b-[3px] border-current py-8 lg:px-8">
              <h2 className="title mb-4 text-[1.75rem] leading-tight">{list.title}</h2>
              <ul className="max-w-[42rem] space-y-2">
                {list.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
          <GermanStreak />
        </div>
      </div>
    </section>
  )
}
