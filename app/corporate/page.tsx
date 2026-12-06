import type { Metadata } from 'next'
import { ClipboardList, Handshake, PartyPopper } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import PromoBanners from '@/components/home/PromoBanners'
import FaqList from '@/components/faq/FaqList'
import SectionHeading from '@/components/ui/SectionHeading'
import { CorporateGrid, CorporateQuoteForm } from '@/components/services/CorporateOffers'
import { api, safe } from '@/lib/api'
import { getSite, pageHeader } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corporate & Group Adventures',
  description: 'Team hikes, outdoor team-building, adventure days and retreats for companies, schools and groups in Kenya. Request a tailored quote.',
}
export const dynamic = 'force-dynamic'

const STEPS = [
  { icon: ClipboardList, title: 'Tell us about your group', text: 'Pick a package or describe your idea — group size, dates, location and goals.' },
  { icon: Handshake, title: 'Get a tailored plan', text: 'We reply on WhatsApp and email with an itinerary and a clear quote.' },
  { icon: PartyPopper, title: 'Confirm & go', text: 'Once you approve, we lock in the date and handle guides, gear and safety.' },
]

/** Corporate offerings are services with audience "corporate" or "both" — new ones appear without code changes. */
export default async function CorporatePage() {
  const [site, services, banners, faqs] = await Promise.all([
    getSite(),
    safe(api.services({ audience: 'corporate' }), []),
    safe(api.banners('corporate'), []),
    safe(api.faqs('Corporate'), []),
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
            <CorporateGrid services={services.filter((s) => s.audience === 'corporate')} />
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
