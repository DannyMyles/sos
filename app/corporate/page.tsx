import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, ClipboardList, Handshake, MapPin, PartyPopper } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import PromoBanners from '@/components/home/PromoBanners'
import FaqList from '@/components/faq/FaqList'
import SectionHeading from '@/components/ui/SectionHeading'
import { CorporateGrid, CorporateQuoteForm } from '@/components/services/CorporateOffers'
import { api, content } from '@/lib/api'
import { ADVENTURE_TYPES, getSite, pageHeader, PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corporate & Group Adventures',
  description: 'Team hikes, outdoor team-building, adventure days and retreats for companies, schools and groups in Kenya. Request a tailored quote.',
}
export const dynamic = 'force-dynamic'

/** Shown until corporate packages are published: the adventures we already run, offered as private group trips. */
function GroupTrips() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {ADVENTURE_TYPES.map((t) => (
        <a key={t.category} href="#quote" className="reveal card group overflow-hidden">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
            <Image src={PHOTOS[t.image]} alt={t.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="zoom-img object-cover" />
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl font-semibold uppercase text-stone-900">{t.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500"><MapPin className="h-3.5 w-3.5" /> {t.place}</p>
            <p className="mt-3 text-stone-600">A private {t.name.toLowerCase()} day for your group, on your date.</p>
            <span className="link-arrow mt-5">Request a quote <ArrowRight /></span>
          </div>
        </a>
      ))}
    </div>
  )
}

const STEPS = [
  { icon: ClipboardList, title: 'Tell us about your group', text: 'Pick a package or describe your idea — group size, dates, location and goals.' },
  { icon: Handshake, title: 'Get a tailored plan', text: 'We reply on WhatsApp and email with an itinerary and a clear quote.' },
  { icon: PartyPopper, title: 'Confirm & go', text: 'Once you approve, we lock in the date and handle guides, gear and safety.' },
]

/** Corporate offerings are services with audience "corporate" or "both" — new ones appear without code changes. */
export default async function CorporatePage() {
  const [site, services, banners, faqs] = await Promise.all([
    getSite(),
    content(() => api.services({ audience: 'corporate' })),
    content(() => api.banners('corporate')),
    content(() => api.faqs('Corporate')),
  ])
  const header = pageHeader(site, 'corporate', {
    eyebrow: 'Corporate & groups',
    title: 'Adventures for',
    highlight: 'your team',
    subtitle: site.settings.corporate?.subtitle || 'Guided hikes, team-building challenges and adventure days for companies, schools and groups.',
    imageUrl: site.settings.corporate?.imageUrl || 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=2000',
  })

  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader eyebrow={header.eyebrow} title={header.title} highlight={header.highlight} subtitle={header.subtitle} image={header.imageUrl} focus="center 45%">
          <a href="#quote" className="btn btn-primary">Request a quote</a>
        </PageHeader>
        <PromoBanners banners={banners} />

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="Packages"
              title={site.settings.corporate?.headline || <>What we run <span className="text-accent-500">for teams</span></>}
              intro="Pick a package to request it, or tell us what you have in mind below."
            />
            {services.length > 0 ? <CorporateGrid services={services.filter((s) => s.audience === 'corporate')} /> : <GroupTrips />}
          </div>
        </section>

        <section className="grain section bg-stone-950 text-white">
          <div className="shell">
            <SectionHeading dark eyebrow="How it works" title={<>Group bookings, <span className="text-accent-500">step by step</span></>} />
            <ol className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className={`reveal reveal-delay-${i + 1} bg-stone-950 p-8 md:p-10`}>
                  <span className="flex h-12 w-12 items-center justify-center bg-accent-500 text-white"><Icon className="h-5 w-5" /></span>
                  <p className="mt-8 font-display text-sm font-medium uppercase tracking-[0.14em] text-accent-400">Step {i + 1}</p>
                  <h3 className="mt-2 text-lg font-display font-semibold uppercase">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quote" className="section scroll-mt-24 bg-[var(--paper)]">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="reveal eyebrow">Tailored quote</p>
              <h2 className="reveal headline headline-md mt-4 text-stone-900">Planning something bigger?</h2>
              <p className="reveal lede mt-5">Several groups, a multi-day trip or a mix of activities? Share the basics and we’ll come back with a plan and a clear quote.</p>
            </div>
            <div className="reveal card p-6 sm:p-10 lg:col-span-7">
              <CorporateQuoteForm services={services} />
            </div>
          </div>
        </section>

        {faqs.length > 0 && (
          <section className="section bg-white">
            <div className="shell max-w-4xl">
              <SectionHeading align="center" eyebrow="FAQ" title={<>Corporate <span className="text-accent-500">questions</span></>} />
              <FaqList faqs={faqs} />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
