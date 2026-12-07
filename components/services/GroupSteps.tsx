import { ClipboardList, Handshake, PartyPopper } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const STEPS = [
  { icon: ClipboardList, title: 'Tell us about your group', text: 'Pick a package or describe your idea — group size, dates, location and goals.' },
  { icon: Handshake, title: 'Get a tailored plan', text: 'We reply on WhatsApp and email with an itinerary and a clear quote.' },
  { icon: PartyPopper, title: 'Confirm & go', text: 'Once you approve, we lock in the date and handle guides, gear and safety.' },
]

/** "How it works" for group and corporate bookings (Corporate and Team building pages). */
export default function GroupSteps() {
  return (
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
  )
}
