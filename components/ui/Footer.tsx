import Image from 'next/image'
import Link from 'next/link'
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BRAND_NAME, EMAIL, HOURS, LOCATION, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/contact'
import { NAV_LINKS, SERVICES } from '@/lib/site'
import NewsletterForm from './NewsletterForm'
import CookieSettingsButton from './CookieSettingsButton'
import FooterCta from './FooterCta'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

const heading = 'mb-5 font-display text-[15px] font-medium tracking-[0.02em] text-accent-400'
const link = 'text-sm text-white/70 transition-colors hover:text-white'

/** Closing call to action (orange band) + site footer. */
export default function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <>
      {cta && (
        <section className="relative overflow-hidden bg-accent-500 text-white">
          <Image
            src="/logo.png"
            alt=""
            width={512}
            height={512}
            className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 opacity-[0.12] mix-blend-multiply brightness-0"
            aria-hidden
          />
          <div className="shell relative py-20 md:py-28">
            <p className="reveal text-[13px] font-display font-medium uppercase tracking-[0.24em] text-white/80">Your next trip is waiting</p>
            <h2 className="reveal display display-xl mt-5 max-w-4xl">
              Pack light.
              <br />
              <span className="text-stone-950">We’ll handle the rest.</span>
            </h2>
            <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
              <FooterCta />
            </div>
          </div>
        </section>
      )}

      <footer className="grain bg-stone-950 text-white">
        <div className="shell">
          {/* Newsletter strip */}
          <div className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-2 md:items-center md:py-14">
            <div>
              <h2 className="headline headline-sm">Get new dates first</h2>
              <p className="mt-2 text-sm text-white/70">New adventures and offers, straight to your inbox. No spam.</p>
            </div>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8 md:py-16">
            <div className="col-span-2 lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3" aria-label={`${BRAND_NAME} home`}>
                <Image src="/logo.png" alt={`${BRAND_NAME} logo`} width={64} height={64} className="h-16 w-16" />
                <span className="leading-none">
                  <span className="block font-display text-xl font-semibold uppercase tracking-wide">{BRAND_NAME}</span>
                  <span className="mt-1.5 block text-xs font-display font-medium uppercase tracking-[0.28em] text-accent-400">Fun &amp; Fitness</span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
                Guided adventures and outdoor fitness across Kenya. Thrilling experiences, real training and a crew
                that keeps it fun.
              </p>
              <a
                href={whatsappLink('Hi Source of Adventure! I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm mt-7"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>

            <nav aria-label="Explore" className="lg:col-span-2">
              <h3 className={heading}>Explore</h3>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.path}>
                    <Link href={l.path} className={link}>{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="What we do" className="lg:col-span-3">
              <h3 className={heading}>What we do</h3>
              <ul className="space-y-3">
                {SERVICES.map((s) => (
                  <li key={s.key}>
                    <Link href={s.href} className={link}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 lg:col-span-3">
              <h3 className={heading}>Get in touch</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <a href={`tel:${PHONE_TEL}`} className="-my-2.5 flex items-start gap-3 py-2.5 text-white/80 transition-colors hover:text-white">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="-my-2.5 flex items-start gap-3 break-all py-2.5 text-white/80 transition-colors hover:text-white">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {EMAIL}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-white/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {LOCATION}
                </li>
                <li className="flex items-start gap-3 text-white/60">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" /> {HOURS}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 py-7 pb-24 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between sm:pb-7">
            <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
            <div className="-my-3 flex flex-wrap items-center gap-x-6 [&>*]:py-3">
              <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
              <Link href="/cookies" className="transition-colors hover:text-white">Cookies</Link>
              <Link href="/terms" className="transition-colors hover:text-white">Terms</Link>
              <CookieSettingsButton className="transition-colors hover:text-white" />
              <a href="#main" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                Back to top <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
