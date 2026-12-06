import type { Metadata } from 'next'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import CalendarView from '@/components/calendar/CalendarView'
import { getSite, pageHeader, PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Adventure Calendar',
  description: 'See every upcoming adventure by date, check open spots and book on WhatsApp.',
}

export const dynamic = 'force-dynamic'

export default async function CalendarPage() {
  const header = pageHeader(await getSite(), 'calendar', {
    eyebrow: 'Calendar',
    title: 'Plan it by',
    highlight: 'date',
    subtitle: 'See every upcoming adventure, check open spots and reserve yours.',
    imageUrl: PHOTOS.forest,
  })
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow={header.eyebrow}
          title={header.title}
          highlight={header.highlight}
          subtitle={header.subtitle}
          image={header.imageUrl}
          focus="center 50%"
        />
        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <CalendarView />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
