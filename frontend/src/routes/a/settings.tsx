import { createFileRoute } from '@tanstack/react-router'
import { Bell, CreditCard, Globe, Lock } from 'lucide-react'
import { SettingsField } from '@/components/settings-field'
import { FieldGroup } from '@/components/ui/field'

export const Route = createFileRoute('/a/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8">
        <div className="mb-6">
          <p className="mb-1 text-sm text-muted-foreground">
            Mall Administration
          </p>
          <h2 className="text-foreground text-4xl font-bold">Settings</h2>
          <p className="mt-1 text-muted-foreground">
            Manage your mall administration settings
          </p>
        </div>

        <FieldGroup>
          <SettingsField
            name="Notifications"
            description="Configure notification preferences and alerts"
            icon={Bell}
            action={() => {}}
          />

          <SettingsField
            name="Security"
            description="Manage security settings and access control"
            icon={Lock}
            action={() => {}}
          />

          <SettingsField
            name="General"
            description="General mall settings and preferences"
            icon={Globe}
            action={() => {}}
          />

          <SettingsField
            name="Billing"
            description="Manage billing and payment information"
            icon={CreditCard}
            action={() => {}}
          />
        </FieldGroup>
      </div>
    </main>
  )
}
