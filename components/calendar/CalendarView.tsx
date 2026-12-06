'use client'

import { useState } from 'react'
import { Loader2, RefreshCw } from 'lucide-react'
import { Adventure, formatDate, priceLabel } from '@/lib/api'
import Calendar from '@/components/ui/Calendar'
import BookingModal from '@/components/booking/BookingModal'
import { useAdventures } from '@/components/adventures/AdventureBrowser'
import NoEventsFallback from '@/components/adventures/NoEventsFallback'

export default function CalendarView() {
  const { adventures, loading, error, reload } = useAdventures()
  const [booking, setBooking] = useState<Adventure | null>(null)
  const [quickPick, setQuickPick] = useState('')

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-accent-500" />
      </div>
    )
  }
  if (error) {
    return (
      <div className="card mx-auto max-w-md p-10 text-center">
        <p className="mb-4 text-stone-700">{error}</p>
        <button onClick={reload} className="btn btn-outline">
          <RefreshCw /> Try again
        </button>
      </div>
    )
  }

  // Nothing scheduled: an empty calendar helps no one, so show what's on instead.
  if (adventures.length === 0) return <NoEventsFallback />

  const available = adventures.filter((a) => a.spotsRemaining > 0)
  const totalSpots = available.reduce((sum, a) => sum + a.spotsRemaining, 0)

  return (
    <>
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="card p-4 sm:p-8 lg:col-span-2">
        <Calendar adventures={adventures} onBook={setBooking} />
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="card p-6 sm:p-8">
          <p className="eyebrow">Fast lane</p>
          <h2 className="mt-3 mb-1 text-xl font-display font-semibold uppercase">Quick booking</h2>
          <p className="mb-4 text-sm text-stone-600">Pick an adventure, then add your name and phone.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const a = adventures.find((x) => String(x.id) === quickPick)
              if (a) setBooking(a)
            }}
            className="space-y-3"
          >
            <label htmlFor="quick-pick" className="sr-only">Adventure</label>
            <select id="quick-pick" required value={quickPick} onChange={(e) => setQuickPick(e.target.value)} className="field">
              <option value="">Choose an adventure</option>
              {available.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title} — {formatDate(a.date)} ({priceLabel(a.price)})
                </option>
              ))}
            </select>
            <button type="submit" disabled={!quickPick} className="btn btn-primary w-full">
              Continue
            </button>
          </form>
        </div>

        <div className="grain rounded-xl bg-stone-950 p-6 text-white sm:p-8">
          <h2 className="mb-5 text-sm font-display font-semibold tracking-[0.02em] text-accent-400">At a glance</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
              <dt className="text-white/60">Upcoming adventures</dt>
              <dd className="text-2xl font-black">{adventures.length}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
              <dt className="text-white/60">Spots still open</dt>
              <dd className="text-2xl font-black">{totalSpots}</dd>
            </div>
          </dl>
        </div>
      </aside>

      {booking && <BookingModal adventure={booking} onClose={() => setBooking(null)} onBooked={reload} />}
    </div>
    </>
  )
}
