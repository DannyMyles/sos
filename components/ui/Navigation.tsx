'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Mail, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { NAV_LINKS, telHref, waLink } from '@/lib/site'
import { useSite } from '@/components/site/SiteProvider'
import { cartCount, useCart } from '@/lib/cart'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

// The desktop bar keeps only the main destinations; Home is the logo, and
// Events and places (sections of Adventures), Calendar/Activities/Gallery/About stay reachable from the home page, the phone menu and the footer.
const PRIMARY = ['/adventures', '/aerobics', '/team-building', '/corporate', '/shop', '/contact']
const primaryLinks = NAV_LINKS.filter((l) => PRIMARY.includes(l.path))

/**
 * Fixed white site header: large logo, five readable links and a Book button.
 * Below lg the links move into a full-screen menu that lists every page.
 */
export default function Navigation() {
  const site = useSite()
  const pathname = usePathname()
  const items = useCart((s) => (s.hydrated ? cartCount(s.lines) : 0))
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu after navigating (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path))
  // Transparent over each page's photo hero; solid white once scrolled, with the menu open,
  // or on pages that open without a photo (product pages, the cart and the sitemap).
  const noHero = pathname.startsWith('/shop/') || pathname === '/cart' || pathname === '/site-map'
  const solid = scrolled || open || noHero

  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[70] focus-visible:rounded focus-visible:bg-stone-900 focus-visible:px-4 focus-visible:py-2 focus-visible:font-bold focus-visible:text-white"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid
            ? 'border-stone-200 bg-white shadow-[0_8px_30px_-16px_rgba(28,25,23,0.35)]'
            : 'border-white/15 bg-gradient-to-b from-stone-950/60 to-transparent'
        }`}
      >
        <div className="shell-wide flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-6">
          <Link href="/" className="flex min-w-0 shrink items-center gap-2 sm:gap-3" aria-label={`${site.name} home`}>
            <Image src="/logo.png" alt="" width={64} height={64} priority className="h-10 w-10 shrink-0 min-[380px]:h-12 min-[380px]:w-12 sm:h-14 sm:w-14" />
            <span className="leading-none lg:max-xl:hidden">
              <span className={`block whitespace-nowrap font-display text-base font-semibold uppercase tracking-wide transition-colors min-[380px]:text-lg sm:text-xl ${solid ? 'text-stone-900' : 'text-white'}`}>{site.name}</span>
              <span className={`mt-1 block whitespace-nowrap font-display text-xs font-medium uppercase tracking-[0.18em] min-[380px]:text-[13px] min-[380px]:tracking-[0.24em] ${solid ? 'text-accent-600' : 'text-accent-400'}`}>Fun &amp; Fitness</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center lg:flex xl:gap-1 2xl:gap-3">
            {primaryLinks.map((l) => {
              const active = isActive(l.path)
              return (
                <Link
                  key={l.path}
                  href={l.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap px-2.5 py-2.5 font-display text-[15px] font-medium uppercase tracking-[0.06em] transition-colors xl:px-3 xl:text-base xl:tracking-[0.08em] 2xl:px-4 ${
                    solid
                      ? active
                        ? 'text-accent-600'
                        : 'text-stone-700 hover:text-accent-600'
                      : active
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {l.name}
                  {active && <span className="absolute inset-x-2.5 bottom-0 h-0.5 bg-accent-500 xl:inset-x-3 2xl:inset-x-4" aria-hidden />}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/cart"
              aria-label={items ? `Cart, ${items} item${items === 1 ? '' : 's'}` : 'Cart'}
              className={`relative flex h-11 w-11 items-center justify-center transition-colors ${solid ? 'text-stone-900 hover:text-accent-600' : 'text-white hover:text-accent-400'}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {items > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1 text-xs font-bold text-white">
                  {items > 99 ? '99+' : items}
                </span>
              )}
            </Link>
            <Link href="/adventures" className="btn btn-primary hidden sm:inline-flex">
              Book now
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                solid ? 'border-stone-200 text-stone-900 hover:bg-stone-100' : 'border-white/30 text-white hover:bg-white/10'
              }`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu (phones & tablets): every page */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-white pt-[var(--header-h)] text-stone-900 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex min-h-full flex-col py-6">
          <nav aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((l, i) => {
                const active = isActive(l.path)
                return (
                  <li
                    key={l.path}
                    className="border-b border-stone-100 transition-[opacity,transform] duration-500"
                    style={{
                      transitionDelay: open ? `${40 + i * 30}ms` : '0ms',
                      opacity: open ? 1 : 0,
                      transform: open ? 'none' : 'translateY(10px)',
                    }}
                  >
                    <Link
                      href={l.path}
                      tabIndex={open ? 0 : -1}
                      aria-current={active ? 'page' : undefined}
                      className="flex items-center justify-between py-3 sm:py-4"
                    >
                      <span className={`font-display text-2xl font-semibold uppercase sm:text-3xl ${active ? 'text-accent-600' : 'text-stone-900'}`}>
                        {l.name}
                      </span>
                      <ArrowRight className={`h-5 w-5 ${active ? 'text-accent-500' : 'text-stone-300'}`} />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link href="/adventures" tabIndex={open ? 0 : -1} className="btn btn-primary">
              Book an adventure
            </Link>
            <a
              href={waLink(site, `Hi ${site.name}! I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>

          <div className="mt-auto space-y-3 pt-10 text-sm text-stone-500">
            {site.contactPhone && (
              <a href={telHref(site.contactPhone)} tabIndex={open ? 0 : -1} className="flex items-center gap-3 hover:text-stone-900">
                <Phone className="h-4 w-4 text-accent-500" /> {site.contactPhone}
              </a>
            )}
            {site.contactEmail && (
              <a href={`mailto:${site.contactEmail}`} tabIndex={open ? 0 : -1} className="flex items-center gap-3 hover:text-stone-900">
                <Mail className="h-4 w-4 text-accent-500" /> {site.contactEmail}
              </a>
            )}
            {site.location && (
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent-500" /> {site.location}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
