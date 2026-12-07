'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useAdventures } from '@/components/adventures/AdventureBrowser'
import { useSite } from '@/components/site/SiteProvider'
import { waLink } from '@/lib/site'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Footer call-to-action buttons. With trips on the calendar they lead to
 * booking; with none scheduled they offer what can be booked any day
 * (a private trip or an activity) instead of an empty list.
 */
export default function FooterCta() {
  const site = useSite()
  const { adventures, loading } = useAdventures()
  if (loading || adventures.length > 0) {
    return (
      <>
        <Link href="/adventures" className="btn btn-dark">
          Book an adventure <ArrowRight className="arrow" />
        </Link>
        <Link href="/corporate" className="btn btn-outline-light">Plan a group trip</Link>
      </>
    )
  }
  return (
    <>
      <a
        href={waLink(site, `Hi ${site.name}! I’d like to plan a private adventure for my group.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-dark"
      >
        <WhatsAppIcon /> Plan a private trip
      </a>
      <Link href="/activities" className="btn btn-outline-light">Explore activities</Link>
    </>
  )
}
