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
import {
  Building2,
  LayoutDashboard,
  DollarSign,
  FileText,
  LogOut,
  AlertCircle,
  Store,
  UtensilsCrossed,
  Users,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react'

export const Route = createFileRoute('/s/')({
  component: SuperAdminDashboard,
})

function SuperAdminDashboard() {
  const stats = {
    totalRevenue: 1245231,
    revenueGrowth: 12,
    activeMalls: 12,
    pendingMalls: 3,
    totalFoodCourts: 28,
    totalKitchens: 156,
    activeKitchens: 142,
    platformOrders: 2847,
    totalUsers: 15420,
    pendingSettlements: 5,
    settlementAmount: 145230,
    commissionEarned: 62115,
    commissionRate: 5,
  }

  const topMalls = [
    {
      id: 'm1',
      name: 'Phoenix Mall',
      location: 'Mumbai',
      foodCourts: 4,
      kitchens: 32,
      revenue: 345000,
      orders: 892,
      growth: 18,
      status: 'active',
    },
    {
      id: 'm2',
      name: 'Select City Walk',
      location: 'Delhi',
      foodCourts: 3,
      kitchens: 28,
      revenue: 298000,
      orders: 756,
      growth: 12,
      status: 'active',
    },
    {
      id: 'm3',
      name: 'Forum Mall',
      location: 'Bangalore',
      foodCourts: 3,
      kitchens: 24,
      revenue: 267000,
      orders: 698,
      growth: 8,
      status: 'active',
    },
    {
      id: 'm4',
      name: 'Inorbit Mall',
      location: 'Hyderabad',
      foodCourts: 2,
      kitchens: 18,
      revenue: 189000,
      orders: 501,
      growth: -3,
      status: 'active',
    },
  ]

  const pendingSettlements = [
    {
      id: 's1',
      kitchen: 'Burger House',
      mall: 'Phoenix Mall',
      amount: 45230,
      days: 2,
      status: 'pending',
    },
    {
      id: 's2',
      kitchen: 'Pizza Palace',
      mall: 'Select City Walk',
      amount: 38900,
      days: 1,
      status: 'pending',
    },
    {
      id: 's3',
      kitchen: 'Sushi Bar',
      mall: 'Forum Mall',
      amount: 32100,
      days: 3,
      status: 'pending',
    },
    {
      id: 's4',
      kitchen: 'Taco Fiesta',
      mall: 'Phoenix Mall',
      amount: 18500,
      days: 1,
      status: 'pending',
    },
    {
      id: 's5',
      kitchen: 'Noodle Station',
      mall: 'Inorbit Mall',
      amount: 10500,
      days: 4,
      status: 'urgent',
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-600/10 text-green-700 border-green-200">
            Active
          </Badge>
        )
      case 'pending':
        return (
          <Badge className="bg-orange-600/10 text-orange-700 border-orange-200">
            Pending
          </Badge>
        )
      case 'urgent':
        return (
          <Badge className="bg-red-600/10 text-red-700 border-red-200">
            Urgent
          </Badge>
        )
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-slate-200">
      {/* Sidebar - Responsive HUD feel */}
      <aside className="w-24 lg:w-72 bg-white border-r border-slate-200/60 flex flex-col sticky top-0 h-screen z-20">
        <div className="p-8 border-b border-slate-100/80">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-950 rounded-[1.25rem] shadow-lg shadow-slate-200 ring-4 ring-slate-50">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div className="hidden lg:block">
              <h1 className="text-xl font-black tracking-tight text-slate-950">
                Eateasy
              </h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Platform Admin
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 lg:p-6 space-y-2 mt-4">
          <NavItem
            href="/s"
            icon={<LayoutDashboard />}
            label="Dashboard"
            active
          />
          <NavItem href="/s/payments" icon={<DollarSign />} label="Payments" />
          <NavItem href="/s/logs" icon={<FileText />} label="Activity Logs" />
        </nav>

        <div className="p-6 border-t border-slate-100/80">
          <button className="group flex items-center justify-center lg:justify-start gap-4 px-5 py-4 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-[1.25rem] w-full font-black uppercase tracking-widest text-[10px]">
            <LogOut className="h-5 w-5" />
            <span className="hidden lg:block">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]">
        <div className="p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto">
          {/* Header with Title & Action */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mb-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-950 leading-none">
                Platform <span className="text-slate-300">Overview</span>
              </h2>
              <div className="flex items-center gap-2 mt-4">
                <span className="flex h-2 w-2 rounded-full bg-blue-500" />
                <p className="text-slate-500 font-bold text-sm tracking-tight">
                  Ecosystem Monitoring Active
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="rounded-2xl h-12 px-6 font-black uppercase tracking-widest text-[10px] border-slate-200 hover:bg-white shadow-sm bg-white/50 backdrop-blur-sm"
              >
                All Malls
              </Button>
              <Button className="rounded-2xl h-12 px-6 font-black uppercase tracking-widest text-[10px] bg-slate-950 hover:bg-slate-800 text-white gap-3 shadow-2xl shadow-slate-950/20 group">
                Settlement Inbox
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-12">
            {/* HUD Stats Area - Standardized Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              <PrimaryStatCard
                icon={<UtensilsCrossed className="h-6 w-6 text-orange-600" />}
                bgColor="bg-orange-50"
                label="ACTIVE KITCHENS"
                value={stats.activeKitchens.toString()}
                subValue="TOTAL ACTIVE UNITS"
                subColor="text-orange-600"
              />

              <PrimaryStatCard
                icon={<AlertCircle className="h-6 w-6 text-red-600" />}
                bgColor="bg-red-50"
                label="PENDING APPROVALS"
                value={stats.pendingSettlements.toString()}
                subValue="AWAITING CONFIRMATION"
                subColor="text-red-600"
              />
            </div>

            {/* Secondary Stats Grid - Standardized with primary cards */}
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: 'Food Courts',
                  value: stats.totalFoodCourts,
                  icon: Store,
                },
                {
                  title: 'Kitchens',
                  value: `${stats.activeKitchens}/${stats.totalKitchens}`,
                  icon: UtensilsCrossed,
                },
                {
                  title: 'Today Orders',
                  value: stats.platformOrders.toLocaleString(),
                  icon: ShoppingBag,
                },
                {
                  title: 'User Base',
                  value: stats.totalUsers.toLocaleString(),
                  icon: Users,
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-200/60 p-6 md:p-8 rounded-[2.5rem] shadow-sm flex flex-col justify-between min-h-[180px]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-3 bg-slate-50 rounded-2xl shadow-inner shrink-0">
                      <stat.icon className="h-5 w-5 text-slate-800" />
                    </div>
                    <Badge
                      variant="outline"
                      className="border-slate-100 font-black text-[9px] tracking-widest text-slate-400 px-3 py-1 shrink-0 uppercase mt-1"
                    >
                      {stat.title}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-slate-950 tracking-tighter leading-none">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Top Performing Malls */}
            <Card className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-2xl font-black text-slate-900">
                  Top Performing Malls
                </CardTitle>
                <CardDescription className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">
                  Ranked by Daily Revenue
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-4">
                <div className="space-y-4">
                  {topMalls.map((mall, index) => (
                    <div
                      key={mall.id}
                      className="flex items-center justify-between p-6 rounded-3xl border border-slate-100 bg-slate-50/30 hover:bg-white transition-all"
                    >
                      <div className="flex items-center gap-6">
                        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-slate-200 font-black text-slate-900 shadow-sm">
                          #{index + 1}
                        </div>
                        <div>
                          <p className="font-black text-lg text-slate-900 flex items-center gap-3">
                            {mall.name}
                            {getStatusBadge(mall.status)}
                          </p>
                          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">
                            {mall.location} • {mall.foodCourts} COURTS •{' '}
                            {mall.kitchens} KITCHENS
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-xl text-slate-900">
                          ₹{mall.revenue.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-3 text-xs justify-end mt-1">
                          <span className="font-bold text-slate-400">
                            {mall.orders} ORD
                          </span>
                          <span
                            className={`font-black flex items-center gap-1 ${mall.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}
                          >
                            {mall.growth >= 0 ? '+' : ''}
                            {mall.growth}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Settlements */}
            <Card className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-2xl font-black text-slate-900">
                    Pending Settlements
                  </CardTitle>
                  <CardDescription className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">
                    Awaiting platforms confirmation
                  </CardDescription>
                </div>
                <Badge className="bg-slate-900 text-white font-black px-4 py-1.5 rounded-full text-xs tracking-widest">
                  {stats.pendingSettlements} PENDING
                </Badge>
              </CardHeader>
              <CardContent className="p-8 pt-4">
                <div className="space-y-4">
                  {pendingSettlements.map((settlement) => (
                    <div
                      key={settlement.id}
                      className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl border border-slate-200 bg-white gap-8"
                    >
                      <div className="flex items-center gap-6 flex-1">
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-900/10">
                          <DollarSign className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-black text-lg text-slate-900 flex items-center gap-3">
                            {settlement.kitchen}
                            {getStatusBadge(settlement.status)}
                          </p>
                          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">
                            {settlement.mall} • REQUESTED {settlement.days} DAYS
                            AGO
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-right">
                          <p className="font-black text-2xl text-slate-900">
                            ₹{settlement.amount.toLocaleString()}
                          </p>
                          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mt-1 text-center">
                            PAYOUT AMOUNT
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

// Reusable Components

function NavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: string
  icon: React.ReactNode
  label: string
  active?: boolean
}) {
  return (
    <a
      href={href}
      className={`flex items-center gap-4 px-5 py-4 rounded-[1.25rem] group ${
        active
          ? 'bg-slate-950 text-white shadow-xl shadow-slate-200'
          : 'text-slate-400 hover:bg-slate-50 hover:text-slate-950 border border-transparent hover:border-slate-100'
      }`}
    >
      <div
        className={`${active ? 'text-white' : 'group-hover:text-slate-950'}`}
      >
        {icon}
      </div>
      <span className="hidden lg:block text-[11px] font-black uppercase tracking-[0.1em]">
        {label}
      </span>
    </a>
  )
}

function PrimaryStatCard({
  icon,
  bgColor,
  label,
  value,
  subValue,
  subColor,
  subIcon,
}: {
  icon: React.ReactNode
  bgColor: string
  label: string
  value: string
  subValue: string
  subColor: string
  subIcon?: React.ReactNode
}) {
  return (
    <Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white min-w-0">
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className={`p-4 ${bgColor} rounded-2xl shadow-inner shrink-0`}>
            {icon}
          </div>
          <Badge
            variant="outline"
            className="font-black border-slate-100 text-[10px] tracking-widest text-slate-400 shrink-0"
          >
            {label}
          </Badge>
        </div>
        <div className="space-y-1 overflow-hidden">
          <p className="text-2xl md:text-3xl font-black text-slate-950 tracking-tighter">
            {value}
          </p>
          <div className={`flex items-center gap-1.5 ${subColor}`}>
            {subIcon}
            <p className="text-[10px] font-black uppercase tracking-widest">
              {subValue}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
