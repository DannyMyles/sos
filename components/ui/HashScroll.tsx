'use client'

import { useEffect } from 'react'

/**
 * Keeps a #section link aligned while content above it finishes loading
 * (e.g. /adventures#places, where the trip list shrinks from skeletons to the
 * real cards). Stops as soon as the visitor scrolls, clicks or types, or after a few seconds.
 */
export default function HashScroll() {
  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    if (!target) return
    const observer = new ResizeObserver(() => target.scrollIntoView({ block: 'start' }))
    observer.observe(document.body)
    const stop = () => {
      observer.disconnect()
      window.clearTimeout(timer)
      for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) window.removeEventListener(e, stop)
    }
    const timer = window.setTimeout(stop, 4000)
    for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) window.addEventListener(e, stop, { passive: true })
    return stop
  }, [])
  return null
}
