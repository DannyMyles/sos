import { Clock, MapPin, Mountain, Users } from 'lucide-react'
import { Adventure, formatDate, formatKES } from '@/lib/api'

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  intermediate: 'bg-amber-50 text-amber-700 ring-amber-200',
  advanced: 'bg-red-50 text-red-700 ring-red-200',
}

/** Badge colours for a difficulty label (also used by the calendar). */
export function difficultyClass(difficulty: string | null) {
  return DIFFICULTY_STYLES[(difficulty ?? '').toLowerCase()] ?? 'bg-stone-100 text-stone-700 ring-stone-200'
}

/** 1–3 bars for the difficulty meter. */
function difficultyLevel(difficulty: string | null) {
  const d = (difficulty ?? '').toLowerCase()
  return d === 'advanced' ? 3 : d === 'intermediate' ? 2 : d === 'beginner' ? 1 : 0
}

export default function AdventureCard({ adventure, onBook }: { adventure: Adventure; onBook: (a: Adventure) => void }) {
  const full = adventure.spotsRemaining <= 0
  const fewLeft = !full && adventure.spotsRemaining <= 5
  const level = difficultyLevel(adventure.difficulty)
  const day = formatDate(adventure.date, { day: 'numeric' })
  const month = formatDate(adventure.date, { month: 'short' })

  return (
    <article className="reveal card card-hover group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
        {adventure.image ? (
          // Admin-uploaded images can come from any host, so a plain <img> is used.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={adventure.image} alt={adventure.title} loading="lazy" className="zoom-img h-full w-full object-cover object-[50%_25%]" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-800 to-stone-950">
            <Mountain className="h-14 w-14 text-accent-500/60" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" aria-hidden />

        <div className="absolute left-4 top-4 flex flex-col items-center rounded-md bg-white px-3 py-2 text-center shadow-lg">
          <span className="text-2xl font-black leading-none text-stone-900">{day}</span>
          <span className="mt-1 text-xs font-display font-medium uppercase tracking-[0.16em] text-accent-600">{month}</span>
        </div>
        {adventure.category && (
          <span className="chip absolute right-4 top-4 bg-stone-950/70 text-white backdrop-blur-sm">{adventure.category}</span>
        )}
        <span
          className={`chip absolute bottom-4 left-4 ${
            full ? 'bg-red-600 text-white' : fewLeft ? 'bg-amber-400 text-stone-950' : 'bg-white/90 text-stone-900'
          }`}
        >
          <Users className="h-3 w-3" />
          {full ? 'Fully booked' : fewLeft ? `Only ${adventure.spotsRemaining} left` : `${adventure.spotsRemaining} spots open`}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
        <h3 className="text-lg font-display font-semibold uppercase leading-snug text-stone-900">{adventure.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-500">{adventure.description}</p>

        <ul className="mt-5 space-y-2 text-sm text-stone-600">
          {(adventure.duration || adventure.time) && (
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-accent-500" />
              {formatDate(adventure.date)} · {adventure.duration || adventure.time}
            </li>
          )}
          {adventure.location && (
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-accent-500" />
              <span className="truncate">{adventure.location}</span>
            </li>
          )}
        </ul>

        {adventure.difficulty && (
          <div className="mt-5 flex items-center gap-3">
            {level > 0 && (
              <span className="flex items-end gap-0.5" aria-hidden>
                {[1, 2, 3].map((n) => (
                  <span key={n} className={`w-1.5 rounded-sm ${n <= level ? 'bg-accent-500' : 'bg-stone-200'}`} style={{ height: 6 + n * 4 }} />
                ))}
              </span>
            )}
            <span className="text-[15px] font-display font-medium tracking-[0.02em] text-stone-700">{adventure.difficulty}</span>
          </div>
        )}
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-stone-100 pt-5">
          <div>
            <p className="text-sm font-display font-medium tracking-[0.02em] text-stone-500">{adventure.price > 0 ? 'Per person' : 'Pricing'}</p>
            <p className="text-xl font-black tracking-tight text-stone-900">
              {adventure.price > 0 ? formatKES(adventure.price) : 'On request'}
            </p>
          </div>
          <button onClick={() => onBook(adventure)} disabled={full} className="btn btn-primary btn-sm">
            {full ? 'Full' : adventure.kind === 'event' ? 'Save my spot' : 'Book now'}
          </button>
        </div>
      </div>
    </article>
  )
}
