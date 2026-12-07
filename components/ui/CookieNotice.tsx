'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Cookie } from 'lucide-react'
import { OPEN_CONSENT_EVENT, getConsent, setConsent, type Consent } from '@/lib/consent'

/**
 * Cookie banner with Accept / Reject. The site has no tracking or advertising
 * cookies; the choice controls whether booking details are remembered on the
 * device. It shows until the visitor chooses, and the footer's
 * "Cookie settings" link opens it again.
 */
export default function CookieNotice() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const id = getConsent() ? undefined : window.setTimeout(() => setShow(true), 1000)
    const reopen = () => setShow(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
    }
  }, [])

  const choose = (value: Consent) => {
    setConsent(value)
    setShow(false)
  }

  if (!show || pathname.startsWith('/admin')) return null
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookies"
      className="enter-up fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-stone-950/95 px-4 py-3 text-white shadow-2xl shadow-stone-950/50 backdrop-blur sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:border sm:p-4"
    >
      <div className="flex items-center gap-3">
        <Cookie className="hidden h-5 w-5 shrink-0 text-accent-500 sm:block" aria-hidden />
        <p className="flex-1 text-[13px] leading-snug text-white/80 sm:text-sm">
          No tracking cookies. Remember your booking details on this device?{' '}
          <Link href="/cookies" className="font-semibold text-white underline underline-offset-2 hover:text-accent-400">
            Details
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => choose('rejected')} className="btn btn-outline-light btn-sm !px-3 !py-2">
            Reject
          </button>
          <button onClick={() => choose('accepted')} className="btn btn-primary btn-sm !px-3 !py-2">
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
