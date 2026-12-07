'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import AdventureBrowser, { useAdventures } from '@/components/adventures/AdventureBrowser'

/**
 * "Coming up" on the home page, shown only when there are dated trips to book.
 * With none scheduled it stays out of the way: the "Ways to get out" section
 * below already offers private trips and activities.
 */
export default function UpcomingSection() {
  const { adventures, loading, error } = useAdventures('adventure')
  if (loading || (!error && adventures.length === 0)) return null
  return (
    <section id="upcoming" className="section border-y border-stone-200 bg-white">
      <div className="shell">
        <SectionHeading
          eyebrow="Coming up"
          title={<>Lace up. <span className="headline-muted">We’re moving.</span></>}
          action={
            <Link href="/adventures" className="btn btn-outline">
              All adventures <ArrowRight className="arrow" />
            </Link>
          }
        />
        <AdventureBrowser featured limit={3} />
      </div>
    </section>
  )
}
