import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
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
  Filter,
  Download,
  UserPlus,
  Edit,
  UserX,
  Mail,
  Phone,
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
} from 'lucide-react'

export const Route = createFileRoute('/a/users')({
  component: UsersPage,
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

function UsersPage() {
  const stats = {
    totalUsers: 6,
    activeUsers: 5,
    customers: 4,
    newThisMonth: 3,
    totalRevenue: 32050,
  }

  const users = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43210',
      role: 'Customer',
      orders: 45,
      spent: 12450,
      lastOrder: '2 days ago',
      status: 'active',
      initials: 'RK',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 98765 43211',
      role: 'Customer',
      orders: 32,
      spent: 8900,
      lastOrder: '1 day ago',
      status: 'active',
      initials: 'PS',
    },
    {
      id: 3,
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 98765 43212',
      role: 'Customer',
      orders: 28,
      spent: 7200,
      lastOrder: '3 days ago',
      status: 'active',
      initials: 'AP',
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@email.com',
      phone: '+91 98765 43213',
      role: 'Customer',
      orders: 15,
      spent: 3500,
      lastOrder: '5 days ago',
      status: 'active',
      initials: 'SR',
    },
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/20 font-sans">
      {/* Sidebar - Sticky & Glass */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
        <div className="p-6 border-b border-gray-200/50">
          <div className="flex items-center gap-2 text-primary">
            <div className="p-2 bg-blue-100 rounded-xl">
              <Building2 className="h-6 w-6 text-blue-600" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">Mall Admin</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/a"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a
            href="/a/foodcourts"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <Store className="h-5 w-5" />
            <span>Food Courts</span>
          </a>
          <a
            href="/a/kitchens"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <UtensilsCrossed className="h-5 w-5" />
            <span>Kitchens</span>
          </a>
          <a
            href="/a/users"
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-900 rounded-xl font-medium shadow-sm ring-1 ring-blue-100"
          >
            <UsersIcon className="h-5 w-5" />
            <span>Users</span>
          </a>
          <a
            href="/a/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
          >
            <SettingsIcon className="h-5 w-5" />
            <span>Settings</span>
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
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">User Management</h2>
                <p className="text-gray-500 mt-1">Manage all users and their access</p>
              </div>
              <Button className="gap-2 shadow-lg shadow-blue-500/20">
                <UserPlus className="h-4 w-4" />
                Add New User
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {/* Stats */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {[
                { title: "Total Users", val: stats.totalUsers, sub: "All registered users", icon: UsersIcon, color: "blue" },
                { title: "Active Users", val: stats.activeUsers, sub: "Currently active", icon: CheckCircle, color: "green" },
                { title: "Customers", val: stats.customers, sub: "Customer accounts", icon: ShoppingBag, color: "purple" },
                { title: "New This Month", val: stats.newThisMonth, sub: "Recent signups", icon: Clock, color: "orange" },
                { title: "Total Revenue", val: `₹${stats.totalRevenue.toLocaleString()}`, sub: "From customers", icon: DollarSign, color: "yellow" },
              ].map((stat, i) => (
                <motion.div key={i} variants={item}>
                  <Card className={`border-l-4 border-l-${stat.color}-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                      </div>
                      <p className={`text-2xl xl:text-3xl font-bold text-${stat.color === 'yellow' ? 'yellow-600' : 'gray-900'} truncate`}>{stat.val}</p>
                      <p className="text-xs text-gray-500 mt-2">{stat.sub}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Search and Filters */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input placeholder="Search by name, email, or phone..." className="pl-10 h-11 bg-white/60 backdrop-blur-sm border-gray-200/50" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2 h-11 bg-white/60 border-gray-200/50">
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
                <Button variant="outline" className="gap-2 h-11 bg-white/60 border-gray-200/50">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </motion.div>

            {/* Users List */}
            <motion.div variants={item}>
              <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                <CardHeader>
                  <CardTitle>All Users</CardTitle>
                  <p className="text-sm text-gray-500">View and manage user accounts</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div
                        key={user.id}
                        className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all gap-4 duration-200"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100/50 rounded-full flex items-center justify-center font-bold text-blue-600 ring-4 ring-blue-50/50">
                            {user.initials}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h4 className="font-bold text-gray-900">{user.name}</h4>
                              <Badge className="bg-green-600/10 text-green-700 hover:bg-green-600/20 border-green-200">Active</Badge>
                              <Badge variant="secondary" className="bg-gray-100 text-gray-700">{user.role}</Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {user.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {user.phone}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-medium text-gray-500 bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                              <span className="flex items-center gap-1">
                                <ShoppingBag className="h-3 w-3" />
                                {user.orders} orders
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />
                                ₹{user.spent.toLocaleString()} spent
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                Last order: {user.lastOrder}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-end md:self-center">
                          <Button variant="outline" size="sm" className="gap-2 bg-white hover:bg-gray-50">
                            <Edit className="h-4 w-4" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="gap-2 text-orange-600 hover:text-orange-700 border-orange-200 hover:bg-orange-50/50">
                            <UserX className="h-4 w-4" />
                            Suspend
                          </Button>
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
