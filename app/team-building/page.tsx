import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Backpack,
  Bus,
  Clock,
  Compass,
  Flag,
  MapPin,
  MessagesSquare,
  Mountain,
  Puzzle,
  ShieldCheck,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import SectionHeading from '@/components/ui/SectionHeading'
import FaqList from '@/components/faq/FaqList'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { api, content, type Faq } from '@/lib/api'
import { COACHES } from '@/lib/team'
import { getSite, pageHeader, PHOTOS, TEAM_BUILDING, waLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Outdoor Team Building',
  description:
    'Outdoor team building in Kenya for 10–300 people: obstacle courses, relay races, treasure hunts, navigation challenges and problem-solving games, with a facilitated debrief. Half or full day. Request a quote.',
}
export const dynamic = 'force-dynamic'

const FEATURE_ICONS = [Flag, Compass, Puzzle, MessagesSquare]

/** Other ways to run a team day (Admin → Activities & classes corporate services, as built-in content). */
const FORMATS = [
  {
    title: 'Team hikes',
    text: 'Guided hikes and nature walks for teams of every fitness level, with a team challenge on the trail. Choose an easy nature walk or a full-day summit challenge.',
    duration: 'Half or full day',
    group: '10–200 people',
    image: PHOTOS.mountain,
  },
  {
    title: 'Adventure days',
    text: 'Rafting, cycling or climbing days built around your team, fully guided with all gear provided.',
    duration: 'Full day',
    group: '8–80 people',
    image: PHOTOS.rafting,
  },
  {
    title: 'Leadership retreats',
    text: 'Structured outdoor experiences and facilitated sessions for leadership teams, with time to reflect and plan.',
    duration: '1–3 days',
    group: '5–40 people',
    image: PHOTOS.forest,
  },
  {
    title: 'Family & staff fun days',
    text: 'Outdoor games, hikes and activities for employees and their families, with something for every age.',
    duration: 'Full day',
    group: '20–300 people',
    image: PHOTOS.camping,
  },
]

const HANDLED = [
  { icon: ShieldCheck, title: 'Guides & safety', text: 'Experienced guides, a safety briefing and safety-first planning for every activity.' },
  { icon: Backpack, title: 'All the gear', text: 'Everything the activities need is provided.' },
  { icon: Mountain, title: 'Every fitness level', text: 'Routes and challenges that work for mixed-ability teams.' },
  { icon: Bus, title: 'Transport', text: 'Transport to the venue can be arranged.' },
  { icon: Utensils, title: 'Catering', text: 'We can coordinate catering for the day.' },
  { icon: MapPin, title: 'Your choice of venue', text: `${TEAM_BUILDING.venues}.` },
]

/** Shown until FAQs are managed in the admin (presentation mode). */
const DEFAULT_FAQS: Faq[] = [
  {
    question: 'What kind of team building do you run?',
    answer: 'Outdoor team building with obstacle courses, relay races, treasure hunts, navigation challenges and problem-solving games, finished with a facilitated debrief. We also run team hikes, adventure days, leadership retreats and family fun days.',
  },
  {
    question: 'How big can the group be?',
    answer: 'Team building days work for about 10 to 300 people. Tell us your numbers and we will plan the day around them.',
  },
  {
    question: 'How is it priced?',
    answer: 'By quotation, based on group size, activity, location and transport. You get a clear quote before anything is booked.',
  },
  {
    question: 'What do you need from us to plan it?',
    answer: 'Your group size, a preferred date, where you would like to go and what you want the day to achieve. Send them with the quote form or on WhatsApp.',
  },
].map((f, i) => ({ ...f, id: i + 1, category: 'Corporate', order: i, published: true }))

export default async function TeamBuildingPage() {
  const [site, adminFaqs] = await Promise.all([getSite(), content(() => api.faqs('Corporate'))])
  const faqs = adminFaqs.length ? adminFaqs : DEFAULT_FAQS
  const header = pageHeader(site, 'team-building', {
    eyebrow: 'Team building',
    title: 'Team building,',
    highlight: 'outdoors',
    subtitle: 'For companies, schools and groups. Get your people out of the office and working together on a day they’ll talk about.',
    imageUrl: '/all.jpeg',
  })
  const facts = [
    { icon: Clock, label: 'Duration', value: TEAM_BUILDING.duration },
    { icon: Users, label: 'Group size', value: TEAM_BUILDING.groupSize },
    { icon: MapPin, label: 'Where', value: 'Nairobi & beyond' },
    { icon: Wallet, label: 'Price', value: 'By quotation' },
  ]

  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader eyebrow={header.eyebrow} title={header.title} highlight={header.highlight} subtitle={header.subtitle} image={header.imageUrl} focus="center 30%">
          <Link href="/corporate#quote" className="btn btn-primary">Request a quote</Link>
          <a
            href={waLink(site, `Hi ${site.name}! I'd like to plan a team building day for my team.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </PageHeader>

        {/* At a glance */}
        <section aria-label="At a glance" className="border-b border-stone-200 bg-white">
          <dl className="shell grid grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }, i) => (
              <div key={label} className={`flex items-center gap-4 py-6 lg:py-8 ${i % 2 ? 'pl-5' : 'pr-5'} ${i > 0 ? 'lg:border-l lg:border-stone-200 lg:pl-8' : ''}`}>
                <Icon className="h-6 w-6 shrink-0 text-accent-500" />
                <div>
                  <dt className="font-display text-xs font-medium uppercase tracking-[0.14em] text-stone-500">{label}</dt>
                  <dd className="mt-1 font-semibold text-stone-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        {/* What's in the day */}
        <section className="section bg-[var(--paper)]">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="What’s in the day" title={<>Play hard, <span className="text-accent-500">together.</span></>} intro={TEAM_BUILDING.text} className="!mb-8" />
              <div className="reveal relative aspect-[4/5] overflow-hidden bg-stone-200">
                <Image src="/all.jpeg" alt={`The ${site.name} crew`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: 'center 30%' }} />
              </div>
            </div>
            <ol className="space-y-px self-center bg-stone-200 lg:col-span-7">
              {TEAM_BUILDING.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length]
                return (
                  <li key={f} className={`reveal reveal-delay-${(i % 3) + 1} flex items-center gap-6 bg-white p-6 md:p-8`}>
                    <span className="display text-4xl text-stone-200 md:text-5xl" aria-hidden>0{i + 1}</span>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent-500 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-display font-semibold uppercase text-stone-900 md:text-xl">{f}</h3>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* What we handle */}
        <section className="section bg-white">
          <div className="shell">
            <SectionHeading
              eyebrow="Leave it to us"
              title={<>You bring the team. <span className="headline-muted">We handle the rest.</span></>}
            />
            <div className="grid gap-px overflow-hidden border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-3">
              {HANDLED.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className={`reveal reveal-delay-${(i % 3) + 1} bg-white p-8`}>
                  <Icon className="h-6 w-6 text-accent-500" />
                  <h3 className="mt-5 text-lg font-display font-semibold uppercase text-stone-900">{title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-500">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other formats */}
        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading
              eyebrow="More ways to get out"
              title={<>Make it a hike, <span className="text-accent-500">a retreat or a fun day</span></>}
              intro="Team building can stand alone or be part of a bigger day. Mix and match and we’ll put it together."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FORMATS.map((f, i) => (
                <article key={f.title} className={`reveal reveal-delay-${(i % 3) + 1} card flex flex-col overflow-hidden`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                    <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="zoom-img object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-display font-semibold uppercase text-stone-900">{f.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-500">{f.text}</p>
                    <dl className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-accent-500" />
                        <dt className="sr-only">Duration</dt>
                        <dd className="font-semibold text-stone-700">{f.duration}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-accent-500" />
                        <dt className="sr-only">Group size</dt>
                        <dd className="font-semibold text-stone-700">{f.group}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
            <div className="reveal mt-10">
              <Link href="/corporate" className="link-arrow">
                See everything we run for teams <ArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* Crew */}
        <section className="grain section bg-stone-950 text-white">
          <div className="shell grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading dark eyebrow="The crew" title={<>Led by <span className="text-accent-500">our crew</span></>} className="!mb-6" />
              <Link href="/about#team" className="reveal btn btn-outline-light">
                Meet the crew <ArrowRight className="arrow" />
              </Link>
            </div>
            <ul className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-8">
              {COACHES.map((c) => (
                <li key={c.name} className="reveal">
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-800">
                    <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 20vw, 33vw" className="object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" aria-hidden />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                      <p className="text-sm font-extrabold tracking-tight sm:text-lg">{c.name}</p>
                      <p className="hidden text-xs text-white/65 sm:block">{c.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plan it: the quote form lives on the Corporate page */}
        <section className="section bg-[var(--paper)]">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="reveal eyebrow">Plan your team day</p>
              <h2 className="reveal headline headline-md mt-4 text-stone-900">Ready when your team is</h2>
              <p className="reveal lede mt-5">Send us the basics and we’ll come back with a plan and a clear quote.</p>
            </div>
            <div className="reveal card p-8 lg:col-span-5">
              <p className="font-display text-sm font-medium uppercase tracking-[0.14em] text-stone-500">What to send us</p>
              <ul className="mt-4 space-y-3 text-stone-700">
                {['Your group size', 'A preferred date', 'Where you’d like to go', 'What you want the day to achieve'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 bg-accent-500" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/corporate#quote" className="btn btn-primary">
                  Request a quote <ArrowRight className="arrow" />
                </Link>
                <a
                  href={waLink(site, `Hi ${site.name}! I'd like to plan a team building day for my team.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon /> Plan on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="shell max-w-4xl">
            <SectionHeading align="center" eyebrow="FAQ" title={<>Team building <span className="text-accent-500">questions</span></>} />
            <FaqList faqs={faqs} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
