import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BellRing, Dumbbell } from 'lucide-react'
import { useSite } from '@/components/site/SiteProvider'
import { waLink } from '@/lib/site'
import { ACTIVITIES } from '@/lib/activities'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

/**
 * Shown when there are no public adventure dates. Instead of an empty
 * "coming soon" box, it points visitors to adventures they can still book:
 * guided activities for their group and a private trip on a date they choose.
 */
export default function NoEventsFallback({ privateTrip = true, kind = 'adventure' }: { privateTrip?: boolean; kind?: 'adventure' | 'event' }) {
  const site = useSite()
  const noun = kind === 'event' ? 'event' : 'adventure'
  return (
    <div className="space-y-6">
      <div className="reveal flex flex-col gap-5 rounded-xl border border-accent-200 bg-accent-50 p-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-500 text-white">
            <BellRing className="h-5 w-5" />
          </span>
          <div>
            <p className="font-extrabold text-stone-900">New {noun === 'event' ? 'event' : 'group adventure'} dates are being planned</p>
            <p className="mt-1 text-sm text-stone-600">Get told first on WhatsApp, or book one of these for your own group on a date that suits you.</p>
          </div>
        </div>
        <a
          href={waLink(site, `Hi ${site.name}! Please let me know when the next ${noun} is announced.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark btn-sm shrink-0"
        >
          Notify me on WhatsApp
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Activities for a group, any date */}
        <div className={`reveal card overflow-hidden ${privateTrip ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
          <div className="flex items-end justify-between gap-4 border-b border-stone-100 p-6 md:px-8">
            <div>
              <p className="text-[13px] font-display font-medium uppercase tracking-[0.2em] text-accent-600">For your group · any date</p>
              <h3 className="headline headline-sm mt-2 text-stone-900">Book a guided adventure</h3>
            </div>
            <Link href="/activities" className="link-arrow hidden shrink-0 sm:inline-flex">
              All activities <ArrowRight />
            </Link>
          </div>
          <ul className={privateTrip ? 'divide-y divide-stone-100' : 'grid divide-y divide-stone-100 md:grid-cols-2 md:divide-y-0 md:[&>li]:border-b md:[&>li]:border-stone-100 md:[&>li:nth-child(odd)]:border-r'}>
            {ACTIVITIES.map((a) => (
              <li key={a.title}>
                <a
                  href={waLink(site, `Hi ${site.name}! I'd like to book ${a.title} for my group.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-stone-50 md:px-8"
                >
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-stone-200">
                    <Image src={a.image} alt="" fill sizes="3.5rem" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold tracking-tight text-stone-900">{a.title}</span>
                    <span className="block truncate text-sm text-stone-500">{a.duration} · {a.groupSize}</span>
                  </span>
                  <span className="shrink-0 text-sm font-display font-medium tracking-[0.02em] text-accent-600 transition-transform group-hover:translate-x-0.5">
                    Ask →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Private trip */}
        {privateTrip && (
          <div className="reveal reveal-delay-1 relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-xl bg-stone-950 p-8 text-white md:p-10 lg:col-span-5">
            <Image src="/all.jpeg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="-z-20 object-cover object-[center_35%]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/10" aria-hidden />
            <p className="text-[13px] font-display font-medium uppercase tracking-[0.2em] text-accent-400">Any date you like</p>
            <h3 className="headline headline-md mt-3">Plan a private adventure for your crew</h3>
            <p className="mt-3 text-white/70">Team, club or friends: tell us the date, group size and kind of day you want, and we’ll put it together.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={waLink(site, `Hi ${site.name}! I’d like to plan a private adventure for my group.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon /> Plan on WhatsApp
              </a>
              <Link href="/contact" className="btn btn-outline-light">Send an enquiry</Link>
            </div>
          </div>
        )}
      </div>

      <Link
        href="/aerobics"
        className="reveal group flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-900 sm:flex-row sm:items-center sm:justify-between md:px-8"
      >
        <span className="flex items-center gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-stone-950 text-accent-500">
            <Dumbbell className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-extrabold text-stone-900">Training for the trail?</span>
            <span className="block text-sm text-stone-500">Coach-led outdoor classes run every day: HIIT, trail running, bootcamp and yoga.</span>
          </span>
        </span>
        <span className="link-arrow shrink-0">
          See the timetable <ArrowRight />
        </span>
      </Link>
    </div>
  )
}
