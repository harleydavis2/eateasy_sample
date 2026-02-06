import { createFileRoute } from '@tanstack/react-router'
import {
  Building2,
  DollarSign,
  Edit,
  LayoutDashboard,
  LogOut,
  MoreVertical,
  Plus,
  Power,
  Search,
  Settings as SettingsIcon,
  ShoppingBag,
  Star,
  Store,
  TrendingUp,
  Users as UsersIcon,
  UtensilsCrossed,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Input } from '../../components/ui/input'

export const Route = createFileRoute('/a/kitchens')({
  component: KitchensPage,
})

function KitchensPage() {
  const stats = {
    totalKitchens: 6,
    active: 4,
    closed: 1,
    totalRevenue: 54590,
    totalOrders: 168,
    avgRevenue: 13648,
  }

  const kitchens = [
    {
      id: 1,
      name: 'Burger House',
      foodCourt: 'Food Court A',
      manager: 'John Doe',
      orders: 45,
      revenue: 12450,
      growth: 15,
      rating: 4.5,
      status: 'active',
    },
    {
      id: 2,
      name: 'Pizza Palace',
      foodCourt: 'Food Court A',
      manager: 'Jane Smith',
      orders: 38,
      revenue: 10890,
      growth: 8,
      rating: 4.7,
      status: 'active',
    },
    {
      id: 3,
      name: 'Sushi Bar',
      foodCourt: 'Food Court B',
      manager: 'Mike Johnson',
      orders: 32,
      revenue: 15200,
      growth: 22,
      rating: 4.8,
      status: 'active',
    },
    {
      id: 4,
      name: 'Taco Fiesta',
      foodCourt: 'Food Court B',
      manager: 'Sarah Williams',
      orders: 28,
      revenue: 8950,
      growth: -5,
      rating: 4.2,
      status: 'active',
    },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6" />
            <h1 className="text-lg font-bold">Mall Admin</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/a"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/a/foodcourts"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg"
          >
            <Store className="h-5 w-5" />
            <span>Food Courts</span>
          </a>
          <a
            href="/a/kitchens"
            className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <UtensilsCrossed className="h-5 w-5" />
            <span>Kitchens</span>
          </a>

          <a
            href="/a/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg"
          >
            <SettingsIcon className="h-5 w-5" />
            <span>Settings</span>
          </a>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg w-full">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Mall Administration</p>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold">Kitchen Management</h2>
                <p className="text-gray-600 mt-1">
                  Manage all kitchens across your food courts
                </p>
              </div>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add New Kitchen
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Kitchens
                  </p>
                  <UtensilsCrossed className="h-5 w-5 text-purple-500" />
                </div>
                <p className="text-4xl font-bold">{stats.totalKitchens}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {stats.active} active, {stats.closed} closed
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Revenue
                  </p>
                  <DollarSign className="h-5 w-5 text-green-500" />
                </div>
                <p className="text-4xl font-bold">
                  ₹{stats.totalRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-2">Today's earnings</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Orders
                  </p>
                  <ShoppingBag className="h-5 w-5 text-orange-500" />
                </div>
                <p className="text-4xl font-bold">{stats.totalOrders}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Across all kitchens
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Avg Revenue
                  </p>
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-4xl font-bold">
                  ₹{stats.avgRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-2">Per active kitchen</p>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search kitchens by name, manager, or food court..."
                className="pl-10"
              />
            </div>
          </div>

          {/* Kitchens List */}
          <Card>
            <CardContent className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold">All Kitchens</h3>
                <p className="text-sm text-gray-600">
                  View and manage all registered kitchens
                </p>
              </div>

              <div className="space-y-4">
                {kitchens.map((kitchen) => (
                  <div
                    key={kitchen.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <UtensilsCrossed className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold">{kitchen.name}</h4>
                          <Badge className="bg-green-600">Active</Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {kitchen.foodCourt} • Manager: {kitchen.manager}
                        </p>
                        <div className="flex items-center gap-4 mt-1 text-sm">
                          <span className="flex items-center gap-1">
                            <ShoppingBag className="h-3 w-3" />
                            {kitchen.orders} orders
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />₹
                            {kitchen.revenue.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1 text-yellow-600">
                            <Star className="h-3 w-3 fill-current" />
                            {kitchen.rating}
                          </span>
                          <span
                            className={cn(
                              'flex items-center gap-1',
                              kitchen.growth >= 0
                                ? 'text-green-600'
                                : 'text-red-600',
                            )}
                          >
                            <TrendingUp className="h-3 w-3" />
                            {kitchen.growth >= 0 ? '+' : ''}
                            {kitchen.growth}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <ActionMenu />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function ActionMenu() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => setOpen(!open)}
      >
        <MoreVertical className="h-4 w-4" />
      </Button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20 py-1">
            <button
              className="w-full text-left px-4 py-2 bg-gray-100 flex items-center gap-2 text-sm text-gray-700"
              onClick={() => setOpen(false)}
            >
              <Edit className="h-4 w-4" /> Edit Kitchen
            </button>
            <button
              className="w-full text-left px-4 py-2 bg-gray-50 text-red-600 flex items-center gap-2 text-sm"
              onClick={() => setOpen(false)}
            >
              <Power className="h-4 w-4" /> Deactivate
            </button>
          </div>
        </>
      )}
    </div>
  )
}
