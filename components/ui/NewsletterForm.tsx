'use client'

import { useState } from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'
import { api } from '@/lib/api'

/** Footer newsletter sign-up — saved to Source of Adventure's own subscriber list. */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('sending')
    try {
      await api.subscribe(email.trim())
      setState('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not subscribe right now.')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="flex items-center gap-2 font-semibold text-emerald-400">
        <CheckCircle className="h-5 w-5" /> You’re subscribed — see you out there!
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          className="min-h-[3.25rem] w-full flex-1 border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/70 transition-colors focus:border-accent-500 focus:bg-white/10 focus:outline-none"
        />
        <button type="submit" disabled={state === 'sending'} className="btn btn-primary shrink-0">
          {state === 'sending' && <Loader2 className="animate-spin" />}
          Subscribe
        </button>
      </div>
      {state === 'error' && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}
    </form>
  )
}
