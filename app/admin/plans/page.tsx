'use client'

import { useCallback, useEffect, useState } from 'react'
import { EyeOff, Loader2, Pencil, Plus, Star, Trash2, X } from 'lucide-react'
import { adminApi } from '@/lib/adminApi'
import type { TrainingPlan } from '@/lib/api'
import { PHOTOS } from '@/lib/site'

interface Draft {
  title: string
  description: string
  price: string
  features: string
  order: string
  popular: boolean
  published: boolean
}

const EMPTY: Draft = { title: '', description: '', price: '', features: '', order: '0', popular: false, published: true }

const draftFrom = (p: TrainingPlan): Draft => ({
  title: p.title,
  description: p.description,
  price: p.price,
  features: p.features.join('\n'),
  order: String(p.order),
  popular: p.popular,
  published: p.published,
})

/**
 * Fitness packages shown on the Fitness page under "Training plans".
 * While none are published, that section shows the ways to train with
 * "price on request" instead.
 */
export default function PlansAdmin() {
  const [items, setItems] = useState<TrainingPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<TrainingPlan | 'new' | null>(null)

  // Reloads keep the current list on screen; only the first load shows the spinner.
  const load = useCallback(() => {
    adminApi.plans().then(setItems).catch((e) => alert(e.message)).finally(() => setLoading(false))
  }, [])
  useEffect(load, [load])

  const remove = async (p: TrainingPlan) => {
    if (!confirm(`Delete “${p.title}”?`)) return
    await adminApi.deletePlan(p.id).catch((e) => alert(e.message))
    load()
  }

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Training plans</h1>
          <p className="text-stone-500">Fitness packages and prices on the Fitness page. Visitors enquire about them on WhatsApp.</p>
        </div>
        <button onClick={() => setEditing('new')} className="btn-adventure inline-flex shrink-0 items-center gap-2 px-4">
          <Plus className="h-4 w-4" /> <span className="hidden sm:inline">New plan</span><span className="sm:hidden">New</span>
        </button>
      </div>

      {loading && items.length === 0 ? (
        <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-accent-500" /></div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No plans yet. Until you add one, the Fitness page lists the ways to train with “price on request”.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.id} className="flex flex-col rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {p.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2.5 py-1 text-xs font-semibold text-accent-700">
                    <Star className="h-3 w-3" /> Most popular
                  </span>
                )}
                {!p.published && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-stone-900/80 px-2.5 py-1 text-xs font-semibold text-white">
                    <EyeOff className="h-3 w-3" /> Hidden
                  </span>
                )}
              </div>
              <p className="font-bold leading-snug">{p.title}</p>
              <p className="mt-1 text-sm font-semibold text-accent-600">{p.price}</p>
              <p className="mt-2 line-clamp-2 flex-1 text-sm text-stone-500">{p.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setEditing(p)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-200 py-2 text-sm font-semibold hover:bg-stone-50">
                  <Pencil className="h-4 w-4" /> Edit
                </button>
                <button onClick={() => remove(p)} className="rounded-xl border border-stone-200 px-3 text-stone-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${p.title}`}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <PlanForm
          plan={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function PlanForm({ plan, onClose, onSaved }: { plan: TrainingPlan | null; onClose: () => void; onSaved: () => void }) {
  const [d, setD] = useState<Draft>(plan ? draftFrom(plan) : EMPTY)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD((x) => ({ ...x, [k]: e.target.value }))

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    const features = d.features.split('\n').map((f) => f.trim()).filter(Boolean)
    if (features.length === 0) return setError('Add at least one “what’s included” line.')
    setBusy(true)
    setError('')
    const form = new FormData()
    form.append('title', d.title.trim())
    form.append('description', d.description.trim())
    form.append('price', d.price.trim())
    form.append('features', JSON.stringify(features))
    form.append('order', d.order || '0')
    form.append('popular', String(d.popular))
    form.append('published', String(d.published))
    // The API needs a picture for each plan; the site doesn't show it, so new plans use the fitness photo.
    if (!plan) form.append('imageUrl', PHOTOS.hiit)
    try {
      await adminApi.savePlan(plan?.id ?? null, form)
      onSaved()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save')
      setBusy(false)
    }
  }

  const label = 'mb-1.5 block text-sm font-medium text-stone-700'

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <form
        onSubmit={save}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl animate-[sheet-in_200ms_ease-out]"
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg font-bold">{plan ? 'Edit plan' : 'New plan'}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-stone-100" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          <div><label className={label} htmlFor="p-title">Name</label><input id="p-title" required maxLength={200} value={d.title} onChange={set('title')} className="field" placeholder="e.g. Monthly personal training" /></div>
          <div><label className={label} htmlFor="p-price">Price</label><input id="p-price" required maxLength={100} value={d.price} onChange={set('price')} className="field" placeholder="e.g. KES 12,000 / month" /></div>
          <div><label className={label} htmlFor="p-desc">Short description</label><textarea id="p-desc" required rows={3} maxLength={5000} value={d.description} onChange={set('description')} className="field" /></div>
          <div>
            <label className={label} htmlFor="p-feat">What’s included <span className="font-normal text-stone-400">(one per line)</span></label>
            <textarea id="p-feat" rows={5} value={d.features} onChange={set('features')} className="field" placeholder={'12 coached sessions\nProgress tracking'} />
          </div>
          <div><label className={label} htmlFor="p-order">Position <span className="font-normal text-stone-400">(lower shows first)</span></label><input id="p-order" type="number" value={d.order} onChange={set('order')} className="field" /></div>
          <label className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
            <span className="text-sm font-medium">Mark as “Most popular”</span>
            <input type="checkbox" checked={d.popular} onChange={(e) => setD((x) => ({ ...x, popular: e.target.checked }))} className="h-5 w-5 accent-[#f15a24]" />
          </label>
          <label className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
            <span className="text-sm font-medium">Visible on the website</span>
            <input type="checkbox" checked={d.published} onChange={(e) => setD((x) => ({ ...x, published: e.target.checked }))} className="h-5 w-5 accent-[#f15a24]" />
          </label>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        </div>

        <div className="flex gap-3 border-t px-5 py-4">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-stone-200 py-3 font-semibold hover:bg-stone-50">Cancel</button>
          <button type="submit" disabled={busy} className="btn-adventure inline-flex flex-1 items-center justify-center gap-2 disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save
          </button>
        </div>
      </form>
    </div>
  )
}
