import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import {
  ChefHat,
  LayoutDashboard,
  ListOrdered,
  Menu as MenuIcon,
  LogOut,
  Search,
  Filter,
  Edit,
  EyeOff,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/menu')({
  component: KitchenMenuPage,
})

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
}

function KitchenMenuPage() {
  const [activeCategory, setActiveCategory] = useState('all items')

  const categories = ['All Items', 'Burgers', 'Pizza', 'Appetizers', 'Salads', 'Main Course', 'Desserts']

  const menuItems = [
    {
      id: 1,
      name: 'Classic Burger',
      description: 'Juicy beef patty with fresh vegetables',
      price: 250,
      prepTime: '15 min',
      category: 'Burgers',
      available: true,
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Classic tomato and mozzarella',
      price: 350,
      prepTime: '20 min',
      category: 'Pizza',
      available: true,
    },
    {
      id: 3,
      name: 'Chicken Wings',
      description: 'Crispy wings with BBQ sauce',
      price: 180,
      prepTime: '12 min',
      category: 'Appetizers',
      available: true,
    },
    {
      id: 4,
      name: 'Caesar Salad',
      description: 'Fresh romaine with parmesan',
      price: 220,
      prepTime: '10 min',
      category: 'Salads',
      available: true,
    },
    {
      id: 5,
      name: 'Grilled Chicken',
      description: 'Tender grilled chicken breast',
      price: 320,
      prepTime: '25 min',
      category: 'Main Course',
      available: false,
    },
    {
      id: 6,
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten center',
      price: 150,
      prepTime: '8 min',
      category: 'Desserts',
      available: true,
    },
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-orange-50/20 font-sans">
      {/* Sidebar - Sticky & Glass */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
        <div className="p-6 border-b border-gray-200/50">
          <div className="flex items-center gap-2 text-primary">
            <div className="p-2 bg-orange-100 rounded-xl">
              <ChefHat className="h-6 w-6 text-orange-600" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Kitchen Panel</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/k"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/k/orders"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <ListOrdered className="h-5 w-5" />
            <span>Orders Queue</span>
          </a>
          <a
            href="/k/menu"
            className="flex items-center gap-3 px-4 py-3 bg-orange-50 text-orange-900 rounded-xl font-medium shadow-sm ring-1 ring-orange-100"
          >
            <MenuIcon className="h-5 w-5" />
            <span>Menu Management</span>
          </a>
        </nav>

        <div className="p-4 border-t border-gray-200/50">
          <button className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full font-medium">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Menu Management</h2>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/20">
              + Add New Item
            </Button>
          </div>

          {/* Search and Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-4 mb-8"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search menu items..."
                className="pl-10 h-11 bg-white/60 backdrop-blur-sm border-gray-200/50 focus:bg-white transition-all shadow-sm"
              />
            </div>
            <Button variant="outline" className="gap-2 h-11 bg-white/60 border-gray-200/50">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeCategory === category.toLowerCase()
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-500/20'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200/50'
                  }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Menu Items Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {menuItems.map((item) => (
              <motion.div key={item.id} variants={item}>
                <Card className="overflow-hidden border-gray-200/60 bg-white/80 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  {/* Image Section */}
                  <div className="relative h-48 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center overflow-hidden">
                    {/* Abstract Pattern Overlay */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>

                    {/* Food Icon */}
                    <svg className="w-24 h-24 text-white/40 drop-shadow-lg transform group-hover:scale-110 transition-transform duration-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                    </svg>

                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      <Badge className={`${item.available ? 'bg-green-500/90 hover:bg-green-600' : 'bg-red-500/90 hover:bg-red-600'} backdrop-blur-md shadow-sm`}>
                        {item.available ? 'Available' : 'Out of Stock'}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Section */}
                  <CardContent className="p-5">
                    <div className="mb-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1">{item.name}</h3>
                        <Badge variant="outline" className="text-xs font-normal text-gray-500 border-gray-200">{item.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2 h-10 leading-relaxed">{item.description}</p>
                    </div>

                    {/* Price Info */}
                    <div className="flex items-end justify-between mb-5 bg-gray-50/50 p-3 rounded-lg border border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Price</p>
                        <p className="text-xl font-bold text-gray-900">₹{item.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Prep Time</p>
                        <p className="text-sm font-semibold text-gray-700">{item.prepTime}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-4 gap-2">
                      <Button variant="outline" size="sm" className="col-span-2 gap-2 bg-white hover:bg-gray-50 border-gray-200">
                        <Edit className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">Edit</span>
                      </Button>
                      <Button variant="outline" size="sm" className="col-span-1 bg-white hover:bg-gray-50 border-gray-200" title={item.available ? "Hide from menu" : "Show in menu"}>
                        <EyeOff className="h-4 w-4 text-gray-500" />
                      </Button>
                      <Button variant="outline" size="sm" className="col-span-1 bg-white hover:bg-red-50 hover:text-red-600 border-gray-200 group/delete">
                        <Trash2 className="h-4 w-4 text-gray-400 group-hover/delete:text-red-500 transition-colors" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
