import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CalendarCheck, MapPin, Mountain } from 'lucide-react'
import Footer from '@/components/ui/Footer'
import Navigation from '@/components/ui/Navigation'
import SectionHeading from '@/components/ui/SectionHeading'
import CountUp from '@/components/ui/CountUp'
import HomeHero from '@/components/home/HomeHero'
import UpcomingSection from '@/components/home/UpcomingSection'
import PromoBanners from '@/components/home/PromoBanners'
import Testimonials from '@/components/home/Testimonials'
import { api, content } from '@/lib/api'
import { ADVENTURE_TYPES, getSite, PHOTOS, SERVICES } from '@/lib/site'
import { COACHES } from '@/lib/team'
import { ACTIVITIES } from '@/lib/activities'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

// Bento layout: the first tile is large, the rest fill around it.
const serviceTiles: Record<string, { src: string; focus: string; className: string; sizes: string; compact?: boolean }> = {
  adventures: { src: PHOTOS.mountain, focus: 'center 40%', className: 'sm:col-span-2 lg:row-span-2 min-h-[26rem] lg:min-h-0', sizes: '(min-width: 1024px) 50vw, 100vw' },
  private: { src: '/all.jpeg', focus: 'center 35%', className: 'sm:col-span-2 min-h-[20rem] lg:min-h-0', sizes: '(min-width: 1024px) 50vw, 100vw' },
  activities: { src: PHOTOS.forest, focus: 'center', compact: true, className: 'min-h-[20rem] lg:min-h-0', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
  aerobics: { src: '/edu.jpeg', focus: 'center 30%', compact: true, className: 'min-h-[20rem] lg:min-h-0', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
}

const stats = [
  { value: ADVENTURE_TYPES.length, label: 'Adventure types' },
  { value: ACTIVITIES.length, label: 'Outdoor activities' },
  { value: COACHES.length, label: 'Expert coaches' },
]

const STEP_ICONS = [Mountain, CalendarCheck, WhatsAppIcon]
const DEFAULT_STEPS = [
  { title: 'Pick an adventure', text: 'Browse upcoming trips, or check the calendar by date.' },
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

        {/* What we do */}
        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="Ways to get out"
              title={<>One crew. <span className="headline-muted">Every kind of adventure.</span></>}
              intro="Join a group trip, plan a private one for your people, try a new activity, or train for the trail with our coaches."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:auto-rows-[18rem] lg:grid-cols-4">
              {SERVICES.map((s, i) => {
                const tile = serviceTiles[s.key]
                return (
                  <Link
                    key={s.key}
                    href={s.href}
                    className={`reveal reveal-delay-${i + 1} group relative isolate flex flex-col justify-end overflow-hidden rounded-xl bg-stone-900 p-6 text-white md:p-8 ${tile.className}`}
                  >
                    <Image
                      src={tile.src}
                      alt=""
                      fill
                      sizes={tile.sizes}
                      className="zoom-img -z-20 object-cover"
                      style={{ objectPosition: tile.focus }}
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950/95 via-stone-950/35 to-transparent" aria-hidden />
                    <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent-500">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                    <p className="text-[13px] font-display font-medium uppercase tracking-[0.2em] text-accent-400">0{i + 1}</p>
                    <h3 className={`headline mt-2 ${tile.compact ? 'headline-sm' : 'headline-md'}`}>{s.name}</h3>
                    <p className={`mt-3 max-w-md text-sm leading-relaxed text-white/75 ${tile.compact ? 'lg:hidden' : ''}`}>{s.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-display font-medium uppercase tracking-[0.16em]">
                      {s.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* Crew */}
        <section className="grain section overflow-hidden bg-stone-950 text-white">
          <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="reveal eyebrow eyebrow-light">Who we are</p>
              <h2 className="reveal headline headline-lg mt-5">
                The crew behind <span className="text-accent-500">every adventure.</span>
              </h2>
              <p className="reveal mt-7 text-lg leading-relaxed text-white/65">
                Source of Adventure brings guided outdoor adventures and expert coaching together. Our crew leads every
                trip and keeps it guided, safe and fun, so all you have to do is show up ready to explore.
              </p>

              <dl className="reveal mt-10 grid grid-cols-3 gap-4 border-y border-white/10 py-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-5xl font-black tracking-tight md:text-6xl">
                      <CountUp to={s.value} />
                    </dd>
                    <p className="mt-2 text-sm font-display font-medium leading-snug tracking-[0.02em] text-white/70" aria-hidden>
                      {s.label}
                    </p>
                  </div>
                ))}
              </dl>

              <Link href="/about" className="reveal btn btn-primary mt-10">
                Meet the crew <ArrowRight className="arrow" />
              </Link>
            </div>

            <ul className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-7">
              {COACHES.map((c, i) => (
                <li key={c.name} className={i === 1 ? 'translate-y-10' : ''}>
                  <Link href="/about#team" className="group block">
                    <div className={`reveal-clip relative aspect-[3/5] overflow-hidden rounded-lg bg-stone-800`} style={{ transitionDelay: `${i * 140}ms` }}>
                      <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 18rem, 33vw" className="zoom-img object-cover object-top" />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" aria-hidden />
                      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                        <p className="text-sm font-extrabold tracking-tight sm:text-lg">{c.name}</p>
                        <p className="hidden text-xs text-white/60 sm:block">{c.short}</p>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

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
