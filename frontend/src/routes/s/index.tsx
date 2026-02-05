import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import {
  Building2,
  LayoutDashboard,
  DollarSign,
  FileText,
  LogOut,
  Building,
  AlertCircle,
  Store,
  UtensilsCrossed,
  Users,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  ArrowRight,
  Percent,
} from 'lucide-react'

export const Route = createFileRoute('/s/')({
  component: SuperAdminDashboard,
})

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
}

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
        return <Badge className="bg-green-600/10 text-green-700 border-green-200">Active</Badge>
      case 'pending':
        return <Badge className="bg-orange-600/10 text-orange-700 border-orange-200">Pending</Badge>
      case 'urgent':
        return <Badge className="bg-red-600/10 text-red-700 border-red-200">Urgent</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-purple-50/20 font-sans">
      {/* Sidebar - Sticky & Glass */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
        <div className="p-6 border-b border-gray-200/50">
          <div className="flex items-center gap-2 text-primary">
            <div className="p-2 bg-purple-100 rounded-xl">
              <Building2 className="h-6 w-6 text-purple-600" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Platform Admin</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/s"
            className="flex items-center gap-3 px-4 py-3 bg-purple-50 text-purple-900 rounded-xl font-medium shadow-sm ring-1 ring-purple-100"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/s/payments"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <DollarSign className="h-5 w-5" />
            <span>Payments</span>
          </a>
          <a
            href="/s/logs"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <FileText className="h-5 w-5" />
            <span>Activity Logs</span>
          </a>
        </nav>

        <div className="p-4 border-t border-gray-200/50">
          <button className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full font-medium">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-[1600px] mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">Platform Overview</h2>
              <p className="text-gray-500 mt-1">Monitor the entire Eateasy ecosystem</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="w-full md:w-auto bg-white/50 backdrop-blur-sm shadow-sm hover:bg-white/80">
                View All Malls
              </Button>
              <Button className="w-full md:w-auto gap-2 shadow-lg shadow-purple-500/20">
                Settlement Requests <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {/* Primary Stats Grid */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {/* Custom Motion Cards for Stats */}
              <motion.div variants={item} className="h-full">
                <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
                    <DollarSign className="h-5 w-5 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl xl:text-3xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</div>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      +{stats.revenueGrowth}% from last month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={item} className="h-full">
                <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Malls</CardTitle>
                    <Building className="h-5 w-5 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl xl:text-3xl font-bold text-blue-600">{stats.activeMalls}</div>
                    <p className="text-xs text-gray-500 mt-1">{stats.pendingMalls} pending approval</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={item} className="h-full">
                <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Settlements</CardTitle>
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl xl:text-3xl font-bold text-red-600">{stats.pendingSettlements}</div>
                    <p className="text-xs text-gray-500 mt-1">₹{stats.settlementAmount.toLocaleString()} to process</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={item} className="h-full">
                <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Commission Earned</CardTitle>
                    <Percent className="h-5 w-5 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl xl:text-3xl font-bold text-yellow-600">₹{stats.commissionEarned.toLocaleString()}</div>
                    <p className="text-xs text-gray-500 mt-1">{stats.commissionRate}% platform fee</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Secondary Stats Grid */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Food Courts", value: stats.totalFoodCourts, icon: Store, color: "purple", sub: "Across all malls" },
                { title: "Total Kitchens", value: `${stats.activeKitchens}/${stats.totalKitchens}`, icon: UtensilsCrossed, color: "orange", sub: "Active kitchens" },
                { title: "Platform Orders", value: stats.platformOrders.toLocaleString(), icon: ShoppingBag, color: "cyan", sub: "Today's total" },
                { title: "Total Users", value: stats.totalUsers.toLocaleString(), icon: Users, color: "pink", sub: "Registered customers" }
              ].map((stat, i) => (
                <motion.div key={i} variants={item} className="h-full">
                  <Card className="hover:shadow-md transition-all bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <stat.icon className={`h-4 w-4 text-${stat.color}-500`} />
                    </CardHeader>
                    <CardContent>
                      <div className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</div>
                      <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Top Performing Malls */}
            <motion.div variants={item}>
              <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                <CardHeader>
                  <CardTitle>Top Performing Malls</CardTitle>
                  <CardDescription>Ranked by today's revenue and order volume</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topMalls.map((mall, index) => (
                      <div
                        key={mall.id}
                        className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 font-bold text-blue-600 ring-4 ring-blue-50/50">
                            #{index + 1}
                          </div>
                          <div>
                            <p className="font-semibold flex items-center gap-2 text-gray-900">
                              {mall.name}
                              {getStatusBadge(mall.status)}
                            </p>
                            <p className="text-sm text-gray-500">
                              {mall.location} • {mall.foodCourts} food courts • {mall.kitchens} kitchens
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg text-gray-900">₹{mall.revenue.toLocaleString()}</p>
                          <div className="flex items-center gap-2 text-sm justify-end">
                            <span className="text-gray-500">{mall.orders} orders</span>
                            <span
                              className={`flex items-center gap-1 font-medium ${mall.growth >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}
                            >
                              {mall.growth >= 0 ? (
                                <>
                                  <TrendingUp className="h-3 w-3" />
                                  +{mall.growth}%
                                </>
                              ) : (
                                <>
                                  <TrendingDown className="h-3 w-3" />
                                  {mall.growth}%
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pending Settlements */}
            <motion.div variants={item}>
              <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Pending Settlement Requests</CardTitle>
                      <CardDescription>Kitchen payout requests awaiting approval</CardDescription>
                    </div>
                    <Badge variant="destructive" className="text-lg px-3 py-1 shadow-md shadow-red-500/20">
                      {stats.pendingSettlements} Pending
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingSettlements.map((settlement) => (
                      <div
                        key={settlement.id}
                        className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all gap-4"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-50 text-orange-600">
                            <DollarSign className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-semibold flex items-center gap-2 text-gray-900">
                              {settlement.kitchen}
                              {getStatusBadge(settlement.status)}
                            </p>
                            <p className="text-sm text-gray-500">
                              {settlement.mall} • Requested {settlement.days} days ago
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-bold text-lg text-gray-900">₹{settlement.amount.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">Settlement amount</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                              Reject
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/20">
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
