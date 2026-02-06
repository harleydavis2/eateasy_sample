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
    <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-size-[32px_32px]">
      <div className="p-4 md:p-8 lg:p-12 max-w-400 mx-auto">
        {/* Header with Title */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-950 leading-none">
            Operations <span className="text-slate-300">Overview</span>
          </h2>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            <p className="text-slate-500 font-bold text-sm tracking-tight">
              Facility Monitoring Active
            </p>
          </div>
        </div>

        <div className="space-y-12">
          {/* Operational Stats Grid */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            {/*<Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white group">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 bg-blue-50 rounded-2xl shadow-inner">
                    <Store className="h-8 w-8 text-blue-600" />
                  </div>
                  <Badge variant="outline">Operational</Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-black text-slate-950 tracking-tighter flex items-baseline gap-2">
                    {stats.activeFoodCourts}
                    <span className="text-2xl text-slate-300 font-black">
                      / {stats.totalFoodCourts}
                    </span>
                  </p>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    Active Food Court Facilities
                  </p>
                </div>
              </CardContent>
            </Card>*/}
            <InfoCard
              icon={Store}
              iconColor="text-blue-600"
              badgeContent="Operational"
              numerator={stats.activeFoodCourts.toString()}
              denominator={stats.totalFoodCourts.toString()}
              description="Active Food Court Facilities"
            />

            {/*<Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white group">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 bg-purple-50 rounded-2xl shadow-inner">
                    <UtensilsCrossed className="h-8 w-8 text-purple-600" />
                  </div>
                  <Badge variant="outline">
                    {stats.occupancyRate}% Occupied
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-black text-slate-950 tracking-tighter flex items-baseline gap-2">
                    {stats.activeKitchens}
                    <span className="text-2xl text-slate-300 font-black">
                      / {stats.totalKitchens}
                    </span>
                  </p>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    Leased Kitchen Base Units
                  </p>
                </div>
              </CardContent>
            </Card>*/}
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
          <div className="p-4 bg-purple-50 rounded-2xl shadow-inner">
            <Icon className={cn('size-8', iconColor)} />
          </div>
          <Badge variant="outline">{badgeContent}</Badge>
        </div>
        <div className="space-y-2">
          <p className="text-6xl font-black text-slate-950 tracking-tighter flex items-baseline gap-2">
            {numerator}
            <span className="text-2xl text-slate-300 font-black">
              / {denominator}
            </span>
          </p>
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
