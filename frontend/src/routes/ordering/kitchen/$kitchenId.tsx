import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Clock,
  Flame, // Generic food icon
  Info,
  Search,
  ShoppingBag,
  Star,
  Utensils,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'

export const Route = createFileRoute('/ordering/kitchen/$kitchenId')({
  component: KitchenMenuPage,
})

function KitchenMenuPage() {
  const { kitchenId } = Route.useParams()
  const [cartCount, setCartCount] = useState(2) // Mock initial cart count

  // Mock Data
  const kitchen = {
    id: kitchenId,
    name: 'The Spice Garden',
    rating: 4.5,
    ratingCount: '1.2k',
    time: '25-30 min',
    cuisines: ['North Indian', 'Chinese', 'Biryani'],
    location: '2nd Floor, Food Court',
    description:
      'Authentic flavors from the heart of India, served with love and passion.',
    isVeg: false,
  }

  const sections = [
    {
      id: 'recommended',
      title: 'Recommended',
      items: [
        {
          id: 1,
          name: 'Butter Chicken',
          price: 340,
          desc: 'Creamy tomato gravy with tender chicken pieces',
          isVeg: false,
          rating: 4.8,
          votes: 120,
        },
        {
          id: 2,
          name: 'Paneer Tikka Masala',
          price: 290,
          desc: 'Grilled paneer cubes in spicy gravy',
          isVeg: true,
          rating: 4.6,
          votes: 95,
        },
      ],
    },
    {
      id: 'starters',
      title: 'Starters',
      items: [
        {
          id: 3,
          name: 'Chicken 65',
          price: 260,
          desc: 'Spicy deep fried chicken chunks',
          isVeg: false,
          rating: 4.4,
          votes: 45,
        },
        {
          id: 4,
          name: 'Veg Manchurian',
          price: 220,
          desc: 'Indo-Chinese favorite',
          isVeg: true,
          rating: 4.2,
          votes: 30,
        },
      ],
    },
    {
      id: 'breads',
      title: 'Breads',
      items: [
        {
          id: 5,
          name: 'Butter Naan',
          price: 45,
          desc: 'Soft leavened bread with butter',
          isVeg: true,
          rating: 4.7,
          votes: 200,
        },
        {
          id: 6,
          name: 'Garlic Naan',
          price: 55,
          desc: 'Naan topped with minced garlic',
          isVeg: true,
          rating: 4.8,
          votes: 150,
        },
      ],
    },
  ]

  const [activeCategory, setActiveCategory] = useState(sections[0].id)

  const handleAdd = () => {
    setCartCount((p) => p + 1)
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/ordering">
            <Button variant="ghost" size="icon" className="-ml-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1 flex justify-center">
            <span className="font-bold text-slate-900 text-sm truncate max-w-50">
              {kitchen.name}
            </span>
          </div>
          <div className="w-9" /> {/* Spacer */}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto">
        {/* Kitchen Header */}
        <div className="bg-white pb-6 px-4 pt-4 mb-4 border-b border-slate-200">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900">
                {kitchen.name}
              </h1>
              <p className="text-slate-500 font-bold mt-1 uppercase tracking-wider text-xs">
                {kitchen.cuisines.join(', ')}
              </p>
              <p className="text-slate-400 text-xs mt-1 font-medium">
                {kitchen.location}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded-xl text-sm font-black shadow-sm">
                <span className="text-xs">{kitchen.rating}</span>
                <Star className="h-3 w-3 fill-current" />
              </div>
              <span className="text-[10px] font-bold text-slate-400">
                {kitchen.ratingCount} ratings
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-bold text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-orange-500" />
              <span>{kitchen.time}</span>
            </div>
            <div className="w-px h-4 bg-slate-200" />
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-blue-500" />
              <span>Outlet info</span>
            </div>
          </div>
        </div>

        {/* Menu Search */}
        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search for dishes..."
              className="pl-10 h-12 bg-white border-slate-200 rounded-2xl"
            />
          </div>
        </div>

        {/* Category Tabs (Sticky) */}
        <div className="sticky top-14 z-10 bg-white border-b border-slate-200 mb-4">
          <div className="overflow-x-auto flex gap-8 px-4 scrollbar-hide py-4">
            {sections.map((section) => (
              <Button
                key={section.id}
                onClick={() => setActiveCategory(section.id)}
                className={cn(
                  'text-sm font-black whitespace-nowrap uppercase tracking-widest relative pb-1',
                  activeCategory === section.id
                    ? 'text-slate-900 border-b-2 border-slate-900'
                    : 'text-slate-400',
                )}
              >
                {section.title}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4 px-4 pb-8">
          {sections.map((section) => (
            <div key={section.id} id={section.id} className="pt-2">
              <h3 className="font-black text-slate-900 text-xl mb-4 flex items-center gap-2">
                {section.title}
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  {section.items.length}
                </span>
              </h3>

              <div className="space-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-5 bg-white rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {/* Veg/Non-Veg Symbol */}
                        <div
                          className={cn(
                            'size-3.5 border flex items-center justify-center p-0.5 rounded-sm',
                            item.isVeg ? 'border-green-600' : 'border-red-600',
                          )}
                        >
                          <div
                            className={cn(
                              'w-full h-full rounded-full',
                              item.isVeg ? 'bg-green-600' : 'bg-red-600',
                            )}
                          />
                        </div>
                        {item.rating >= 4.5 && (
                          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            Best
                          </div>
                        )}
                      </div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">
                        {item.name}
                      </h4>
                      <p className="font-black text-slate-900 text-base">
                        ₹{item.price}
                      </p>
                      <p className="text-slate-500 text-xs mt-3 line-clamp-2 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>

                    <div className="w-28 h-28 relative shrink-0">
                      <div className="w-full h-full bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200">
                        {item.isVeg ? (
                          <Utensils className="h-10 w-10" />
                        ) : (
                          <Flame className="h-10 w-10" />
                        )}
                      </div>
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 shadow-xl rounded-xl bg-white border border-slate-200 font-black text-green-600 text-sm overflow-hidden">
                        <Button
                          onClick={handleAdd}
                          className="px-8 py-2 bg-green-500/80 uppercase"
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Section Divider */}
              <div className="my-10 border-b border-slate-100" />
            </div>
          ))}
        </div>
      </main>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-4 right-4 max-w-3xl mx-auto z-30">
          <Link to="/ordering/cart" className="block outline-none">
            <button className="w-full h-16 rounded-2xl bg-slate-900 text-white shadow-2xl flex items-center justify-between px-8 border border-white/10">
              <div className="flex flex-col items-start -translate-y-px">
                <span className="text-[10px] font-black opacity-60 uppercase tracking-widest leading-none mb-1">
                  {cartCount} ITEMS
                </span>
                <span className="font-black text-lg leading-none">
                  ₹{cartCount * 290 + 40}{' '}
                  <span className="text-[10px] font-medium opacity-50 ml-1">
                    GST EXTRA
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 font-black text-sm uppercase tracking-widest">
                <span>View Bag</span>
                <ShoppingBag className="h-5 w-5" />
              </div>
            </button>
          </Link>
        </div>
      )}
    </div>
  )
}
