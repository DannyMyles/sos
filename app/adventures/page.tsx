import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import { Suspense } from 'react'
import AdventureBrowser from '@/components/adventures/AdventureBrowser'
import AdventureBrowserFromUrl from '@/components/adventures/AdventureBrowserFromUrl'
import { getSite, pageHeader, PHOTOS, waLink } from '@/lib/site'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export const metadata: Metadata = {
  title: 'Adventures & Tours',
  description: 'Upcoming hikes, rafting, cycling, climbing and safari trips. Book your spot on WhatsApp.',
}

export const dynamic = 'force-dynamic'

export default async function Adventures() {
  const site = await getSite()
  const header = pageHeader(site, 'adventures', {
    eyebrow: 'Adventures & tours',
    title: 'Find your next',
    highlight: 'adventure',
    subtitle: 'Pick a trip, tell us how many are coming, and confirm on WhatsApp. No account and no online payment.',
    imageUrl: PHOTOS.mountain,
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
          focus="center 40%"
        >
          <Link href="/calendar" className="btn btn-outline-light">
            <CalendarDays /> View by date
          </Link>
        </PageHeader>

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <div className="mb-10 flex flex-col gap-2">
              <p className="eyebrow">Upcoming</p>
              <h2 className="headline headline-md text-stone-900">Pick a date. <span className="headline-muted">Bring your crew.</span></h2>
            </div>
            <Suspense fallback={<AdventureBrowser filters featured fallbackPrivateTrip={false} />}>
              <AdventureBrowserFromUrl />
            </Suspense>

            <aside className="reveal mt-20 grid gap-8 overflow-hidden rounded-xl bg-stone-950 p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12">
              <div>
                <p className="eyebrow eyebrow-light">Private &amp; corporate</p>
                <h2 className="headline headline-md mt-4">Bringing your own crew?</h2>
                <p className="mt-4 max-w-xl text-white/65">
                  Tell us the date, the group size and the kind of day you want. We’ll put the trip together for your
                  team, club or friends.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                <a
                  href={waLink(site, `Hi ${site.name}! I’d like to plan a private trip for my group.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon /> Plan on WhatsApp
                </a>
                <Link href="/corporate" className="btn btn-outline-light">Corporate &amp; groups</Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
