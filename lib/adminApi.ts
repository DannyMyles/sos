'use client'

import type { Adventure, Product, ProductCategory } from './api'

/** Browser-side calls for the sign-in and adventure screens (through /admin-api — see app/admin-api). */
export interface AdminAdventure extends Adventure {
  published: boolean
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface AdminOrder {
  id: number
  orderNumber: string
  customerName: string
  customerEmail: string | null
  customerPhone: string
  shippingAddress: string
  notes: string | null
  status: OrderStatus
  paymentStatus: 'unpaid' | 'paid'
  total: number
  createdAt: string
  items: { id: number; productId: number; name: string; price: number; quantity: number; size: string | null; color: string | null }[]
}

export class NotSignedIn extends Error {}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !(init.body instanceof FormData)) headers.set('content-type', 'application/json')
  const res = await fetch(`/admin-api/${path}`, { cache: 'no-store', ...init, headers })
  if (res.status === 401) {
    window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname)}`
    throw new NotSignedIn('Please sign in')
  }
  if (res.status === 204) return undefined as T
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data as T
}

export const adminApi = {
  me: () => call<{ user: { name: string; email: string } }>('me'),
  login: (email: string, password: string) =>
    fetch('/admin-api/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(async (r) => {
      const data = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(data.error || 'Sign-in failed')
      return data
    }),
  logout: () => fetch('/admin-api/logout', { method: 'POST' }),

  adventures: () => call<{ events: AdminAdventure[] }>('events?all=true').then((r) => r.events),
  saveAdventure: (id: number | null, form: FormData) =>
    call<{ event: AdminAdventure }>(id ? `events/${id}` : 'events', { method: id ? 'PUT' : 'POST', body: form }).then((r) => r.event),
  deleteAdventure: (id: number) => call(`events/${id}`, { method: 'DELETE' }),

  products: () => call<Product[]>('products'),
  saveProduct: (id: number | null, form: FormData) =>
    call<Product>(id ? `products/${id}` : 'products', { method: id ? 'PUT' : 'POST', body: form }),
  deleteProduct: (id: number) => call(`products/${id}`, { method: 'DELETE' }),
  categories: () => call<(ProductCategory & { productCount: number })[]>('categories'),
  createCategory: (name: string) => call<ProductCategory>('categories', { method: 'POST', body: JSON.stringify({ name }) }),

  orders: () => call<AdminOrder[]>('orders'),
  updateOrder: (id: number, patch: { status?: OrderStatus; paymentStatus?: 'unpaid' | 'paid' }) =>
    call<AdminOrder>(`orders/${id}/status`, { method: 'PATCH', body: JSON.stringify(patch) }),
}

/** Kenyan numbers typed as 07… become 2547… for wa.me links. */
export function waNumber(phone: string) {
  const d = phone.replace(/\D/g, '')
  return d.startsWith('0') && d.length === 10 ? `254${d.slice(1)}` : d
}
