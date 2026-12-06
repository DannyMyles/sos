interface SectionHeadingProps {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: 'left' | 'center'
  /** Light text for dark sections. */
  dark?: boolean
  /** Optional element (usually a link) shown beside a left-aligned heading. */
  action?: React.ReactNode
  className?: string
}

/** The eyebrow + large uppercase title + intro pattern used by every section. */
export default function SectionHeading({ eyebrow, title, intro, align = 'left', dark = false, action, className = '' }: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <div
      className={`reveal mb-12 md:mb-16 ${
        center ? 'mx-auto max-w-3xl text-center' : 'flex flex-col gap-6 md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={center ? '' : 'max-w-3xl'}>
        <p className={`eyebrow ${dark ? 'eyebrow-light' : ''} ${center ? 'eyebrow-center' : ''}`}>{eyebrow}</p>
        <h2 className={`headline headline-lg mt-5 ${dark ? 'text-white' : 'text-stone-900'}`}>{title}</h2>
        {intro && <p className={`mt-6 max-w-2xl ${center ? 'mx-auto' : ''} ${dark ? 'text-lg leading-relaxed text-white/65' : 'lede'}`}>{intro}</p>}
      </div>
      {action && !center && <div className="shrink-0">{action}</div>}
    </div>
  )
}
