import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import {
  Building2,
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  Users as UsersIcon,
  Settings as SettingsIcon,
  LogOut,
  Bell,
  Lock,
  Globe,
  CreditCard,
} from 'lucide-react'

export const Route = createFileRoute('/a/settings')({
  component: SettingsPage,
})

function SettingsPage() {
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
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/a/foodcourts"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Store className="h-5 w-5" />
            <span>Food Courts</span>
          </a>
          <a
            href="/a/kitchens"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <UtensilsCrossed className="h-5 w-5" />
            <span>Kitchens</span>
          </a>
          <a
            href="/a/users"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <UsersIcon className="h-5 w-5" />
            <span>Users</span>
          </a>
          <a
            href="/a/settings"
            className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <SettingsIcon className="h-5 w-5" />
            <span>Settings</span>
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
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Mall Administration</p>
            <h2 className="text-3xl font-bold">Settings</h2>
            <p className="text-gray-600 mt-1">Manage your mall administration settings</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-blue-600" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Configure notification preferences and alerts</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Lock className="h-5 w-5 text-purple-600" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Manage security settings and access control</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-green-600" />
                  General
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">General mall settings and preferences</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-orange-600" />
                  Billing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Manage billing and payment information</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
