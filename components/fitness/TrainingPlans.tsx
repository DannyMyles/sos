import { Check, Zap } from 'lucide-react'
import { api, type TrainingPlan } from '@/lib/api'
import { whatsappLink } from '@/lib/contact'
import { CLASSES } from '@/lib/classes'
import SectionHeading from '@/components/ui/SectionHeading'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

/**
 * Ways to train, as package cards. Uses the plans published in
 * Admin → Plans; until there are any, it shows the three ways to train
 * that the site already describes (classes, coaches) with prices on request.
 */
const FALLBACK: (Omit<TrainingPlan, 'id' | 'image' | 'order' | 'published'> & { tag: string })[] = [
  {
    tag: `${CLASSES.length} class formats`,
    title: 'Group outdoor classes',
    description: 'Coach-led HIIT, trail running, bootcamp, yoga and more, outdoors every day of the week.',
    features: ['Beginner to advanced', '30 to 75 minute sessions', 'Early-morning and evening slots', 'Join with a WhatsApp message'],
    price: 'Price on request',
    popular: false,
  },
  {
    tag: '1:1 coaching',
    title: 'Personal training',
    description: 'One-on-one sessions with a certified coach and a programme built around your goals.',
    features: ['Certified personal trainer', 'Personalised programme', 'Cardio and strength conditioning', 'Sessions at times that suit you'],
    price: 'Price on request',
    popular: false,
  },
  {
    tag: 'Trail prep',
    title: 'Adventure prep',
    description: 'Get body and mind ready for a climb, trek or race with a programme aimed at the challenge ahead.',
    features: ['Stamina and endurance work', 'Yoga and mobility', 'Nutrition planning', 'Built around your adventure date'],
    price: 'Price on request',
    popular: false,
  },
]

async function loadPlans() {
  try {
    return await api.trainingPlans()
  } catch {
    return []
  }
}

export default async function TrainingPlans() {
  const plans = await loadPlans()
  const cards = plans.length > 0 ? plans.map((p) => ({ ...p, tag: '' })) : FALLBACK
  const cols = cards.length % 3 === 0 || cards.length > 4 ? 'lg:grid-cols-3' : cards.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'

  return (
    <section id="plans" className="section bg-[var(--paper)]">
      <div className="shell">
        <SectionHeading
          eyebrow="Rates & plans"
          title={<>Choose how you <span className="text-accent-500">train</span></>}
          intro="Pick a plan and message us on WhatsApp. A coach replies with times, the price and how to start."
        />
        <div className={`grid items-stretch gap-6 md:grid-cols-2 ${cols}`}>
          {cards.map((c, i) => {
            const enquire = whatsappLink(`Hi Source of Adventure! I'm interested in the ${c.title} plan.`)
            return (
              <article
                key={c.title}
                className={`reveal reveal-delay-${(i % 3) + 1} relative flex flex-col border p-7 md:p-8 ${
                  c.popular ? 'border-stone-950 bg-stone-950 text-white shadow-2xl shadow-stone-900/30' : 'border-stone-200 bg-white'
                }`}
              >
                {c.popular && (
                  <span className="absolute -top-3 left-7 bg-accent-500 px-3 py-1 font-display text-xs font-medium uppercase tracking-[0.14em] text-white">
                    Most popular
                  </span>
                )}
                <p className={`flex items-center gap-2 font-display text-sm font-medium uppercase tracking-[0.14em] ${c.popular ? 'text-accent-400' : 'text-accent-600'}`}>
                  <Zap className="h-4 w-4" /> {c.tag || 'Training plan'}
                </p>
                <h3 className="headline headline-sm mt-3">{c.title}</h3>
                <p className={`mt-3 leading-relaxed ${c.popular ? 'text-white/70' : 'text-stone-500'}`}>{c.description}</p>
                <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 text-sm ${c.popular ? 'border-white/15' : 'border-stone-100'}`}>
                  {c.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      <span className={c.popular ? 'text-white/85' : 'text-stone-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 font-display text-3xl font-semibold uppercase tracking-wide">{c.price}</p>
                <a href={enquire} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-6 w-full">
                  <WhatsAppIcon /> Enquire on WhatsApp
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
