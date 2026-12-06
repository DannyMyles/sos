'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { formatDate } from '@/lib/api'
import { whatsappLink } from '@/lib/contact'
import { PHOTOS } from '@/lib/site'
import { useAdventures } from '@/components/adventures/AdventureBrowser'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

const SLIDES = [
  { src: PHOTOS.mountain, focus: '65% 35%', label: 'Trekking', place: 'Mt. Kenya' },
  { src: PHOTOS.rafting, focus: 'center 45%', label: 'River rafting', place: 'Sagana' },
  { src: PHOTOS.climbing, focus: 'center 30%', label: 'Rock climbing', place: 'Hell’s Gate' },
  { src: PHOTOS.cycling, focus: 'center 50%', label: 'Cycling', place: 'Diani' },
  { src: PHOTOS.desert, focus: 'center 55%', label: 'Safari', place: 'Lake Magadi' },
]
const INTERVAL = 6000

/**
 * Home opening: a full-screen, cross-fading slideshow of the adventures we
 * run, an adventure-first headline, and a live "Next up" pill.
 */
export default function HomeHero() {
  const { adventures, loading } = useAdventures()
  const next = adventures.find((a) => a.spotsRemaining > 0) ?? adventures[0]
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [slide, paused])

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-stone-950 text-white"
      aria-roledescription="carousel"
      aria-label="Our adventures"
    >
      <div className="parallax absolute inset-0 -z-20">
        {SLIDES.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${i === slide ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== slide}
          >
            <Image
              src={s.src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover transition-transform duration-[7000ms] ease-out ${i === slide ? 'scale-100' : 'scale-110'}`}
              style={{ objectPosition: s.focus }}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-stone-950/45" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/85 via-stone-950/40 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent" aria-hidden />

      <div className="shell flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--header-h)+3rem)] md:pb-14">
        <div className="max-w-4xl">
          <div className="enter-up h-9">
            {!loading && next && (
              <a
                href="#upcoming"
                className="inline-flex max-w-full items-center gap-3 border border-white/20 bg-stone-950/40 py-1.5 pl-1.5 pr-4 text-xs backdrop-blur-md transition-colors hover:border-accent-500/70"
              >
                <span className="flex shrink-0 items-center gap-2 bg-accent-500 px-2.5 py-1 font-display text-xs font-medium uppercase tracking-[0.14em]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="ping-dot absolute inline-flex h-full w-full rounded-full bg-white" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  Next up
                </span>
                <span className="truncate font-bold">{next.title}</span>
                <span className="hidden shrink-0 text-white/60 sm:inline">{formatDate(next.date)}</span>
              </a>
            )}
          </div>

          <h1 className="enter-up enter-delay-1 display mt-6 text-[clamp(3rem,1.2rem+6.4vw,7.25rem)]">
            Your next adventure <span className="text-accent-500">starts here.</span>
          </h1>
          <p className="enter-up enter-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
            Guided river rafting, rock climbing, cycling and safaris across Kenya, with a crew that keeps it
            safe and fun. Pick a trip, add your name and phone, and confirm on WhatsApp.
          </p>
          <div className="enter-up enter-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/adventures" className="btn btn-primary">
              Find an adventure <ArrowRight className="arrow" />
            </Link>
            <a
              href={whatsappLink('Hi Source of Adventure! I’d like to plan a private adventure for my group.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <WhatsAppIcon /> Plan a private trip
            </a>
          </div>
        </div>

        {/* Slide controls: each bar names the adventure and fills while it shows */}
        <div
          className="mt-12 grid grid-cols-5 gap-3 border-t border-white/15 pt-5 md:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setSlide(i)}
              aria-label={`Show ${s.label}, ${s.place}`}
              aria-current={i === slide}
              className="group py-5 text-left sm:py-2"
            >
              <span className="block h-0.5 overflow-hidden rounded-full bg-white/20">
                <span
                  key={i === slide ? `on-${slide}` : 'off'}
                  className={`block h-full bg-accent-500 ${i === slide ? 'slide-progress' : 'w-0'}`}
                  style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                />
              </span>
              <span className={`mt-3 hidden text-[15px] font-display font-medium tracking-[0.02em] transition-colors sm:block ${i === slide ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>
                {s.label}
              </span>
              <span className={`mt-1 hidden items-center gap-1 text-xs transition-colors md:flex ${i === slide ? 'text-white/70' : 'text-white/55'}`}>
                <MapPin className="h-3 w-3" /> {s.place}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
