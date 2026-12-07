import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import { Suspense } from 'react'
import AdventureBrowser from '@/components/adventures/AdventureBrowser'
import AdventureBrowserFromUrl from '@/components/adventures/AdventureBrowserFromUrl'
import { getSite, pageHeader, PHOTOS, waLink } from '@/lib/site'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import SectionHeading from '@/components/ui/SectionHeading'
import HashScroll from '@/components/ui/HashScroll'
import { DESTINATIONS } from '@/lib/destinations'

export const metadata: Metadata = {
  title: 'Adventures & Tours',
  description: 'Upcoming hikes, rafting, cycling, climbing and safari trips, plus fun runs and meet-ups, at Mt. Kenya, Sagana, Hell’s Gate, Diani, Lake Magadi and Karura Forest. Book your spot on WhatsApp.',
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
      <HashScroll />
      <main id="main">
        <PageHeader
          eyebrow={header.eyebrow}
          title={header.title}
          highlight={header.highlight}
          subtitle={header.subtitle}
          image={header.imageUrl}
          focus="center 40%"
        />

        <section id="upcoming" className="section scroll-mt-16 bg-[var(--paper)]">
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

        {/* Where we go (merged from the former Destinations page) */}
        <section id="places" className="section scroll-mt-16 border-t border-stone-200 bg-white">
          <div className="shell">
            <SectionHeading
              eyebrow="Where we go"
              title={<>Know the place <span className="text-accent-500">before you go</span></>}
              intro="Every trip comes with a guide who knows the ground. Pick a place to see its dates, or message us to go on your own date."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {DESTINATIONS.map((d, i) => (
                <article id={d.slug} key={d.slug} className={`reveal reveal-delay-${(i % 3) + 1} card flex scroll-mt-28 flex-col overflow-hidden`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                    <Image src={d.image} alt={`${d.activity} at ${d.name}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="zoom-img object-cover" style={{ objectPosition: d.focus }} />
                    <span className="chip absolute bottom-4 left-4 bg-white text-stone-900">{d.activity}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 font-display text-sm font-medium tracking-[0.02em] text-accent-600">
                      <MapPin className="h-3.5 w-3.5" /> {d.region}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold uppercase text-stone-900">{d.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{d.text}</p>
                    <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200 text-sm">
                      {[d.facts[0], d.facts[d.facts.length - 1]].map(([k, v]) => (
                        <div key={k} className="flex items-baseline justify-between gap-4 py-2">
                          <dt className="font-display font-medium uppercase tracking-[0.1em] text-stone-500">{k}</dt>
                          <dd className="text-right font-semibold text-stone-900">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <Link href={`/adventures?type=${encodeURIComponent(d.category)}#upcoming`} className="link-arrow">
                        See dates <ArrowRight />
                      </Link>
                      <a
                        href={waLink(site, `Hi ${site.name}! I’d like to plan a trip to ${d.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-stone-600 hover:text-stone-900"
                      >
                        <WhatsAppIcon className="h-4 w-4" /> Enquire
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
