import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Clock,
  Flame,
  Search,
  ShoppingBag,
  Utensils,
} from 'lucide-react'
import { useState } from 'react'
import { FoodTypeLogo } from '@/components/food-type-logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/format'
import type { MenuItem } from '@/lib/types'
import { useStore } from '@tanstack/react-store'
import { cartStore, cartActions } from '@/store/cartStore'

export const Route = createFileRoute('/ordering/kitchen/$kitchenId')({
  component: KitchenMenuPage,
})

function KitchenMenuPage() {
  const { kitchenId } = Route.useParams()
  const cartItems = useStore(cartStore, (state) => state.items) ?? []

  // Mock Data
  const kitchen = {
    id: kitchenId,
    name: 'The Spice Garden',
    time: '25-30 min',
    cuisines: ['North Indian', 'Chinese', 'Biryani'],
    location: '2nd Floor, Food Court',
    description:
      'Authentic flavors from the heart of India, served with love and passion.',
    isVeg: false,
    foodCourtId: '12345',
  }

  const sections: { id: string; title: string; items: MenuItem[] }[] = [
    {
      id: 'recommended',
      title: 'Recommended',
      items: [
        {
          id: '1',
          name: 'Butter Chicken',
          price: 340,
          description: 'Creamy tomato gravy with tender chicken pieces',
          type: 'NON_VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
        {
          id: '2',
          name: 'Paneer Tikka Masala',
          price: 290,
          description: 'Grilled paneer cubes in spicy gravy',
          type: 'VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
        {
          id: '230',
          name: 'Egg Curry',
          price: 300,
          description: 'Spicy egg curry with potatoes',
          type: 'EGG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
      ],
    },
    {
      id: 'starters',
      title: 'Starters',
      items: [
        {
          id: '3',
          name: 'Chicken 65',
          price: 260,
          description: 'Spicy deep fried chicken chunks',
          type: 'NON_VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
        {
          id: '4',
          name: 'Veg Manchurian',
          price: 220,
          description: 'Indo-Chinese favorite',
          type: 'VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
      ],
    },
    {
      id: 'breads',
      title: 'Breads',
      items: [
        {
          id: '5',
          name: 'Butter Naan',
          price: 45,
          description: 'Soft leavened bread with butter',
          type: 'VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
        {
          id: '6',
          name: 'Garlic Naan',
          price: 55,
          description: 'Naan topped with minced garlic',
          type: 'VEG',
          kitchenId: kitchen.id,
          isAvailable: true,
        },
      ],
    },
  ]

  const [activeCategory, setActiveCategory] = useState(sections[0].id)

  const handleAdd = (item: MenuItem) => {
    cartActions.addItem(item, {
      id: kitchen.id,
      foodCourtId: kitchen.foodCourtId,
      isOpen: true,
      name: kitchen.name,
    })
  }

  return (
    <div className="min-h-screen w-full container">
      {/* Fixed Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95">
        <div className="max-w-3xl mx-auto flex h-14 items-center px-4">
          <Link to="/ordering" className="-ml-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="size-5" />
              <span className="sr-only">Back to ordering</span>
            </Button>
          </Link>
          <div className="flex-1 text-center">
            <span className="font-semibold text-sm truncate">
              {kitchen.name}
            </span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto">
        {/* Kitchen Header Card */}
        <Card className="border-x-0 border-t-0 rounded-none">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2 flex-1">
                <h1 className="text-2xl font-bold tracking-tight">
                  {kitchen.name}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {kitchen.cuisines.join(' • ')}
                </p>
                <p className="text-xs text-muted-foreground">
                  {kitchen.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-muted-foreground" />
                <span>{kitchen.time}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="px-4 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search for dishes..." className="pl-9" />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="sticky top-14 z-40 border-b bg-background/95 backdrop-blur">
          <div className="max-w-3xl mx-auto overflow-x-auto">
            <div className="flex gap-1 px-4 py-2">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeCategory === section.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveCategory(section.id)}
                  className="whitespace-nowrap"
                >
                  {section.title}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        <div className="px-4 py-6 space-y-8">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold">{section.title}</h2>
                <Badge variant="secondary" className="text-xs">
                  {section.items.length}
                </Badge>
              </div>

              <div className="space-y-3">
                {section.items.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="flex-1 space-y-2">
                          {/* Item Header */}
                          <div className="flex items-start gap-2">
                            <FoodTypeLogo type={item.type} />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold">{item.name}</h3>
                              </div>
                            </div>
                          </div>

                          {/* Price */}
                          <p className="text-sm font-semibold">
                            {formatCurrency(item.price)}
                          </p>

                          {/* Description */}
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        {/* Image and Add Button */}
                        <div className="relative shrink-0">
                          <div className="size-24 rounded-lg bg-muted flex items-center justify-center">
                            {item.type === 'VEG' || item.type === 'VEGAN' ? (
                              <Utensils className="size-8 text-muted-foreground" />
                            ) : (
                              <Flame className="size-8 text-muted-foreground" />
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleAdd(item)}
                            className="absolute -bottom-2 left-1/2 -translate-x-1/2 shadow-lg"
                          >
                            Add
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {section.id !== sections[sections.length - 1].id && (
                <Separator className="my-6" />
              )}
            </section>
          ))}
        </div>
      </main>

      {/* Floating Cart Button */}
      {cartItems?.length > 0 && (
        <div className="fixed bottom-6 left-4 right-4 max-w-3xl mx-auto z-50">
          <Link to="/ordering/cart">
            <Button size="lg" className="w-full h-14 shadow-2xl">
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-xs opacity-80">
                    {cartItems.length} ITEMS
                  </span>
                  <span className="text-base font-semibold">
                    {formatCurrency(cartActions.getTotal() + 40)}
                    <span className="ml-1 text-xs font-normal opacity-70">
                      + GST
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">View Cart</span>
                  <ShoppingBag className="size-5" />
                </div>
              </div>
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
