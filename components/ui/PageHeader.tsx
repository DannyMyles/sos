import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  highlight: string
  subtitle: string
  image: string
  /** CSS object-position for the photo, e.g. "center 30%". */
  focus?: string
  /** Optional buttons under the subtitle. */
  children?: React.ReactNode
}

/**
 * Inner-page opening: a full-bleed photo under the fixed header, a dark
 * gradient for legibility, breadcrumb, and a large uppercase title whose last
 * words take the brand orange.
 */
export default function PageHeader({ eyebrow, title, highlight, subtitle, image, focus = 'center', children }: PageHeaderProps) {
  return (
    <section className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-stone-950 text-white md:min-h-[34rem]">
      <div className="parallax absolute inset-0 -z-20" aria-hidden>
        <Image
          src={image}
          alt=""
          fill
          priority
          // Admin-supplied URLs may come from any host; only Unsplash is optimised.
          unoptimized={/^https?:/.test(image) && !image.startsWith('https://images.unsplash.com/')}
          sizes="100vw"
          className="ken-burns object-cover"
          style={{ objectPosition: focus }}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/70 via-stone-950/20 to-transparent" aria-hidden />

      <div className="shell w-full pb-12 pt-32 md:pb-20">
        <nav aria-label="Breadcrumb" className="enter-up mb-6">
          <ol className="flex items-center gap-1.5 text-[15px] font-display font-medium tracking-[0.02em] text-white/70">
            <li>
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
            </li>
            <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
            <li className="text-white/90" aria-current="page">{eyebrow}</li>
          </ol>
        </nav>
        <h1 className="enter-up enter-delay-1 display display-xl max-w-5xl">
          {title} <span className="text-accent-500">{highlight}</span>
        </h1>
        <div className="enter-up enter-delay-2 mt-7 flex max-w-2xl items-start gap-5">
          <span className="mt-3 hidden h-px w-12 shrink-0 bg-accent-500 sm:block" aria-hidden />
          <p className="text-base leading-relaxed text-white/80 md:text-lg">{subtitle}</p>
        </div>
        {children && <div className="enter-up enter-delay-3 mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
