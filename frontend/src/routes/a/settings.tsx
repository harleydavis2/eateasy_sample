import { createFileRoute } from '@tanstack/react-router'
import { Bell, CreditCard, Globe, Lock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/a/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8">
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Mall Administration</p>
          <h2 className="text-3xl font-bold">Settings</h2>
          <p className="text-gray-600 mt-1">
            Manage your mall administration settings
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-md cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-blue-600" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Configure notification preferences and alerts
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-purple-600" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Manage security settings and access control
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-green-600" />
                General
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                General mall settings and preferences
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-orange-600" />
                Billing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Manage billing and payment information
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
