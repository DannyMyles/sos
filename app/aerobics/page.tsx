import type { Metadata } from 'next'
import Image from 'next/image'
import { BarChart3, CalendarClock, Timer } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import Footer from '@/components/ui/Footer'
import { getSite, pageHeader, PHOTOS, waLink } from '@/lib/site'
import { api, type Service, content } from '@/lib/api'
import { CLASSES, splitSchedule } from '@/lib/classes'
import EnquireButton from '@/components/services/EnquireButton'
import TrainingPlans from '@/components/fitness/TrainingPlans'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export const metadata: Metadata = {
  title: 'Adventure Fitness & Outdoor Aerobics',
  description:
    'Outdoor HIIT, trail running, park yoga, bootcamp, sunrise stretch and adventure circuits. See the class schedule and join on WhatsApp.',
}
export const dynamic = 'force-dynamic'

interface FitnessClass {
  title: string
  description: string
  schedule: string
  level: string
  duration: string
  image: string
  service?: Service
}

/**
 * Classes come from Admin → Activities & classes (category "Outdoor Fitness");
 * until any are published, the built-in timetable is shown.
 */
export default async function Aerobics() {
  const [site, services] = await Promise.all([getSite(), content(() => api.services({ category: 'Outdoor Fitness' }))])
  const header = pageHeader(site, 'aerobics', {
    eyebrow: 'Adventure fitness',
    title: 'Train for the',
    highlight: 'trail',
    subtitle: 'Coach-led outdoor sessions that build the strength and stamina for your next adventure.',
    imageUrl: PHOTOS.hiit,
  })
  const classes: FitnessClass[] =
    services.length > 0
      ? services.map((s) => ({
          title: s.title,
          description: s.description,
          schedule: s.schedule ?? '',
          level: s.level ?? 'All levels',
          duration: s.duration ?? '',
          image: s.image,
          service: s,
        }))
      : [...CLASSES]
  // Optional "Why outside" list: shown only when filled in under Admin → Settings → Highlights.
  const why = site.settings.highlights ?? []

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
          <a href="#plans" className="btn btn-primary">See plans &amp; rates</a>
          <a
            href={waLink(site, `Hi ${site.name}! I’d like to join an outdoor fitness class.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <WhatsAppIcon /> Ask a coach
          </a>
        </PageHeader>

        {/* Classes */}
        <section id="classes" className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="Classes"
              title={<>Find your <span className="text-accent-500">outdoor class</span></>}
              intro="Coach-led sessions in the fresh air, from a gentle sunrise stretch to a full bootcamp. Each class shows its days, time and level."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {classes.map((c, i) => {
                const { days, time } = splitSchedule(c.schedule)
                return (
                  <article key={c.title} className={`reveal reveal-delay-${(i % 3) + 1} card card-hover group flex flex-col overflow-hidden`}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                      <Image src={c.image} alt={c.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="zoom-img object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" aria-hidden />
                      {c.duration && (
                        <span className="chip absolute left-4 top-4 bg-accent-500 text-white">
                          <Timer className="h-3 w-3" /> {c.duration}
                        </span>
                      )}
                      <p className="absolute bottom-4 left-4 text-2xl font-display font-medium uppercase tracking-tight text-white">{time}</p>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-display font-semibold uppercase text-stone-900">{c.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-500">{c.description}</p>
                      <dl className="mt-5 space-y-2 border-t border-stone-100 pt-5 text-sm">
                        <div className="flex items-center gap-2">
                          <CalendarClock className="h-4 w-4 text-accent-500" />
                          <dt className="sr-only">Schedule</dt>
                          <dd className="font-semibold text-stone-700">{[days, time].filter(Boolean).join(' · ') || 'Ask for times'}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4 text-accent-500" />
                          <dt className="sr-only">Level</dt>
                          <dd className="font-semibold text-stone-700">{c.level}</dd>
                        </div>
                      </dl>
                      {c.service ? (
                        <div className="mt-6">
                          <EnquireButton service={c.service} className="btn btn-primary w-full">Book this class</EnquireButton>
                        </div>
                      ) : (
                        <a
                          href={waLink(site, `Hi ${site.name}! I'd like to join the ${c.title} class (${c.schedule}).`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary mt-6 w-full"
                        >
                          <WhatsAppIcon /> Join on WhatsApp
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <TrainingPlans />

        {why.length > 0 && (
        <section className="section bg-white">
          <div className="shell">
            <SectionHeading align="center" eyebrow="Why outside" title={<>Benefits of <span className="text-accent-500">outdoor fitness</span></>} />
            <div className="grid gap-px overflow-hidden rounded-xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-3">
              {why.map((b, i) => (
                <div key={b.title} className={`reveal reveal-delay-${(i % 3) + 1} bg-white p-8`}>
                  <span className="text-xs font-extrabold tracking-[0.2em] text-accent-500">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-display font-semibold uppercase text-stone-900">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-500">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}
      </main>
      <Footer />
    </>
  )
}
