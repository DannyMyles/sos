import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import AdventureBrowser from '@/components/adventures/AdventureBrowser'
import { getSite, pageHeader } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Fun runs, community hikes, workshops and meet-ups. Save your spot and confirm on WhatsApp.',
}
export const dynamic = 'force-dynamic'

/** Events (kind "event" in Admin → Adventures & events), separate from multi-day trips. */
export default async function EventsPage() {
  const header = pageHeader(await getSite(), 'events', {
    eyebrow: 'Events',
    title: 'Join the',
    highlight: 'crew',
    subtitle: 'Fun runs, community hikes, workshops and meet-ups — pick a date and save your spot.',
    imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=2000',
  })
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader eyebrow={header.eyebrow} title={header.title} highlight={header.highlight} subtitle={header.subtitle} image={header.imageUrl} focus="center 45%" />
        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Upcoming</p>
                <h2 className="headline headline-md mt-2 text-stone-900">Runs, hikes <span className="headline-muted">and meet-ups.</span></h2>
              </div>
              <Link href="/calendar" className="btn btn-outline self-start sm:self-auto">
                <CalendarDays /> Calendar view
              </Link>
            </div>
            <AdventureBrowser kind="event" filters />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
