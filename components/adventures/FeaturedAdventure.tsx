import { ArrowRight, Calendar, Clock, MapPin, Mountain, Users } from 'lucide-react'
import { Adventure, formatDate, formatKES } from '@/lib/api'

/** Large horizontal card for the next bookable adventure. */
export default function FeaturedAdventure({ adventure, onBook }: { adventure: Adventure; onBook: (a: Adventure) => void }) {
  const full = adventure.spotsRemaining <= 0
  const fewLeft = !full && adventure.spotsRemaining <= 5

  return (
    <article className="reveal group grid overflow-hidden rounded-xl bg-stone-950 text-white lg:grid-cols-12">
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-900 lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
        {adventure.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={adventure.image} alt={adventure.title} className="zoom-img h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-800 to-stone-950">
            <Mountain className="h-16 w-16 text-accent-500/60" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-stone-950/60" aria-hidden />
        <span className="chip absolute left-5 top-5 bg-accent-500 text-white">Next up</span>
      </div>

      <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-5">
        <p className="text-[13px] font-display font-medium uppercase tracking-[0.2em] text-accent-400">
          {[adventure.category, adventure.difficulty].filter(Boolean).join(' · ') || 'Adventure'}
        </p>
        <h3 className="headline headline-md mt-4">{adventure.title}</h3>
        {adventure.description && <p className="mt-4 line-clamp-3 leading-relaxed text-white/65">{adventure.description}</p>}

        <ul className="mt-7 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
          <li className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 shrink-0 text-accent-500" />
            {formatDate(adventure.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          </li>
          {(adventure.time || adventure.duration) && (
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-accent-500" />
              {[adventure.time, adventure.duration].filter(Boolean).join(' · ')}
            </li>
          )}
          {adventure.location && (
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent-500" /> {adventure.location}
            </li>
          )}
          <li className={`flex items-center gap-2.5 ${full ? 'text-red-400' : fewLeft ? 'font-semibold text-amber-300' : ''}`}>
            <Users className="h-4 w-4 shrink-0 text-accent-500" />
            {full ? 'Fully booked' : fewLeft ? `Only ${adventure.spotsRemaining} spots left` : `${adventure.spotsRemaining} spots open`}
          </li>
        </ul>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">
          <div>
            <p className="text-sm font-display font-medium tracking-[0.02em] text-white/70">{adventure.price > 0 ? 'Per person' : 'Pricing'}</p>
            <p className="text-2xl font-extrabold tracking-tight">{adventure.price > 0 ? formatKES(adventure.price) : 'On request'}</p>
          </div>
          <button onClick={() => onBook(adventure)} disabled={full} className="btn btn-primary">
            {full ? 'Fully booked' : 'Book your spot'} {!full && <ArrowRight className="arrow" />}
          </button>
        </div>
      </div>
    </article>
  )
}
