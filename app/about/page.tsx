import type { Metadata } from 'next'
import Image from 'next/image'
import { Compass, Eye } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import Footer from '@/components/ui/Footer'
import { getSite, pageHeader, waLink } from '@/lib/site'
import { COACHES } from '@/lib/team'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Source of Adventure: certified coaches Mark Sila, Teddy Mist and Edu Shark, turning fitness into an adventure across Kenya.',
}

const philosophy = [
  { title: 'Personalized approach', text: 'Custom programs tailored to your fitness level and adventure goals.' },
  { title: 'High-energy sessions', text: 'Dynamic aerobics and cardio that keep workouts exciting and effective.' },
  { title: 'Adventure integration', text: 'Training that prepares you for real-world challenges and outdoor activities.' },
]

const VALUES = [
  { title: 'Expert training', text: 'Professional guidance from certified fitness experts.' },
  { title: 'Energy & fun', text: 'High-energy workouts that make fitness enjoyable.' },
  { title: 'Adventure spirit', text: 'Every workout is a step toward your next adventure.' },
]

export const dynamic = 'force-dynamic'

const DEFAULT_STORY =
  'Source of Adventure exists to get people outside. We run guided group adventures, private trips and outdoor activities across Kenya, backed by certified coaches who train you for the trail.'

/** Copy, team and values can be edited in Admin → Settings; until they are, the defaults below are shown. */
export default async function About() {
  const site = await getSite()
  const about = site.settings.about ?? {}
  const header = pageHeader(site, 'about', {
    eyebrow: 'About us',
    title: 'Built for',
    highlight: 'adventure',
    subtitle: 'Guided adventures across Kenya, led by certified coaches and outdoor experts.',
    imageUrl: about.imageUrl || '/all.jpeg',
  })
  const story = (about.story || DEFAULT_STORY).split(/\n{2,}/)
  const coaches = site.settings.team?.length
    ? site.settings.team.map((m) => ({
        name: m.name,
        first: m.name.split(' ')[0],
        role: m.role,
        description: m.bio,
        expertise: m.expertise ?? [],
        image: m.imageUrl || '/logo.png',
      }))
    : COACHES
  const values = site.settings.values?.length ? site.settings.values : VALUES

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
          focus="center 38%"
        />

        {/* Mission & vision */}
        <section className="section bg-[var(--paper)]">
          <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <p className="reveal eyebrow">Our story</p>
              <h2 className="reveal headline headline-md mt-5 text-stone-900">
                Not a chore. <span className="text-accent-500">An adventure.</span>
              </h2>
              {story.map((para, i) => (
                <p key={i} className={`reveal lede ${i === 0 ? 'mt-7' : 'mt-4'}`}>{para}</p>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <article className="reveal reveal-delay-1 card p-8 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-accent-500 text-white">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="mt-8 text-xl font-display font-semibold uppercase text-stone-900">Our mission</h3>
                <p className="mt-4 leading-relaxed text-stone-500">
                  {about.mission ||
                    'To inspire individuals to transform their fitness journey into an adventure, combining expert training with exciting physical challenges that build strength, confidence, and vitality.'}
                </p>
              </article>
              <article className="reveal reveal-delay-2 card bg-stone-950 p-8 text-white md:p-10 sm:translate-y-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-white text-stone-950">
                  <Eye className="h-5 w-5" />
                </span>
                <h3 className="mt-8 text-xl font-display font-semibold uppercase">Our vision</h3>
                <p className="mt-4 leading-relaxed text-white/65">
                  {about.vision ||
                    'Creating a world where fitness is not a chore but an adventure, where every workout brings joy and every achievement builds a stronger, healthier community.'}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="section border-t border-stone-200 bg-white">
          <div className="shell">
            <SectionHeading
              eyebrow="The crew"
              title={<>Meet your <span className="text-accent-500">coaches</span></>}
              intro="Certified professionals with experience in fitness training, wellness coaching and adventure sports, here to guide every step."
            />
            <div className="grid gap-8 md:grid-cols-3">
              {coaches.map((c, i) => (
                <article key={c.name} className={`reveal reveal-delay-${(i % 3) + 1} group flex flex-col`}>
                  <div className="reveal-clip relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-200">
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      unoptimized={/^https?:/.test(c.image) && !c.image.startsWith('https://images.unsplash.com/')}
                      className="zoom-img object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/10 to-transparent" aria-hidden />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-sm font-display font-medium tracking-[0.02em] text-accent-400">{c.role}</p>
                      <h3 className="display mt-2 text-3xl">{c.name}</h3>
                    </div>
                  </div>
                  <p className="mt-6 flex-1 leading-relaxed text-stone-600">{c.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${c.first}'s specializations`}>
                    {c.expertise.map((skill) => (
                      <li key={skill} className="chip bg-stone-100 text-stone-700">{skill}</li>
                    ))}
                  </ul>
                  <a
                    href={waLink(site, `Hi ${site.name}! I'd like to train with ${c.first}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline mt-7 w-full"
                  >
                    <WhatsAppIcon /> Train with {c.first}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="grain section bg-stone-950 text-white">
          <div className="shell">
            <SectionHeading
              dark
              eyebrow="Training philosophy"
              title={<>Fitness should be an <span className="text-accent-500">adventure</span>, not a routine</>}
              intro="Led by Mark Sila's expertise, every program we run follows three ideas."
            />
            <ol className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
              {philosophy.map((p, i) => (
                <li key={p.title} className={`reveal reveal-delay-${i + 1} bg-stone-950 p-8 md:p-10`}>
                  <span className="display text-5xl text-accent-500">0{i + 1}</span>
                  <h3 className="mt-6 text-lg font-display font-semibold uppercase">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Values */}
        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <SectionHeading align="center" eyebrow="What we stand for" title={<>Our core <span className="text-accent-500">values</span></>} />
            <div className="grid gap-5 md:grid-cols-3">
              {values.map((v, i) => (
                <article key={v.title} className={`reveal reveal-delay-${(i % 3) + 1} card border-t-4 border-t-accent-500 p-8 text-center md:p-10`}>
                  <h3 className="text-xl font-display font-semibold uppercase text-stone-900">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-stone-500">{v.text}</p>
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
