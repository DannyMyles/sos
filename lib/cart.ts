'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from './api'

export interface CartLine {
  productId: number
  slug: string
  name: string
  price: number
  image: string
  size?: string
  color?: string
  quantity: number
}

interface CartState {
  lines: CartLine[]
  /** False until the saved cart has been read from this device (avoids SSR mismatch). */
  hydrated: boolean
  setHydrated: () => void
  add: (product: Product, quantity?: number, size?: string, color?: string) => void
  setQuantity: (line: CartLine, quantity: number) => void
  remove: (line: CartLine) => void
  clear: () => void
}

const same = (a: CartLine, id: number, size?: string, color?: string) => a.productId === id && a.size === size && a.color === color

/** Image for the chosen colour, if the product has one tagged with it. */
export function imageFor(product: Product, color?: string) {
  return (color && product.imageDetails.find((i) => i.color === color)?.url) || product.images[0] || ''
}

/**
 * The shopping cart, kept on this device (localStorage key `soa-cart`).
 * Prices here are for display only: the server prices every order itself.
 */
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      add: (product, quantity = 1, size, color) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, product.id, size, color))
          if (existing) {
            return { lines: s.lines.map((l) => (l === existing ? { ...l, quantity: Math.min(50, l.quantity + quantity) } : l)) }
          }
          const line: CartLine = {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: imageFor(product, color),
            size,
            color,
            quantity,
          }
          return { lines: [...s.lines, line] }
        }),
      setQuantity: (line, quantity) =>
        set((s) => ({
          lines:
            quantity <= 0
              ? s.lines.filter((l) => !same(l, line.productId, line.size, line.color))
              : s.lines.map((l) => (same(l, line.productId, line.size, line.color) ? { ...l, quantity: Math.min(50, quantity) } : l)),
        })),
      remove: (line) => set((s) => ({ lines: s.lines.filter((l) => !same(l, line.productId, line.size, line.color)) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: 'soa-cart',
      partialize: (s) => ({ lines: s.lines }),
      // Runs while the store is being created, so use the action rather than `useCart`.
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
)

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0)
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.price * l.quantity, 0)
