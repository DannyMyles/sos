import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Users } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import Footer from '@/components/ui/Footer'
import { getSite, pageHeader, PHOTOS, waLink } from '@/lib/site'
import { api, servicePriceLabel, type Service, content } from '@/lib/api'
import { ACTIVITIES } from '@/lib/activities'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import EnquireButton from '@/components/services/EnquireButton'

export const metadata: Metadata = {
  title: 'Outdoor Activities',
  description:
    'Guided nature walks, rock climbing, wildlife photography and survival skills with Source of Adventure in Kenya.',
}
export const dynamic = 'force-dynamic'

interface Item {
  title: string
  category: string | null
  description: string
  duration: string | null
  groupSize: string | null
  image: string
  price?: string
  service?: Service
}

/**
 * Activities from Admin → Activities & classes (category "Outdoor Activity").
 * Until any are published, the page shows the built-in list with a WhatsApp link.
 */
export default async function Activities() {
  const [site, services] = await Promise.all([getSite(), content(() => api.services({ category: 'Outdoor Activity' }))])
  const header = pageHeader(site, 'activities', {
    eyebrow: 'Outdoor activities',
    title: 'Something for',
    highlight: 'every pace',
    subtitle: 'From easy nature walks to adrenaline-pumping climbs, find your kind of outdoors.',
    imageUrl: PHOTOS.cycling,
  })

  const items: Item[] =
    services.length > 0
      ? services.map((s) => ({ ...s, price: servicePriceLabel(s), service: s }))
      : ACTIVITIES.map((a) => ({ ...a }))

  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader eyebrow={header.eyebrow} title={header.title} highlight={header.highlight} subtitle={header.subtitle} image={header.imageUrl} focus="center 55%" />

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="Ways to get out"
              title={<>Pick your <span className="text-accent-500">kind of wild</span></>}
              intro="Book an activity or ask about it and we’ll share the details, the next date and what to bring."
            />

            <div className="space-y-6 md:space-y-8">
              {items.map((a, i) => {
                const flip = i % 2 === 1
                return (
                  <article key={a.title} className="reveal card group grid overflow-hidden md:grid-cols-2">
                    <div className={`reveal-clip relative aspect-[16/10] overflow-hidden bg-stone-200 md:aspect-auto md:min-h-[22rem] ${flip ? 'md:order-last' : ''}`}>
                      {a.image && (
                        <Image src={a.image} alt={a.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="zoom-img object-cover" />
                      )}
                      {a.category && <span className="chip absolute left-5 top-5 bg-white/90 text-stone-900">{a.category}</span>}
                    </div>
                    <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                      <span className="display text-5xl text-stone-200 md:text-6xl" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                      <h2 className="headline headline-md mt-4 text-stone-900">{a.title}</h2>
                      <p className="lede mt-4">{a.description}</p>
                      {(a.duration || a.groupSize || a.price) && (
                        <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-stone-100 pt-6 text-sm">
                          {a.duration && (
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-accent-500" />
                              <dt className="sr-only">Duration</dt>
                              <dd className="font-semibold text-stone-700">{a.duration}</dd>
                            </div>
                          )}
                          {a.groupSize && (
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-accent-500" />
                              <dt className="sr-only">Group size</dt>
                              <dd className="font-semibold text-stone-700">{a.groupSize}</dd>
                            </div>
                          )}
                          {a.price && (
                            <div>
                              <dt className="sr-only">Price</dt>
                              <dd className="font-semibold text-stone-900">{a.price}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                      {a.service ? (
                        <div className="mt-8 self-start">
                          <EnquireButton service={a.service}>Book or enquire</EnquireButton>
                        </div>
                      ) : (
                        <a
                          href={waLink(site, `Hi ${site.name}! I'd like to know more about ${a.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-dark mt-8 self-start"
                        >
                          <WhatsAppIcon /> Ask about this
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="reveal mt-16 flex flex-col items-center gap-5 text-center">
              <p className="lede max-w-xl">Prefer a fixed date with a group? Our scheduled adventures are open for booking now.</p>
              <Link href="/adventures" className="btn btn-primary">
                See upcoming adventures <ArrowRight className="arrow" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
