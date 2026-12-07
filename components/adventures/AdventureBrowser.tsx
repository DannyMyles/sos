'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Compass, RefreshCw } from 'lucide-react'
import { Adventure, api } from '@/lib/api'
import AdventureCard from './AdventureCard'
import FeaturedAdventure from './FeaturedAdventure'
import NoEventsFallback from './NoEventsFallback'
import BookingModal from '@/components/booking/BookingModal'

// One request per page view: every component that needs the list (hero,
// featured card, grid, calendar) shares the same in-flight promise per kind.
type Kind = 'adventure' | 'event' | undefined
const cache = new Map<Kind, { at: number; promise: Promise<Adventure[]> }>()
function fetchAdventures(kind: Kind, force = false) {
  const hit = cache.get(kind)
  if (!force && hit && Date.now() - hit.at <= 30_000) return hit.promise
  const entry = { at: Date.now(), promise: api.adventures({ upcoming: true, kind }) }
  entry.promise.catch(() => {
    if (cache.get(kind) === entry) cache.delete(kind)
  })
  cache.set(kind, entry)
  return entry.promise
}

interface AdventuresState {
  adventures: Adventure[]
  loading: boolean
  error: string
}

/** Loads upcoming adventures and/or events from the shared API (this app's data only); both when `kind` is omitted. */
export function useAdventures(kind?: 'adventure' | 'event') {
  const [state, setState] = useState<AdventuresState>({ adventures: [], loading: true, error: '' })

  const run = useCallback((force: boolean) => {
    let live = true
    fetchAdventures(kind, force)
      .then((adventures) => live && setState({ adventures, loading: false, error: '' }))
      .catch((e) => live && setState((s) => ({ ...s, loading: false, error: e instanceof Error ? e.message : 'Could not load adventures.' })))
    return () => {
      live = false
    }
  }, [kind])

  useEffect(() => run(false), [run])

  /** Refresh after a booking (keeps the current list on screen) or retry after an error. */
  const reload = useCallback(() => {
    setState((s) => (s.error ? { ...s, loading: true, error: '' } : s))
    run(true)
  }, [run])

  return { ...state, reload }
}

function SkeletonCard() {
  return (
    <div className="card overflow-hidden" aria-hidden>
      <div className="aspect-[4/3] animate-pulse bg-stone-200" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 animate-pulse rounded bg-stone-200" />
        <div className="h-4 w-full animate-pulse rounded bg-stone-100" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-stone-100" />
        <div className="mt-6 h-10 animate-pulse rounded bg-stone-200" />
      </div>
    </div>
  )
}

interface AdventureBrowserProps {
  /** Show category/difficulty filters (the full Adventures page). */
  filters?: boolean
  /** Cap the number of cards (e.g. on the home page). */
  limit?: number
  /** Show the first bookable adventure as a large featured card above the grid. */
  featured?: boolean
  /** Include the private-trip card in the no-events fallback (off where the page has its own). */
  fallbackPrivateTrip?: boolean
  /** Category to start filtered on (e.g. from /adventures?type=Trekking). */
  initialCategory?: string
  /** Trips (default) or events (Admin → Adventures & events → Type). */
  kind?: 'adventure' | 'event'
}

export default function AdventureBrowser({ filters = false, limit, featured = false, fallbackPrivateTrip = true, initialCategory, kind = 'adventure' }: AdventureBrowserProps) {
  const { adventures, loading, error, reload } = useAdventures(kind)
  const [category, setCategory] = useState(initialCategory || 'All')
  const [difficulty, setDifficulty] = useState('Any level')
  const [booking, setBooking] = useState<Adventure | null>(null)

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(adventures.map((a) => a.category).filter(Boolean) as string[])).sort()],
    [adventures]
  )
  const difficulties = useMemo(
    () => ['Any level', ...Array.from(new Set(adventures.map((a) => a.difficulty).filter(Boolean) as string[]))],
    [adventures]
  )

  const filtered = adventures
    .filter((a) => category === 'All' || a.category === category)
    .filter((a) => difficulty === 'Any level' || a.difficulty === difficulty)
  const lead = featured ? (filtered.find((a) => a.spotsRemaining > 0) ?? filtered[0]) : undefined
  const visible = filtered.filter((a) => a !== lead).slice(0, limit)

  const chip = (active: boolean) =>
    `whitespace-nowrap border px-4 py-2.5 font-display text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
      active ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white text-stone-600 hover:border-stone-900 hover:text-stone-900'
    }`

  return (
    <>
      {filters && adventures.length > 0 && (
        <div className="mb-10 space-y-3 border-b border-stone-200 pb-8">
          <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            <span className="mr-2 hidden text-[15px] font-display font-medium tracking-[0.02em] text-stone-500 sm:inline">Type</span>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={chip(category === c)} aria-pressed={category === c}>
                {c}
              </button>
            ))}
          </div>
          {difficulties.length > 2 && (
            <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              <span className="mr-2 hidden text-[15px] font-display font-medium tracking-[0.02em] text-stone-500 sm:inline">Level</span>
              {difficulties.map((d) => (
                <button key={d} onClick={() => setDifficulty(d)} className={chip(difficulty === d)} aria-pressed={difficulty === d}>
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: limit ?? 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="card mx-auto max-w-lg p-10 text-center">
          <p className="mb-6 text-stone-700">{error}</p>
          <button onClick={reload} className="btn btn-outline">
            <RefreshCw /> Try again
          </button>
        </div>
      ) : adventures.length === 0 ? (
        <NoEventsFallback privateTrip={fallbackPrivateTrip} kind={kind} />
      ) : filtered.length === 0 ? (
        <div className="card mx-auto max-w-lg p-10 text-center">
          <Compass className="mx-auto mb-4 h-10 w-10 text-accent-500" />
          <p className="mb-2 text-lg font-extrabold tracking-tight text-stone-900">Nothing matches these filters</p>
          <p className="mb-7 text-sm leading-relaxed text-stone-500">Try another category or level.</p>
          <button onClick={() => { setCategory('All'); setDifficulty('Any level') }} className="btn btn-outline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-6 lg:space-y-8">
          {lead && <FeaturedAdventure adventure={lead} onBook={setBooking} />}
          {visible.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {visible.map((a) => (
                <AdventureCard key={a.id} adventure={a} onBook={setBooking} />
              ))}
            </div>
          )}
        </div>
      )}

      {booking && <BookingModal adventure={booking} onClose={() => setBooking(null)} onBooked={reload} />}
    </>
  )
}
