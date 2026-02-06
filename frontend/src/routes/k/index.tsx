import { createFileRoute } from '@tanstack/react-router'
import {
  Activity,
  ArrowRight,
  DollarSign,
  Target,
  TrendingDownIcon,
  TrendingUpIcon,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/k/')({
  component: KitchenDashboard,
})

function KitchenDashboard() {
  const stats = {
    pendingOrders: 12,
    completedToday: 45,
    avgPrepTime: '8m',
    todayRevenue: 12450,
    outOfStock: 2,
    activeCustomers: 28,
  }

  const recentOrders = [
    { id: '#103', status: 'delivered', time: '5m ago', items: 3, amount: 450 },
    { id: '#102', status: 'preparing', time: '12m ago', items: 2, amount: 320 },
    { id: '#104', status: 'new', time: '15m ago', items: 5, amount: 680 },
    { id: '#101', status: 'ready', time: '18m ago', items: 1, amount: 150 },
  ]

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-500 text-emerald-500'
      case 'ready':
        return 'bg-blue-500 text-blue-500'
      case 'preparing':
        return 'bg-orange-500 text-orange-500'
      case 'new':
        return 'bg-blue-400 text-blue-400'
      default:
        return 'bg-slate-400 text-slate-400'
    }
  }

  return (
    <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]">
      <div className="p-4 md:p-8 lg:p-12 max-w-[1800px] mx-auto">
        {/* Header with Title */}
        <div className="mb-12 md:mb-16">
          <div>
            <h2 className="text-3xl font-black">Performance Overview</h2>
          </div>
        </div>

        <div className="space-y-12 md:space-y-16">
          {/* High-Fidelity Stats Grid */}
          <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={<Activity className="text-orange-500" />}
              label="Pending Load"
              value={stats.pendingOrders.toString()}
              sub="High Traffic"
              trend="up"
            />
            <StatCard
              icon={<Zap className="text-yellow-500" />}
              label="Prep Efficiency"
              value={stats.avgPrepTime}
              sub="-2m vs Yesterday"
              trend="up"
            />
            <StatCard
              icon={<DollarSign className="text-emerald-500" />}
              label="Real-time Revenue"
              value={`₹${stats.todayRevenue.toLocaleString()}`}
              sub="+18.4% Growth"
              trend="up"
            />
            <StatCard
              icon={<Target className="text-blue-500" />}
              label="Completion Rate"
              value="94.2%"
              sub="98/104 Orders"
              trend="up"
            />
          </div>

          <div className="w-full">
            {/* Recent Activity Feed */}
            <div>
              <section>
                <div className="flex items-center justify-between mb-8 px-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-950 tracking-tight">
                      Recent Activity Feed
                    </h3>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">
                      Live Processing Stream
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-slate-200 rounded-xl px-4 py-2 font-black text-[10px] text-slate-400 uppercase tracking-widest"
                  >
                    REAL-TIME
                  </Badge>
                </div>

                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <Item
                      key={order.id}
                      className="group p-6 rounded-xl bg-card border shadow-sm items-center gap-6"
                    >
                      <ItemMedia className="relative">
                        <div className="size-14 rounded-2xl flex items-center justify-center bg-slate-50 border border-slate-100">
                          <div
                            className={cn(
                              'size-4 rounded-full',
                              getStatusStyles(order.status).split(' ')[0],
                              'shadow-lg ring-4 ring-white',
                            )}
                          />
                        </div>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle className="font-black text-xl text-foreground">
                          #{order.id.replace('#', '')}
                        </ItemTitle>
                        <ItemDescription className="flex items-center gap-3">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            {order.items} ITEMS
                          </span>
                          <div className="w-1 h-1 rounded-full bg-slate-200" />
                          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
                            {order.time}
                          </span>
                        </ItemDescription>
                      </ItemContent>
                      <ItemActions className="flex items-center gap-8">
                        <div className="flex flex-col items-end mr-4">
                          <span className="text-lg font-black text-slate-950 tracking-tight">
                            {Intl.NumberFormat('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                            }).format(order.amount)}
                          </span>
                          <Badge
                            variant="outline"
                            className={cn(
                              'mt-1 border-slate-100 font-bold text-[8px] tracking-widest px-2 rounded-md uppercase',
                              getStatusStyles(order.status).split(' ')[1],
                            )}
                          >
                            {order.status}
                          </Badge>
                        </div>
                      </ItemActions>
                    </Item>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function StatCard({
  icon,
  label,
  value,
  sub,
  trend,
}: {
  icon: React.ReactNode
  label: string
  value: string
  sub: string
  trend: 'up' | 'down'
}) {
  return (
    <Card className="border-border group">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="p-4 bg-slate-50 rounded-2xl border border-border">
            {icon}
          </div>
          {trend === 'up' ? (
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-600">
              <TrendingUpIcon className="size-4" />
            </div>
          ) : (
            <div className="p-2 bg-red-50 text-red-600 rounded-lg border border-red-600">
              <TrendingDownIcon className="size-4" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <Label className="font-bold text-card-foreground/80">{label}</Label>
          <span className="text-4xl font-black text-card-foreground tracking-tighter block">
            {value}
          </span>
        </div>
      </CardContent>
      <CardFooter className="block">
        <div className="border-t border-slate-50">
          <p className="text-xs font-semibold text-card-foreground/65 uppercase">
            {sub}
          </p>
        </div>
      </CardFooter>
    </Card>
  )
}
