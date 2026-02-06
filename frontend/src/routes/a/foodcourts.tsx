import { createFileRoute } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import {
  Building2,
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  Users as UsersIcon,
  Settings as SettingsIcon,
  LogOut,
  Search,
  Plus,
  MapPin,
  Clock,
  TrendingUp,
} from 'lucide-react'

export const Route = createFileRoute('/a/foodcourts')({
  component: FoodCourtsPage,
})

function FoodCourtsPage() {
  const stats = {
    totalFoodCourts: 3,
    currentlyActive: 2,
    overallOccupancy: 61,
    occupiedSeats: 383,
    totalSeats: 630,
    totalKitchens: 21,
    totalRevenue: 54590,
  }

  const foodCourts = [
    {
      id: 'fc-a',
      name: 'Food Court A',
      location: 'Ground Floor, West Wing',
      manager: 'Robert Johnson',
      hours: '10:00 AM - 10:00 PM',
      occupancy: 86,
      occupiedSeats: 215,
      totalSeats: 250,
      kitchens: 7,
      totalKitchens: 8,
      orders: 98,
      revenue: 34590,
      status: 'active',
    },
    {
      id: 'fc-b',
      name: 'Food Court B',
      location: 'First Floor, East Wing',
      manager: 'Lisa Anderson',
      hours: '10:00 AM - 10:00 PM',
      occupancy: 84,
      occupiedSeats: 168,
      totalSeats: 200,
      kitchens: 5,
      totalKitchens: 7,
      orders: 70,
      revenue: 20000,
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
            className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <Store className="h-5 w-5" />
            <span>Food Courts</span>
          </a>
          <a
            href="/a/kitchens"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg"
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
                <h2 className="text-3xl font-bold">Food Court Management</h2>
                <p className="text-gray-600 mt-1">
                  Manage all food courts in your mall
                </p>
              </div>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add New Food Court
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Food Courts
                  </p>
                  <Store className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-4xl font-bold">{stats.totalFoodCourts}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {stats.currentlyActive} currently active
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Overall Occupancy
                  </p>
                  <UsersIcon className="h-5 w-5 text-purple-500" />
                </div>
                <p className="text-4xl font-bold">{stats.overallOccupancy}%</p>
                <p className="text-xs text-gray-500 mt-2">
                  {stats.occupiedSeats} of {stats.totalSeats} seats
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Kitchens
                  </p>
                  <UtensilsCrossed className="h-5 w-5 text-orange-500" />
                </div>
                <p className="text-4xl font-bold">{stats.totalKitchens}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Across all food courts
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-600">
                    Total Revenue
                  </p>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <p className="text-4xl font-bold">
                  ₹{stats.totalRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-2">Today's earnings</p>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search food courts by name or location..."
                className="pl-10"
              />
            </div>
          </div>

          {/* Food Courts List */}
          <div className="space-y-4">
            {foodCourts.map((court) => (
              <Card key={court.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Store className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold">{court.name}</h3>
                          <Badge className="bg-green-600">Active</Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="h-4 w-4" />
                          {court.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Manager:</p>
                      <p className="font-semibold">{court.manager}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Hours:
                      </p>
                      <p className="font-semibold">{court.hours}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-600">Occupancy:</p>
                      <p className="font-bold text-red-600">
                        {court.occupancy}%
                      </p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-600 h-2 rounded-full"
                        style={{ width: `${court.occupancy}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {court.occupiedSeats} of {court.totalSeats} seats occupied
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">
                        {court.kitchens}/{court.totalKitchens}
                      </p>
                      <p className="text-xs text-gray-600">Kitchens</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-orange-600">
                        {court.orders}
                      </p>
                      <p className="text-xs text-gray-600">Orders</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        ₹{court.revenue.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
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
