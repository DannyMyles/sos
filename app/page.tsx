import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, MapPin, Mountain } from 'lucide-react'
import Footer from '@/components/ui/Footer'
import Navigation from '@/components/ui/Navigation'
import SectionHeading from '@/components/ui/SectionHeading'
import HomeHero from '@/components/home/HomeHero'
import UpcomingSection from '@/components/home/UpcomingSection'
import PromoBanners from '@/components/home/PromoBanners'
import Testimonials from '@/components/home/Testimonials'
import { api, content } from '@/lib/api'
import { ADVENTURE_TYPES, getSite, PHOTOS, TEAM_BUILDING } from '@/lib/site'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

const STEP_ICONS = [Mountain, CalendarCheck, WhatsAppIcon]
const DEFAULT_STEPS = [
  { title: 'Pick an adventure', text: 'Browse upcoming trips and events and choose a date.' },
  { title: 'Add your details', text: 'Name, phone and group size. No account to create.' },
  { title: 'Confirm on WhatsApp', text: 'Tap Send and we confirm your spot and payment.' },
]

const moments = [
  { src: PHOTOS.climbing, alt: 'Rock climbing' },
  { src: PHOTOS.rafting, alt: 'White-water rafting' },
  { src: '/mark.jpeg', alt: 'Mark Sila' },
  { src: PHOTOS.mountain, alt: 'Mountain trek' },
  { src: '/teddy.jpeg', alt: 'Teddy Mist' },
  { src: PHOTOS.cycling, alt: 'Coastal cycling' },
  { src: '/all.jpeg', alt: 'The crew before a trip' },
  { src: PHOTOS.camping, alt: 'Camping under the sky' },
]

export const dynamic = 'force-dynamic'

export default async function Home() {
  // Promo banners, testimonials and the booking steps are managed in the admin; each section hides when empty.
  const [site, banners, testimonials] = await Promise.all([getSite(), content(() => api.banners('home')), content(() => api.testimonials())])
  const steps = (site.settings.steps?.length ? site.settings.steps : DEFAULT_STEPS).map((s, i) => ({ ...s, icon: STEP_ICONS[i % STEP_ICONS.length] }))

  return (
    <>
      <Navigation />
      <main id="main">
        <HomeHero />
        <PromoBanners banners={banners} />

        {/* Choose your adventure */}
        <section className="section !pb-0 bg-stone-950 text-white">
          <div className="shell">
            <SectionHeading
              dark
              eyebrow="Choose your adventure"
              title={<>Mountains, rivers, rock <span className="text-white/40">and wild open plains.</span></>}
              intro="Pick the kind of day you’re after and see the trips we have coming up."
              action={
                <Link href="/adventures" className="btn btn-outline-light">
                  All adventures <ArrowRight className="arrow" />
                </Link>
              }
            />
          </div>
          {/* Full-bleed strip: 2 → 3 → 6 tall tiles, edge to edge */}
          <div className="grid grid-cols-2 gap-px bg-stone-800 lg:grid-cols-3 2xl:grid-cols-6">
              {ADVENTURE_TYPES.map((t, i) => (
                <Link
                  key={t.category}
                  href={`/adventures?type=${encodeURIComponent(t.category)}`}
                  className={`reveal reveal-delay-${(i % 3) + 1} group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden bg-stone-900 p-5 sm:p-7 lg:aspect-[4/5]`}
                >
                  <Image
                    src={PHOTOS[t.image]}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 17vw, (min-width: 1024px) 33vw, 50vw"
                    className="zoom-img -z-20 object-cover"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent transition-colors duration-500 group-hover:from-accent-700/90" aria-hidden />
                  <span className="absolute left-5 top-5 font-display text-sm font-medium text-white/60 sm:left-7 sm:top-7">0{i + 1}</span>
                  <p className="flex items-center gap-1.5 font-display text-sm font-medium tracking-[0.02em] text-white/75 sm:text-sm">
                    <MapPin className="h-3 w-3 text-accent-400" /> {t.place}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <h3 className="headline text-2xl sm:text-3xl md:text-4xl">{t.name}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
          </div>
        </section>

        {/* Upcoming (only when there are dated trips) */}
        <UpcomingSection />

        {/* How it works */}
        <section className="bg-[var(--paper)] py-16 md:py-24">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="reveal eyebrow">How booking works</p>
              <h2 className="reveal headline headline-md mt-4 text-stone-900">
                Booked in three taps. <span className="headline-muted">Paid once confirmed.</span>
              </h2>
            </div>
            <ol className={`relative grid gap-8 lg:col-span-8 ${steps.length === 2 ? 'sm:grid-cols-2' : steps.length >= 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : 'sm:grid-cols-3'}`}>
              <span className="absolute left-6 right-6 top-6 hidden h-px bg-stone-300 sm:block" aria-hidden />
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className={`reveal reveal-delay-${(i % 3) + 1} relative`}>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-stone-950 text-white ring-8 ring-[var(--paper)]">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-xs font-bold">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-display font-semibold uppercase text-stone-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-500">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Team building */}
        <section className="grain section overflow-hidden bg-stone-950 text-white">
          <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="reveal-clip relative aspect-[4/3] overflow-hidden bg-stone-800 lg:col-span-6 lg:aspect-[5/4]">
              <Image src="/all.jpeg" alt={`The ${site.name} crew`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: 'center 30%' }} />
            </div>
            <div className="lg:col-span-6">
              <p className="reveal eyebrow eyebrow-light">For companies, schools &amp; groups</p>
              <h2 className="reveal headline headline-lg mt-5">
                Team building, <span className="text-accent-500">outdoors.</span>
              </h2>
              <p className="reveal mt-6 text-lg leading-relaxed text-white/70">{TEAM_BUILDING.text}</p>
              <ul className="reveal mt-7 grid gap-3 sm:grid-cols-2">
                {TEAM_BUILDING.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-white/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {f}
                  </li>
                ))}
              </ul>
              <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/team-building" className="btn btn-primary">
                  Plan a team day <ArrowRight className="arrow" />
                </Link>
                <Link href="/corporate#quote" className="btn btn-outline-light">Request a quote</Link>
              </div>
            </div>
          </div>
        </section>

        <Testimonials items={testimonials} />

        {/* Moments */}
        <section className="overflow-hidden border-t border-stone-200 bg-white py-20 md:py-28">
          <div className="shell">
            <SectionHeading
              eyebrow="Gallery"
              title={<>Moments from <span className="headline-muted">the trail.</span></>}
              action={
                <Link href="/gallery" className="btn btn-outline">
                  Open the gallery <ArrowRight className="arrow" />
                </Link>
              }
            />
          </div>
          <div className="marquee">
            <div className="marquee-track" style={{ ['--marquee-speed' as string]: '60s' }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
                  {moments.map((m, i) => (
                    <Link
                      key={m.src}
                      href="/gallery"
                      tabIndex={copy === 1 ? -1 : undefined}
                      className={`group relative block shrink-0 overflow-hidden rounded-lg bg-stone-200 ${
                        i % 2 ? 'h-72 w-56 md:h-96 md:w-72' : 'mt-10 h-60 w-48 md:h-80 md:w-60'
                      }`}
                    >
                      <Image src={m.src} alt={copy === 1 ? '' : m.alt} fill sizes="18rem" className="zoom-img object-cover" />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
