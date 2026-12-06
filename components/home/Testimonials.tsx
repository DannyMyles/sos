import { Quote, Star } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { Testimonial } from '@/lib/api'

/** Approved testimonials from the admin; the section hides itself when there are none. */
export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null
  return (
    <section className="section border-t border-stone-200 bg-[var(--paper)]">
      <div className="shell">
        <SectionHeading align="center" eyebrow="Reviews" title={<>What our <span className="text-accent-500">crew says</span></>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 6).map((t) => (
            <figure key={t.id} className="reveal card flex flex-col p-7">
              <Quote className="mb-3 h-7 w-7 text-accent-500" />
              <div className="mb-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}`} />
                ))}
              </div>
              <blockquote className="flex-1 text-stone-700">“{t.content}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {t.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.photoUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: t.avatarColor || '#f15a24' }}>
                    {(t.image || t.name).slice(0, 2).toUpperCase()}
                  </span>
                )}
                <span>
                  <span className="block font-bold text-stone-900">{t.name}</span>
                  <span className="block text-sm text-stone-500">{[t.role, t.company].filter(Boolean).join(' · ')}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
