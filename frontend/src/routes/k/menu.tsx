import { createFileRoute } from '@tanstack/react-router'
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
  Star,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/menu')({
  component: KitchenMenuPage,
})

function KitchenMenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = ['All Items', 'Burgers', 'Pizza', 'Appetizers', 'Salads', 'Main Course', 'Desserts']

  const menuItems = [
    {
      id: 1,
      name: 'Classic Burger',
      description: 'Juicy beef patty with fresh vegetables',
      price: 250,
      prepTime: '15 min',
      category: 'Burgers',
      rating: 4.5,
      orders: 145,
      available: true,
      image: 'burger',
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Classic tomato and mozzarella',
      price: 350,
      prepTime: '20 min',
      category: 'Pizza',
      rating: 4.7,
      orders: 198,
      available: true,
      image: 'pizza',
    },
    {
      id: 3,
      name: 'Chicken Wings',
      description: 'Crispy wings with BBQ sauce',
      price: 180,
      prepTime: '12 min',
      category: 'Appetizers',
      rating: 4.3,
      orders: 87,
      available: true,
      image: 'wings',
    },
    {
      id: 4,
      name: 'Caesar Salad',
      description: 'Fresh romaine with parmesan',
      price: 220,
      prepTime: '10 min',
      category: 'Salads',
      rating: 4.6,
      orders: 112,
      available: true,
      image: 'salad',
    },
    {
      id: 5,
      name: 'Grilled Chicken',
      description: 'Tender grilled chicken breast',
      price: 320,
      prepTime: '25 min',
      category: 'Main Course',
      rating: 4.8,
      orders: 156,
      available: false,
      image: 'chicken',
    },
    {
      id: 6,
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten center',
      price: 150,
      prepTime: '8 min',
      category: 'Desserts',
      rating: 4.9,
      orders: 203,
      available: true,
      image: 'dessert',
    },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6" />
            <h1 className="text-lg font-bold">Kitchen Panel</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/k"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/k/orders"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ListOrdered className="h-5 w-5" />
            <span>Orders Queue</span>
          </a>
          <a
            href="/k/menu"
            className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <MenuIcon className="h-5 w-5" />
            <span>Menu Management</span>
          </a>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors w-full">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Search and Filter Bar */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input placeholder="Search menu items..." className="pl-10" />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category.toLowerCase().replace(' ', '-') ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.toLowerCase().replace(' ', '-'))}
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                {/* Image Section */}
                <div className="relative h-48 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  {/* Food Icon */}
                  <svg className="w-24 h-24 text-orange-200 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                  </svg>

                  {/* Status Badges */}
                  <div className="absolute top-3 left-3">
                    <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/20 backdrop-blur-sm">
                      <Edit className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className={item.available ? 'bg-green-600' : 'bg-red-600'}>
                      {item.available ? 'Available' : 'Out of Stock'}
                    </Badge>
                  </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>

                  {/* Rating and Orders */}
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="font-semibold">{item.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <TrendingUp className="h-4 w-4" />
                      <span>{item.orders} orders</span>
                    </div>
                  </div>

                  {/* Price and Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">₹{item.price}</p>
                      <p className="text-xs text-gray-500">{item.prepTime} prep time</p>
                    </div>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <EyeOff className="h-4 w-4" />
                      Hide
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
