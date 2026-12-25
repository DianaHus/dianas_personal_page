const DAY_MS = 24 * 60 * 60 * 1000

const romeDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})

/**
 * Giorni di streak: giorni di calendario trascorsi da `start` (AAAA-MM-GG), più 1.
 *
 * Il giorno corrente è quello di Roma, ovunque si trovi chi visita il sito.
 * Le due date sono confrontate come mezzanotti UTC, dove ogni giorno dura
 * sempre 24 ore: così il cambio dell'ora legale non sposta il conteggio.
 */
export function getStreakDays(start: string, now: Date = new Date()): number {
  const parts = romeDate.formatToParts(now)
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value)
  const today = Date.UTC(get('year'), get('month') - 1, get('day'))

  const [year, month, day] = start.split('-').map(Number)
  return Math.round((today - Date.UTC(year, month - 1, day)) / DAY_MS) + 1
}
