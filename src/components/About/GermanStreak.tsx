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
    <div className="rounded-2xl p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
      <h3 className="font-serif text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
        {/* Le due frasi sono sovrapposte nella stessa cella, così la card non si muove.
            È un button per funzionare anche da tastiera e con un tocco su mobile. */}
        <button type="button" className="group grid text-left cursor-default">
          <span lang="de" className="col-start-1 row-start-1 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
            {GERMAN_TITLE}
          </span>
          <span className="col-start-1 row-start-1 text-pink-500 dark:text-pink-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            {german.title}
          </span>
        </button>
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {german.text}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <svg className="w-7 h-7 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />
        </svg>
        <span className="font-serif lining-nums text-5xl font-medium leading-none text-gray-900 dark:text-gray-100">
          {days}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">{german.streakLabel}</span>
      </div>

      {PROFILE_URL && (
        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-fit text-sm font-medium text-pink-500 bg-pink-50 dark:bg-pink-950/40 hover:bg-pink-100 dark:hover:bg-pink-950/70 transition-colors px-3 py-1 rounded-full flex items-center gap-1.5"
        >
          {german.linkLabel}
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      )}
    </div>
  )
}
