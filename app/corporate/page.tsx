import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, MapPin } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import PromoBanners from '@/components/home/PromoBanners'
import FaqList from '@/components/faq/FaqList'
import SectionHeading from '@/components/ui/SectionHeading'
import GroupSteps from '@/components/services/GroupSteps'
import { CorporateGrid, CorporateQuoteForm } from '@/components/services/CorporateOffers'
import { api, content } from '@/lib/api'
import { ADVENTURE_TYPES, getSite, pageHeader, PHOTOS, SiteInfo, TEAM_BUILDING, waLink } from '@/lib/site'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export const metadata: Metadata = {
  title: 'Corporate & Group Adventures',
  description: 'Team hikes, outdoor team-building, adventure days and retreats for companies, schools and groups in Kenya. Request a tailored quote.',
}
export const dynamic = 'force-dynamic'

/**
 * Shown until corporate packages are published: outdoor team building first,
 * then the adventures we already run, offered as private group days.
 */
function GroupTrips({ site }: { site: SiteInfo }) {
  return (
    <div className="space-y-6 lg:space-y-8">
      <article id="team-building" className="reveal card grid scroll-mt-28 overflow-hidden lg:grid-cols-2">
        <div className="relative aspect-[4/3] bg-stone-200 lg:aspect-auto lg:min-h-[26rem]">
          <Image src="/all.jpeg" alt={`The ${site.name} crew`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: 'center 30%' }} />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="eyebrow">Team building</p>
          <h3 className="headline headline-md mt-4 text-stone-900">Outdoor team building</h3>
          <p className="lede mt-4">{TEAM_BUILDING.text}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {TEAM_BUILDING.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-stone-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" /> {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/team-building" className="btn btn-primary">See team building <ArrowRight className="arrow" /></Link>
            <a
              href={waLink(site, `Hi ${site.name}! I'd like to plan a team building day for my team.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </article>

      <p className="reveal pt-6 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-stone-500">Or take your team on an adventure</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {ADVENTURE_TYPES.map((t) => (
          <a key={t.category} href="#quote" className="reveal card group overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
              <Image src={PHOTOS[t.image]} alt={t.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="zoom-img object-cover" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold uppercase text-stone-900">{t.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500"><MapPin className="h-3.5 w-3.5" /> {t.place}</p>
              <p className="mt-3 text-stone-600">A private {t.name.toLowerCase()} trip for your group, on your date.</p>
              <span className="link-arrow mt-5">Request a quote <ArrowRight /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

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
              intro="Choose what suits your team, or tell us what you have in mind in the form below."
            />
            {services.length > 0 ? <CorporateGrid services={services.filter((s) => s.audience === 'corporate')} /> : <GroupTrips site={site} />}
          </div>
        </section>

        <GroupSteps />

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
