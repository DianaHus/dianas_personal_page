import { useEffect, useState } from 'react'
import { PROFILE_URL, STREAK_START } from '../../config/duolingo'
import { useLanguage } from '../../i18n/LanguageContext'
import { getStreakDays } from './streak'

// Uguale in tutte le lingue del sito: la traduzione (german.title) appare al passaggio del mouse
const GERMAN_TITLE = 'Hallooo! Ich verstehe nur Bahnhof 🚂'

export function GermanStreak() {
  const { t } = useLanguage()
  const { german } = t.about
  const [days, setDays] = useState(() => getStreakDays(STREAK_START))

  // Ricontrolla ogni 30 secondi e quando la scheda torna visibile (i timer
  // rallentano in background). React ri-renderizza solo se il numero cambia.
  useEffect(() => {
    const update = () => setDays(getStreakDays(STREAK_START))
    const timer = window.setInterval(update, 30_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div className="bg-pop-sole p-6 text-pop-blu lg:p-8">
      <h2 className="title text-[1.75rem] leading-tight">
        {/* Le due frasi sono sovrapposte nella stessa cella, così il blocco non si muove.
            È un button per funzionare anche da tastiera e con un tocco su mobile. */}
        <button type="button" className="group grid text-left cursor-default">
          <span lang="de" className="col-start-1 row-start-1 motion-safe:transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
            {GERMAN_TITLE}
          </span>
          <span className="col-start-1 row-start-1 opacity-0 motion-safe:transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            {german.title}
          </span>
        </button>
      </h2>
      <p className="mt-3 max-w-[42rem]">{german.text}</p>

      <p className="mt-6">
        <span className="title block text-[clamp(7rem,14vw,13rem)] leading-[0.85]">{days}</span>
        <span className="mt-3 block font-semibold">{german.streakLabel}</span>
      </p>

      {PROFILE_URL && (
        <p className="mt-6">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-2 underline-offset-4 hover:bg-pop-blu hover:text-pop-sole"
          >
            {german.linkLabel}
          </a>
        </p>
      )}
    </div>
  )
}
