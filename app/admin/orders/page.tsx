'use client'

import { useCallback, useEffect, useState } from 'react'
import { Loader2, MapPin, Package } from 'lucide-react'
import { AdminOrder, OrderStatus, adminApi, waNumber } from '@/lib/adminApi'
import { formatKES } from '@/lib/api'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

const STATUSES: OrderStatus[] = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
const TONE: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-violet-100 text-violet-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-stone-200 text-stone-600',
}

/** Shop orders: confirm on WhatsApp, then move them through to delivered and mark paid. */
export default function OrdersAdmin() {
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const [saving, setSaving] = useState<number | null>(null)

  const load = useCallback(() => {
    adminApi.orders().then(setOrders).catch((e) => alert(e.message)).finally(() => setLoading(false))
  }, [])
  useEffect(load, [load])

  const update = async (o: AdminOrder, patch: Parameters<typeof adminApi.updateOrder>[1]) => {
    setSaving(o.id)
    try {
      const updated = await adminApi.updateOrder(o.id, patch)
      setOrders((os) => os.map((x) => (x.id === o.id ? updated : x)))
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Could not update')
    } finally {
      setSaving(null)
    }
  }

  const shown = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold md:text-3xl">Orders</h1>
        <p className="text-stone-500">Shop orders. Confirm each one with the customer on WhatsApp, then update it here.</p>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {(['all', ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium capitalize ${filter === s ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50'}`}
          >
            {s} {s !== 'all' && <span className="opacity-60">{orders.filter((o) => o.status === s).length}</span>}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-accent-500" /></div>
      ) : shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          <Package className="mx-auto mb-2 h-8 w-8 text-stone-300" />
          {orders.length === 0 ? 'No orders yet.' : 'No orders with this status.'}
        </div>
      ) : (
        <ul className="space-y-4">
          {shown.map((o) => (
            <li key={o.id} className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-semibold text-stone-500">{o.orderNumber}</p>
                  <p className="mt-0.5 text-lg font-bold">{o.customerName}</p>
                  <p className="text-sm text-stone-500">
                    {new Date(o.createdAt).toLocaleString('en-KE', { timeZone: 'Africa/Nairobi', dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">{formatKES(o.total)}</p>
                  <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${TONE[o.status]}`}>{o.status}</span>
                  <span className={`ml-1.5 mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${o.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-50 text-red-700'}`}>
                    {o.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                  </span>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-stone-100 rounded-xl bg-stone-50 px-4 text-sm">
                {o.items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-3 py-2">
                    <span>
                      {i.quantity} × {i.name}
                      {(i.size || i.color) && <span className="text-stone-500"> ({[i.color, i.size].filter(Boolean).join(', ')})</span>}
                    </span>
                    <span className="shrink-0 font-semibold">{formatKES(i.price * i.quantity)}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 flex items-start gap-1.5 text-sm text-stone-600"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" /> {o.shippingAddress}</p>
              {o.notes && <p className="mt-1 text-sm text-stone-500">Note: {o.notes}</p>}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={`https://wa.me/${waNumber(o.customerPhone)}?text=${encodeURIComponent(`Hi ${o.customerName}, this is Source of Adventure about your order ${o.orderNumber}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="h-4 w-4" /> {o.customerPhone}
                </a>
                <select
                  value={o.status}
                  disabled={saving === o.id}
                  onChange={(e) => update(o, { status: e.target.value as OrderStatus })}
                  className="rounded-xl border border-stone-200 px-3 py-2 text-sm capitalize"
                  aria-label={`Status of ${o.orderNumber}`}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button
                  disabled={saving === o.id}
                  onClick={() => update(o, { paymentStatus: o.paymentStatus === 'paid' ? 'unpaid' : 'paid' })}
                  className="rounded-xl border border-stone-200 px-3 py-2 text-sm font-semibold hover:bg-stone-50 disabled:opacity-60"
                >
                  {o.paymentStatus === 'paid' ? 'Mark unpaid' : 'Mark paid'}
                </button>
                {saving === o.id && <Loader2 className="h-4 w-4 animate-spin text-stone-400" />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
