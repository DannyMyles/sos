import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Banner } from '@/lib/api'

/** Live promotional banners (Admin → Content); nothing renders when none are active. */
export default function PromoBanners({ banners }: { banners: Banner[] }) {
  if (banners.length === 0) return null
  return (
    <section className="bg-[var(--paper)] pt-10 md:pt-14">
      <div className={`shell grid gap-4 ${banners.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {banners.slice(0, 2).map((b) => {
          const external = b.ctaUrl ? /^https?:/.test(b.ctaUrl) : false
          return (
            <div key={b.id} className="relative overflow-hidden bg-stone-950 text-white">
              {b.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
              )}
              <div className="relative flex flex-col gap-3 p-7 md:p-9">
                {b.badge && <span className="chip w-fit bg-accent-500 text-white">{b.badge}</span>}
                <h2 className="headline headline-sm">{b.title}</h2>
                {b.subtitle && <p className="max-w-xl text-white/85">{b.subtitle}</p>}
                {b.ctaUrl && b.ctaLabel && (
                  <Link href={b.ctaUrl} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="btn btn-light btn-sm mt-1 w-fit">
                    {b.ctaLabel} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
