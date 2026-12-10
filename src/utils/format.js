// La API usa valores en minúsculas y sin acentos; aquí están sus textos para la interfaz.
export const STATUS_LABELS = {
  abierto: 'Abierto',
  en_progreso: 'En progreso',
  resuelto: 'Resuelto',
  cerrado: 'Cerrado',
}

export const PRIORITY_LABELS = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  critica: 'Crítica',
}

const relativeTime = new Intl.RelativeTimeFormat('es-MX', { numeric: 'auto' })
const fullDate = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' })

const UNITS = [
  ['year', 60 * 60 * 24 * 365],
  ['month', 60 * 60 * 24 * 30],
  ['day', 60 * 60 * 24],
  ['hour', 60 * 60],
  ['minute', 60],
]

/** "hace 3 horas", "ayer"... */
export function formatRelative(isoDate) {
  const seconds = (new Date(isoDate) - Date.now()) / 1000
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relativeTime.format(Math.round(seconds / size), unit)
  }
  return 'hace un momento'
}

/** "9 dic 2026, 17:30" (para el atributo title y el detalle) */
export function formatDate(isoDate) {
  return fullDate.format(new Date(isoDate))
}
