import { Store } from '@tanstack/store'
import type { CartItem, Kitchen, MenuItem } from '@/lib/types'

interface CartState {
  items: CartItem[]
}

// Create store with guaranteed initial state
export const cartStore = new Store<CartState>({
  items: [],
})

// Load from localStorage on init
const loadCart = () => {
  const saved = localStorage.getItem('cart-storage')
  if (saved) {
    try {
      const data = JSON.parse(saved)
      // Validate that data has items array
      if (data && Array.isArray(data.items)) {
        cartStore.setState(() => data)
      } else {
        console.warn('Invalid cart data in localStorage, resetting cart')
        cartStore.setState(() => ({ items: [] }))
      }
    } catch (e) {
      console.error('Failed to load cart:', e)
      cartStore.setState(() => ({ items: [] }))
    }
  }
}

// Save to localStorage on change
cartStore.subscribe(() => {
  localStorage.setItem('cart-storage', JSON.stringify(cartStore.state))
})

loadCart()

// Actions
export const cartActions = {
  addItem: (item: MenuItem, kitchen: Kitchen) => {
    cartStore.setState((state) => {
      // Ensure items array exists
      const items = state?.items ?? []
      const existingItem = items.find((i) => i.id === item.id)

      if (existingItem) {
        return {
          items: items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        }
      }

      return {
        items: [...items, { ...item, quantity: 1, kitchenName: kitchen.name }],
      }
    })
  },

  removeItem: (itemId: string) => {
    cartStore.setState((state) => ({
      items: (state?.items ?? []).filter((i) => i.id !== itemId),
    }))
  },

  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      cartActions.removeItem(itemId)
      return
    }

    cartStore.setState((state) => ({
      items: (state?.items ?? []).map((i) =>
        i.id === itemId ? { ...i, quantity: Math.min(quantity, 99) } : i,
      ),
    }))
  },

  clearCart: () => {
    cartStore.setState(() => ({ items: [] }))
  },

  getTotal: () => {
    return (cartStore.state?.items ?? []).reduce(
      (acc, i) => acc + i.price * i.quantity,
      0,
    )
  },
}
