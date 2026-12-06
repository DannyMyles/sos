'use client'

import { useSearchParams } from 'next/navigation'
import AdventureBrowser from './AdventureBrowser'

/** Adventures page browser that starts filtered on ?type= (links from the home page's adventure types). */
export default function AdventureBrowserFromUrl() {
  const type = useSearchParams().get('type') ?? undefined
  return <AdventureBrowser key={type ?? 'all'} filters featured fallbackPrivateTrip={false} initialCategory={type} />
}
