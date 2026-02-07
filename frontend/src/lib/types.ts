export type FoodType = 'VEG' | 'NON_VEG' | 'EGG' | 'VEGAN'

export interface Kitchen {
  id: string
  name: string
  foodCourtId: string
  isOpen: boolean
  image?: string
}

export interface MenuItem {
  id: string
  kitchenId: string
  name: string
  description: string
  price: number
  images?: string[]
  isAvailable: boolean
  category?: string
  type: FoodType
}

export interface CartItem extends MenuItem {
  quantity: number
  kitchenName: string // denormalized for display
}

export interface Order {
  id: string
  kitchenId: string
  items: CartItem[]
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
  totalAmount: number
  createdAt: string
}
