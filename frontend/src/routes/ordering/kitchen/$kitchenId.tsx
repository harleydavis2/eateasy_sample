import { createFileRoute, Link, useParams } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Card, CardContent } from '../../../components/ui/card'
import {
  Star,
  Clock,
  Info,
  ArrowLeft,
  Plus,
  Minus,
  ShoppingBag,
  Search,
  Utensils,
  Flame // Generic food icon
} from 'lucide-react'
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
    description: 'Authentic flavors from the heart of India, served with love and passion.',
    isVeg: false
  }

  const sections = [
    {
      id: 'recommended',
      title: 'Recommended',
      items: [
        { id: 1, name: 'Butter Chicken', price: 340, desc: 'Creamy tomato gravy with tender chicken pieces', isVeg: false, rating: 4.8, votes: 120 },
        { id: 2, name: 'Paneer Tikka Masala', price: 290, desc: 'Grilled paneer cubes in spicy gravy', isVeg: true, rating: 4.6, votes: 95 },
      ]
    },
    {
      id: 'starters',
      title: 'Starters',
      items: [
        { id: 3, name: 'Chicken 65', price: 260, desc: 'Spicy deep fried chicken chunks', isVeg: false, rating: 4.4, votes: 45 },
        { id: 4, name: 'Veg Manchurian', price: 220, desc: 'Indo-Chinese favorite', isVeg: true, rating: 4.2, votes: 30 },
      ]
    },
    {
      id: 'breads',
      title: 'Breads',
      items: [
        { id: 5, name: 'Butter Naan', price: 45, desc: 'Soft leavened bread with butter', isVeg: true, rating: 4.7, votes: 200 },
        { id: 6, name: 'Garlic Naan', price: 55, desc: 'Naan topped with minced garlic', isVeg: true, rating: 4.8, votes: 150 },
      ]
    }
  ]

  const [activeCategory, setActiveCategory] = useState(sections[0].id)

  const handleAdd = () => {
    setCartCount(p => p + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/ordering">
            <Button variant="ghost" size="icon" className="-ml-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1 flex justify-center opacity-0 transition-opacity duration-300 data-[scrolled=true]:opacity-100">
            <span className="font-semibold text-sm truncate max-w-[150px]">{kitchen.name}</span>
          </div>
          <div className="w-9" /> {/* Spacer */}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto">
        {/* Kitchen Header */}
        <div className="bg-white pb-6 px-4 pt-2 mb-4 border-b border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{kitchen.name}</h1>
              <p className="text-gray-500 text-sm mt-1">{kitchen.cuisines.join(', ')}</p>
              <p className="text-gray-400 text-xs mt-1">{kitchen.location}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded-lg text-sm font-bold shadow-sm">
                <span className="text-xs">{kitchen.rating}</span>
                <Star className="h-3 w-3 fill-current" />
              </div>
              <span className="text-xs text-gray-500">{kitchen.ratingCount} ratings</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-gray-600 bg-gray-50 p-3 rounded-xl border border-dotted border-gray-200">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-orange-500" />
              <span>{kitchen.time}</span>
            </div>
            <div className="w-px h-4 bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <Info className="h-4 w-4 text-blue-500" />
              <span>Outlet info</span>
            </div>
          </div>
        </div>

        {/* Menu Search */}
        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search for dishes..." className="pl-9 h-10 bg-white border-gray-200 rounded-xl" />
          </div>
        </div>

        {/* Category Tabs (Sticky) */}
        <div className="sticky top-14 z-10 bg-white border-b border-gray-100 shadow-sm mb-4">
          <div className="overflow-x-auto flex gap-6 px-4 scrollbar-hide py-3">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveCategory(section.id)}
                className={`text-sm font-medium whitespace-nowrap transition-colors relative ${activeCategory === section.id ? 'text-orange-600' : 'text-gray-500'}`}
              >
                {section.title}
                {activeCategory === section.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-3 left-0 right-0 h-0.5 bg-orange-600 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2 px-4 pb-8">
          {sections.map((section) => (
            <div key={section.id} id={section.id} className="pt-2">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                {section.title}
                <span className="text-xs font-normal text-gray-400">({section.items.length})</span>
              </h3>

              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {/* Veg/Non-Veg Symbol */}
                        <div className={`w-3 h-3 border ${item.isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center p-0.5 rounded-sm`}>
                          <div className={`w-full h-full rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                        </div>
                        {item.rating >= 4.5 && (
                          <div className="flex items-center gap-0.5 text-[10px] font-bold text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded-md">
                            <Star className="h-2 w-2 fill-current" />
                            Bestseller
                          </div>
                        )}
                      </div>
                      <h4 className="font-bold text-gray-800 text-base mb-1">{item.name}</h4>
                      <p className="font-semibold text-gray-900 text-sm">₹{item.price}</p>
                      <p className="text-gray-500 text-xs mt-2 line-clamp-2 leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="w-28 h-24 relative flex-shrink-0">
                      <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center text-gray-300">
                        {item.isVeg ? <Utensils className="h-8 w-8" /> : <Flame className="h-8 w-8" />}
                      </div>
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 shadow-lg rounded-lg bg-white border border-gray-100 font-bold text-green-600 text-sm overflow-hidden">
                        <button
                          onClick={handleAdd}
                          className="px-6 py-1.5 hover:bg-green-50 active:bg-green-100 transition-colors uppercase tracking-wide"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Section Divider */}
              <div className="my-6 border-b border-dashed border-gray-200" />
            </div>
          ))}
        </div>
      </main>

      {/* Floating Cart Button */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 max-w-3xl mx-auto z-30"
          >
            <Link to="/ordering/cart">
              <Button className="w-full h-14 rounded-xl bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30 flex items-center justify-between px-6">
                <div className="flex flex-col items-start">
                  <span className="text-xs font-medium opacity-90">{cartCount} ITEMS</span>
                  <span className="font-bold text-base">₹{(cartCount * 290) + 40} <span className="text-xs font-normal opacity-70 ml-1">plus taxes</span></span>
                </div>
                <div className="flex items-center gap-2 font-bold text-base">
                  View Cart
                  <ShoppingBag className="h-5 w-5" />
                </div>
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
