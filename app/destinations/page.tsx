import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import Footer from '@/components/ui/Footer'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { whatsappLink } from '@/lib/contact'
import { DESTINATIONS } from '@/lib/destinations'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Destinations & Trips',
  description:
    'Where we take you: Mt. Kenya, Sagana, Hell’s Gate, Diani, Lake Magadi and Karura Forest. See trip dates or plan a private trip on WhatsApp.',
}

export default function Destinations() {
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Destinations & trips"
          title="Where we"
          highlight="take you"
          subtitle="Six places across Kenya, from a forest in the city to the country’s highest mountain. Pick a place and join a trip, or plan one for your group."
          image={PHOTOS.camping}
          focus="center 60%"
        >
          <a href="#places" className="btn btn-primary">Explore places</a>
          <a
            href={whatsappLink('Hi Source of Adventure! I’d like to plan a trip.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <WhatsAppIcon /> Plan a trip
          </a>
        </PageHeader>

        {/* Quick index */}
        <nav aria-label="Destinations" className="border-b border-stone-200 bg-white">
          <ul className="shell flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {DESTINATIONS.map((d, i) => (
              <li key={d.slug} className="shrink-0">
                <a href={`#${d.slug}`} className="flex items-center gap-2 px-4 py-2.5 font-display text-sm font-medium uppercase tracking-[0.08em] text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950">
                  <span className="text-accent-500">0{i + 1}</span> {d.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="places" className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="Kenya"
              title={<>Pick a place, <span className="text-accent-500">we’ll guide the rest</span></>}
              intro="Every trip comes with a guide who knows the ground. Check the dates for a group trip, or message us to go on your own date."
            />
            <div className="space-y-20 md:space-y-28">
              {DESTINATIONS.map((d, i) => {
                const flip = i % 2 === 1
                return (
                  <article id={d.slug} key={d.slug} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <div className={`reveal-clip relative aspect-[4/3] overflow-hidden bg-stone-200 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                      <Image
                        src={d.image}
                        alt={`${d.activity} at ${d.name}`}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="zoom-img object-cover"
                        style={{ objectPosition: d.focus }}
                      />
                      <span className="absolute left-0 top-0 bg-stone-950 px-4 py-3 font-display text-2xl font-bold text-accent-500">0{i + 1}</span>
                      <span className="chip absolute bottom-4 left-4 bg-white text-stone-900">{d.activity}</span>
                    </div>
                    <div className={`reveal lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                      <p className="flex items-center gap-2 font-display text-[15px] font-medium tracking-[0.02em] text-accent-600">
                        <MapPin className="h-4 w-4" /> {d.region}
                      </p>
                      <h3 className="display display-md mt-3 text-stone-900">{d.name}</h3>
                      <p className="mt-5 text-lg leading-relaxed text-stone-600">{d.text}</p>
                      <dl className="mt-7 divide-y divide-stone-200 border-y border-stone-200">
                        {d.facts.map(([k, v]) => (
                          <div key={k} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                            <dt className="font-display font-medium uppercase tracking-[0.1em] text-stone-500">{k}</dt>
                            <dd className="text-right font-semibold text-stone-900">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href={`/adventures?type=${encodeURIComponent(d.category)}`} className="btn btn-dark">
                          See dates <ArrowRight className="arrow" />
                        </Link>
                        <a
                          href={whatsappLink(`Hi Source of Adventure! I’d like to plan a trip to ${d.name}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline"
                        >
                          <WhatsAppIcon /> Enquire
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
