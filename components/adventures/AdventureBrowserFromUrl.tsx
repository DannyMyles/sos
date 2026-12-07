'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import AdventureBrowser from './AdventureBrowser'

const TABS = [
  { show: undefined, label: 'Trips', href: '/adventures' },
  { show: 'events', label: 'Events', href: '/adventures?show=events' },
] as const

/**
 * Adventures page browser: Trips / Events tabs (?show=events; Admin → Adventures & events → Type),
 * starting filtered on ?type= (links from the home page's adventure types).
 */
export default function AdventureBrowserFromUrl() {
  const params = useSearchParams()
  const type = params.get('type') ?? undefined
  const events = params.get('show') === 'events'
  return (
    <>
      <nav aria-label="Trips or events" className="mb-8 inline-flex border border-stone-300 bg-white p-1">
        {TABS.map((t) => {
          const active = (t.show === 'events') === events
          return (
            <Link
              key={t.label}
              href={t.href}
              scroll={false}
              aria-current={active ? 'page' : undefined}
              className={`px-6 py-2.5 font-display text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
                active ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.label}
            </Link>
          )
        })}
      </nav>
      {events ? (
        <AdventureBrowser key="events" kind="event" filters fallbackPrivateTrip={false} />
      ) : (
        <AdventureBrowser key={type ?? 'all'} filters featured fallbackPrivateTrip={false} initialCategory={type} />
      )}
    </>
  )
}
