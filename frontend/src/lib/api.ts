import type { Kitchen, MenuItem } from './types'

// Mock Data
const MOCK_KITCHENS: Kitchen[] = [
  {
    id: 'k1',
    name: 'Burger King',
    foodCourtId: 'fc1',
    isOpen: true,
    image: 'https://via.placeholder.com/150',
  },
  {
    id: 'k2',
    name: 'Pizza Hut',
    foodCourtId: 'fc1',
    isOpen: true,
    image: 'https://via.placeholder.com/150',
  },
  {
    id: 'k3',
    name: 'Subway',
    foodCourtId: 'fc2',
    isOpen: true,
    image: 'https://via.placeholder.com/150',
  },
]

const MOCK_MENU: MenuItem[] = [
  {
    id: 'm1',
    kitchenId: 'k1',
    name: 'Whopper',
    description: 'Flame grilled beef burger',
    price: 199,
    isAvailable: true,
    category: 'Burgers',
    images: [
      'https://placehold.co/600x400',
      'https://placehold.co/600x400/orange/white',
    ],
  },
  {
    id: 'm2',
    kitchenId: 'k1',
    name: 'Fries',
    description: 'Crispy salted fries',
    price: 99,
    isAvailable: true,
    category: 'Sides',
    images: [],
  },
  {
    id: 'm3',
    kitchenId: 'k2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni',
    price: 399,
    isAvailable: true,
    category: 'Pizza',
    images: ['https://placehold.co/600x400/orange/white'],
  },
]

export async function fetchKitchens(foodCourtId: string): Promise<Kitchen[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate latency
  return MOCK_KITCHENS.filter((k) => k.foodCourtId === foodCourtId)
}

export async function fetchMenu(kitchenId: string): Promise<MenuItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return MOCK_MENU.filter((m) => m.kitchenId === kitchenId)
}
