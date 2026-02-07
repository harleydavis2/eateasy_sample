import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Kitchen, MenuItem } from '@/lib/types'

interface CartState {
  items: CartItem[]
  addItem: (item: MenuItem, kitchen: Kitchen) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, kitchen) => {
        const currentItems = get().items
        const existingItem = currentItems.find((i) => i.id === item.id)

        if (existingItem) {
          set({
            items: currentItems.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
            ),
          })
        } else {
          set({
            items: [
              ...currentItems,
              { ...item, quantity: 1, kitchenName: kitchen.name },
            ],
          })
        }
      },
      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== itemId),
        }))
      },
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.min(quantity, 99) } : i,
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce((acc, i) => acc + i.price * i.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
    },
  ),
)
