'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Loader2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { api, formatKES, type OrderResult } from '@/lib/api'
import { cartCount, cartSubtotal, useCart } from '@/lib/cart'
import { useSite } from '@/components/site/SiteProvider'
import { waLink } from '@/lib/site'
import {
  PHONE_REGEX,
  cancelWhatsAppTab,
  loadContactDetails,
  reserveWhatsAppTab,
  saveContactDetails,
  sendToWhatsApp,
} from '@/lib/whatsappHandoff'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import ProductImage from './ProductImage'

/**
 * Cart + checkout. The order is saved (server-priced), the cart is cleared,
 * and WhatsApp opens with the order summary so we can confirm stock,
 * delivery and payment with the customer.
 */
export default function CartView() {
  const site = useSite()
  const { lines, hydrated, setQuantity, remove, clear } = useCart()
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', notes: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState<{ result: OrderResult; opened: boolean; url: string } | null>(null)

  // Prefill details remembered from an earlier booking/order (only if cookies were accepted).
  useEffect(() => {
    const saved = loadContactDetails()
    if (saved.name || saved.phone || saved.address) {
      setForm((f) => ({ ...f, name: saved.name ?? '', phone: saved.phone ?? '', email: saved.email ?? '', address: saved.address ?? '' }))
    }
  }, [])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!PHONE_REGEX.test(form.phone.trim())) return setError('Enter a valid phone number, e.g. 0712 345 678.')
    setError('')
    setBusy(true)
    const tab = reserveWhatsAppTab()
    try {
      const result = await api.placeOrder({
        customerName: form.name.trim(),
        customerPhone: form.phone.trim(),
        customerEmail: form.email.trim() || undefined,
        shippingAddress: form.address.trim(),
        notes: form.notes.trim() || undefined,
        items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity, size: l.size, color: l.color })),
      })
      saveContactDetails({ name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), address: form.address.trim() })
      const url =
        result.whatsapp?.url ??
        waLink(site, `Hi ${site.name}! I just placed order ${result.order.orderNumber} (${formatKES(result.order.total)}).`)
      const opened = sendToWhatsApp(tab, url)
      clear()
      setDone({ result, opened, url })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      cancelWhatsAppTab(tab)
      setError(err instanceof Error ? err.message : 'Could not place your order. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="enter-up mx-auto max-w-xl border border-stone-200 bg-white p-8 text-center md:p-12">
        <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
        <h1 className="headline headline-md mt-5 text-stone-900">Order sent</h1>
        <p className="mt-3 text-stone-600">
          Your order number is <strong className="text-stone-900">{done.result.order.orderNumber}</strong>. Send us the WhatsApp
          message so we can confirm stock, delivery and payment.
        </p>
        <p className="mt-2 font-display text-2xl font-semibold">{formatKES(done.result.order.total)}</p>
        <a href={done.url} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-8 w-full">
          <WhatsAppIcon /> {done.opened ? 'Open WhatsApp again' : 'Send on WhatsApp'}
        </a>
        <Link href="/shop" className="btn btn-outline mt-3 w-full">Keep shopping</Link>
      </div>
    )
  }

  if (!hydrated) {
    return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-accent-500" /></div>
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl border border-stone-200 bg-white p-10 text-center md:p-14">
        <ShoppingBag className="mx-auto h-10 w-10 text-stone-300" />
        <h1 className="headline headline-md mt-5 text-stone-900">Your cart is empty</h1>
        <p className="mt-3 text-stone-500">Find something for your next adventure.</p>
        <Link href="/shop" className="btn btn-primary mt-8">
          Go to the shop <ArrowRight className="arrow" />
        </Link>
      </div>
    )
  }

  const subtotal = cartSubtotal(lines)

  return (
    <>
      <h1 className="display display-md text-stone-900">
        Your cart <span className="text-accent-500">({cartCount(lines)})</span>
      </h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Items */}
        <ul className="divide-y divide-stone-200 border-y border-stone-200 lg:col-span-7">
          {lines.map((l) => (
            <li key={`${l.productId}-${l.size}-${l.color}`} className="flex gap-4 py-5 sm:gap-6">
              <Link href={`/shop/${l.slug}`} className="h-24 w-20 shrink-0 overflow-hidden bg-stone-100 sm:h-32 sm:w-28">
                <ProductImage src={l.image} alt={l.name} className="h-full w-full object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/shop/${l.slug}`} className="font-display text-lg font-semibold uppercase leading-tight text-stone-900 hover:text-accent-600">
                      {l.name}
                    </Link>
                    <p className="mt-1 text-sm text-stone-500">{[l.color, l.size && `Size ${l.size}`].filter(Boolean).join(' · ')}</p>
                  </div>
                  <p className="shrink-0 font-display text-lg font-semibold">{formatKES(l.price * l.quantity)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center border border-stone-300 bg-white">
                    <button onClick={() => setQuantity(l, l.quantity - 1)} className="p-3 text-stone-600 hover:bg-stone-100" aria-label={`Fewer ${l.name}`}>
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{l.quantity}</span>
                    <button onClick={() => setQuantity(l, l.quantity + 1)} className="p-3 text-stone-600 hover:bg-stone-100" aria-label={`More ${l.name}`}>
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button onClick={() => remove(l)} className="-mr-2 inline-flex items-center gap-1.5 px-2 py-2.5 text-sm text-stone-500 hover:text-red-600">
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Checkout */}
        <form onSubmit={submit} className="h-fit border border-stone-200 bg-white p-6 md:p-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold uppercase text-stone-900">Checkout</h2>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-stone-700">Full name</label>
              <input id="c-name" required maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} className="field" />
            </div>
            <div>
              <label htmlFor="c-phone" className="mb-1.5 block text-sm font-semibold text-stone-700">Phone (WhatsApp)</label>
              <input id="c-phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className="field" placeholder="0712 345 678" />
            </div>
            <div>
              <label htmlFor="c-addr" className="mb-1.5 block text-sm font-semibold text-stone-700">Delivery location</label>
              <input id="c-addr" required maxLength={500} autoComplete="street-address" value={form.address} onChange={set('address')} className="field" placeholder="Area, town or pickup point" />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-stone-700">Email <span className="font-normal text-stone-500">(optional, for a receipt)</span></label>
              <input id="c-email" type="email" maxLength={255} autoComplete="email" value={form.email} onChange={set('email')} className="field" />
            </div>
            <div>
              <label htmlFor="c-notes" className="mb-1.5 block text-sm font-semibold text-stone-700">Note <span className="font-normal text-stone-500">(optional)</span></label>
              <textarea id="c-notes" rows={2} maxLength={500} value={form.notes} onChange={set('notes')} className="field" />
            </div>
          </div>

          <dl className="mt-6 space-y-2 border-t border-stone-200 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-stone-500">Subtotal</dt><dd className="font-semibold">{formatKES(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone-500">Delivery</dt><dd className="text-stone-500">Agreed on WhatsApp</dd></div>
            <div className="flex justify-between border-t border-stone-200 pt-3 font-display text-xl font-semibold"><dt>Total</dt><dd>{formatKES(subtotal)}</dd></div>
          </dl>

          {error && <p role="alert" className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={busy} className="btn btn-whatsapp mt-6 w-full disabled:opacity-60">
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <WhatsAppIcon />} Place order on WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-stone-500">No payment now. We confirm your order and payment on WhatsApp.</p>
        </form>
      </div>
    </>
  )
}
