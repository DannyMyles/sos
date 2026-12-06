'use client'

import { usePathname } from 'next/navigation'
import { whatsappLink } from '@/lib/contact'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

/**
 * Floating WhatsApp chat widget on every public page (not the admin area):
 * the round green WhatsApp button, with a "Chat with us" label that slides
 * out on hover or keyboard focus.
 */
export default function WhatsAppButton() {
  if (usePathname().startsWith('/admin')) return null
  return (
    <a
      href={whatsappLink('Hi Source of Adventure! I have a question about your adventures.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-float group fixed bottom-5 right-5 z-50 flex items-center gap-3 focus:outline-none md:bottom-7 md:right-7"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-800 opacity-0 shadow-lg shadow-stone-900/15 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/30 transition-transform duration-300 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-green-300">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  )
}
