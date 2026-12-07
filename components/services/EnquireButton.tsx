'use client'

import { useState } from 'react'
import type { Service } from '@/lib/api'
import ServiceEnquiryModal from './ServiceEnquiryModal'

/** Opens the booking / enquiry form for a service from Admin → Activities & classes. */
export default function EnquireButton({ service, className = 'btn btn-dark', children }: { service: Service; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  if (!service.available) {
    return <span className="chip self-start bg-stone-100 text-stone-500">Currently unavailable</span>
  }
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && <ServiceEnquiryModal service={service} onClose={() => setOpen(false)} />}
    </>
  )
}
