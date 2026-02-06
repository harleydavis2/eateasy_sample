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
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/menu')({
  component: KitchenMenuPage,
})

function KitchenMenuPage() {
  const [activeCategory, setActiveCategory] = useState('all items')

  const categories = [
    'All Items',
    'Burgers',
    'Pizza',
    'Appetizers',
    'Salads',
    'Main Course',
    'Desserts',
  ]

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
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen z-10">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-900 rounded-2xl">
              <ChefHat className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-900">
              Kitchen
            </h1>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <a
            href="/k"
            className="flex items-center gap-3 px-5 py-4 text-slate-500 bg-slate-50 rounded-2xl font-bold border border-slate-100"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span className="text-sm uppercase tracking-widest leading-none">
              Dashboard
            </span>
          </a>
          <a
            href="/k/orders"
            className="flex items-center gap-3 px-5 py-4 text-slate-500 bg-slate-50 rounded-2xl font-bold border border-slate-100"
          >
            <ListOrdered className="h-5 w-5" />
            <span className="text-sm uppercase tracking-widest leading-none">
              Orders Queue
            </span>
          </a>
          <a
            href="/k/menu"
            className="flex items-center gap-3 px-5 py-4 bg-slate-100 text-slate-900 rounded-2xl font-black shadow-sm border border-slate-200/50"
          >
            <MenuIcon className="h-5 w-5" />
            <span className="text-sm uppercase tracking-widest leading-none">
              Menu
            </span>
          </a>
        </nav>

        <div className="p-6 border-t border-slate-100">
          <button className="flex items-center gap-3 px-5 py-4 text-red-600 bg-red-50 rounded-2xl w-full font-black uppercase tracking-widest text-xs">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="p-12 max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900">
                Menu Catalog
              </h2>
              <p className="text-slate-500 mt-2 font-medium">
                Manage items and inventory availability
              </p>
            </div>
            <Button className="h-14 px-8 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest text-[10px] shadow-xl shadow-slate-900/10">
              + New Catalog Item
            </Button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-6 mb-12">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search catalog by name or keyword..."
                className="pl-12 h-14 rounded-2xl border-slate-200 bg-white shadow-sm focus:ring-0"
              />
            </div>
            <Button
              variant="outline"
              className="h-14 rounded-2xl px-6 border-slate-200 gap-3 font-bold text-slate-600"
            >
              <Filter className="h-4 w-4" />
              Advanced Filters
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-3 mb-12 overflow-x-auto pb-4 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap border-2 ${
                  activeCategory === category.toLowerCase()
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/10'
                    : 'bg-white text-slate-400 border-slate-100 shadow-sm'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {menuItems.map((item) => (
              <Card
                key={item.id}
                className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden group"
              >
                {/* Background Section */}
                <div className="relative h-48 bg-slate-100 flex items-center justify-center overflow-hidden">
                  <div className="flex flex-col items-center gap-2 opacity-20">
                    <ChefHat className="h-12 w-12 text-slate-900" />
                    <span className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-900">
                      Catalogue
                    </span>
                  </div>

                  <div className="absolute top-6 right-6">
                    <Badge
                      className={`${item.available ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'} font-black text-[8px] uppercase tracking-widest px-3 py-1 rounded-full border-none`}
                    >
                      {item.available ? 'In Stock' : 'Unavailable'}
                    </Badge>
                  </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-8">
                  <div className="mb-8">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-black text-2xl text-slate-900 leading-tight">
                        {item.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="font-black text-[8px] uppercase tracking-widest border-slate-100 text-slate-300 rounded-full"
                      >
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm font-bold text-slate-400 leading-relaxed pr-8">
                      {item.description}
                    </p>
                  </div>

                  {/* Price Info */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                      <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1.5 leading-none">
                        Price Point
                      </p>
                      <p className="text-2xl font-black text-slate-900">
                        ₹{item.price}
                      </p>
                    </div>
                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 text-right">
                      <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1.5 leading-none">
                        Wait Time
                      </p>
                      <p className="text-lg font-black text-slate-900">
                        {item.prepTime}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-4 gap-3">
                    <Button
                      variant="outline"
                      className="col-span-2 h-12 rounded-2xl border-slate-200 hover:bg-slate-50 gap-3 font-black text-[10px] uppercase tracking-widest"
                    >
                      <Edit className="h-4 w-4" />
                      Configure
                    </Button>
                    <Button
                      variant="outline"
                      className="col-span-1 h-12 rounded-2xl border-slate-200 hover:bg-slate-50"
                    >
                      <EyeOff className="h-4 w-4 text-slate-400" />
                    </Button>
                    <Button
                      variant="outline"
                      className="col-span-1 h-12 rounded-2xl border-slate-200 hover:bg-red-50 hover:border-red-100 group"
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 text-red-500" />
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
