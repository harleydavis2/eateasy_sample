import { createFileRoute } from '@tanstack/react-router'
import { type LucideIcon, Store, UtensilsCrossed } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '../../components/ui/badge'
import { Card, CardContent } from '../../components/ui/card'

export const Route = createFileRoute('/a/')({
  component: AdminDashboard,
})

function AdminDashboard() {
  const stats = {
    totalRevenue: 450000,
    revenueLabel: 'Monthly Revenue (Rent/Comm)',
    activeFoodCourts: 3,
    totalFoodCourts: 4,
    activeKitchens: 12,
    totalKitchens: 15,
    occupancyRate: 80,
  }

  return (
    <main className="flex-1 min-w-0">
      <div className="p-4 md:p-8 lg:p-12 max-w-400 mx-auto">
        {/* Header with Title */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl font-black text-foreground">
            Operations Overview
          </h2>
          <Badge variant="outline" className="flex items-center gap-2 mt-4">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            <p className="text-slate-500 font-bold text-sm tracking-tight">
              Facility Monitoring Active
            </p>
          </Badge>
        </div>

        <div className="space-y-12">
          {/* Operational Stats Grid */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            <InfoCard
              icon={Store}
              iconColor="text-blue-600"
              badgeContent="Operational"
              numerator={stats.activeFoodCourts.toString()}
              denominator={stats.totalFoodCourts.toString()}
              description="Active Food Court Facilities"
            />
            <InfoCard
              icon={UtensilsCrossed}
              iconColor="text-purple-600"
              badgeContent={`${stats.occupancyRate}% Occupied`}
              numerator={stats.activeKitchens.toString()}
              denominator={stats.totalKitchens.toString()}
              description="Leased Kitchen Base Units"
            />
          </div>
        </div>
      </div>
    </main>
  )
}

function InfoCard({
  icon: Icon,
  iconColor,
  badgeContent,
  numerator,
  denominator,
  description,
}: {
  icon: LucideIcon
  iconColor: string
  badgeContent: string
  numerator: string
  denominator: string
  description: string
}) {
  return (
    <Card className="group border-border">
      <CardContent>
        <div className="flex items-center justify-between mb-8">
          <div className="p-4 bg-accent/25 rounded-2xl shadow-inner">
            <Icon className={cn('size-8 text-accent-foreground')} />
          </div>
          <Badge variant="outline">{badgeContent}</Badge>
        </div>
        <div className="space-y-2">
          <p className="text-6xl font-black text-card-foreground tracking-tighter flex items-baseline gap-2">
            {numerator}
            <span className="text-2xl text-card-foreground/60 font-black">
              / {denominator}
            </span>
          </p>
          <p className="text-xs font-black text-card-foreground/35 uppercase tracking-widest">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
