import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/ui/Navigation'
import Footer from '@/components/ui/Footer'
import { api, formatDate, safe, content } from '@/lib/api'

export const metadata: Metadata = { title: 'Sitemap', description: 'Every page on Source of Adventure in one place.' }
export const revalidate = 300

type LinkItem = { href: string; label: string; note?: string }

function Group({ title, items }: { title: string; items: LinkItem[] }) {
  if (items.length === 0) return null
  return (
    <section className="min-w-0">
      <h2 className="mb-4 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-accent-600">{title}</h2>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={`${i.href}-${i.label}`}>
            <Link href={i.href} className="-my-1 inline-block py-2 font-medium text-stone-800 hover:text-accent-700 hover:underline">{i.label}</Link>
            {i.note && <span className="ml-2 text-sm text-stone-500">{i.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Human-readable sitemap; the machine version is /sitemap.xml. */
export default async function SiteMapPage() {
  const [adventures, events, services] = await Promise.all([
    safe(api.adventures({ upcoming: true, kind: 'adventure' }), []),
    safe(api.adventures({ upcoming: true, kind: 'event' }), []),
    content(() => api.services()),
  ])
  const byCategory = (c: string) => services.filter((s) => s.category === c)
  const dated = (list: typeof adventures, href: string) =>
    list.map((a) => ({ href, label: a.title, note: formatDate(a.date, { day: 'numeric', month: 'short' }) }))

  return (
    <>
      <Navigation />
      <main id="main" className="shell min-h-screen pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-28">
        <p className="eyebrow">Sitemap</p>
        <h1 className="headline headline-lg mt-4 text-stone-900">Every page, <span className="text-accent-500">one list</span></h1>
        <p className="lede mb-14 mt-4">Every page on the site, plus what’s coming up.</p>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <Group
            title="Book"
            items={[
              { href: '/adventures', label: 'Adventures' },
              { href: '/events', label: 'Events' },
              { href: '/calendar', label: 'Calendar' },
              { href: '/destinations', label: 'Destinations' },
              { href: '/activities', label: 'Outdoor activities' },
              { href: '/aerobics', label: 'Fitness classes' },
              { href: '/corporate', label: 'Corporate & groups' },
              { href: '/shop', label: 'Shop' },
            ]}
          />
          <Group
            title="About us"
            items={[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About & team' },
              { href: '/gallery', label: 'Gallery' },
              { href: '/contact', label: 'Contact & FAQs' },
              { href: '/privacy', label: 'Privacy policy' },
              { href: '/cookies', label: 'Cookie policy' },
              { href: '/terms', label: 'Terms' },
            ]}
          />
          <Group title="Upcoming adventures" items={dated(adventures, '/adventures')} />
          <Group title="Upcoming events" items={dated(events, '/events')} />
          <Group title="Activities" items={byCategory('Outdoor Activity').map((s) => ({ href: '/activities', label: s.title }))} />
          <Group title="Fitness classes" items={byCategory('Outdoor Fitness').map((s) => ({ href: '/aerobics#classes', label: s.title, note: s.schedule ?? undefined }))} />
          <Group title="Corporate packages" items={services.filter((s) => s.audience === 'corporate').map((s) => ({ href: '/corporate', label: s.title }))} />
        </div>
      </main>
      <Footer />
    </>
  )
}
