import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import {
    ArrowRight,
    Clock,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    DollarSign,
    Users,
    Timer,
    ChefHat,
    LayoutDashboard,
    ListOrdered,
    Menu as MenuIcon,
    LogOut,
} from 'lucide-react'

export const Route = createFileRoute('/k/')({
    component: KitchenDashboard,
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

function KitchenDashboard() {
    const stats = {
        pendingOrders: 12,
        completedToday: 45,
        avgPrepTime: '8 min',
        todayRevenue: 12450,
        outOfStock: 2,
        activeCustomers: 28,
    }

    const recentOrders = [
        { id: '#103', status: 'delivered', time: '5 mins ago', items: 3, amount: 450 },
        { id: '#102', status: 'preparing', time: '12 mins ago', items: 2, amount: 320 },
        { id: '#104', status: 'new', time: '15 mins ago', items: 5, amount: 680 },
        { id: '#101', status: 'ready', time: '18 mins ago', items: 1, amount: 150 },
    ]

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-500'
            case 'ready': return 'bg-blue-500'
            case 'preparing': return 'bg-yellow-500'
            case 'new': return 'bg-orange-500'
            default: return 'bg-gray-500'
        }
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'delivered': return <Badge className="bg-green-600/10 text-green-700 border-green-200">Delivered</Badge>
            case 'ready': return <Badge className="bg-blue-600/10 text-blue-700 border-blue-200">Ready</Badge>
            case 'preparing': return <Badge className="bg-yellow-600/10 text-yellow-700 border-yellow-200">Preparing</Badge>
            case 'new': return <Badge className="bg-orange-600/10 text-orange-700 border-orange-200">New</Badge>
            default: return <Badge>Unknown</Badge>
        }
    }

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-orange-50/20 font-sans">
            {/* Sidebar - Sticky & Glass */}
            <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
                <div className="p-6 border-b border-gray-200/50">
                    <div className="flex items-center gap-2 text-primary">
                        <div className="p-2 bg-orange-100 rounded-xl">
                            <ChefHat className="h-6 w-6 text-orange-600" />
                        </div>
                        <h1 className="text-lg font-bold tracking-tight">Kitchen Panel</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a
                        href="/k"
                        className="flex items-center gap-3 px-4 py-3 bg-orange-50 text-orange-900 rounded-xl font-medium shadow-sm ring-1 ring-orange-100"
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    <a
                        href="/k/orders"
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
                    >
                        <ListOrdered className="h-5 w-5" />
                        <span>Orders Queue</span>
                    </a>
                    <a
                        href="/k/menu"
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
                    >
                        <MenuIcon className="h-5 w-5" />
                        <span>Menu Management</span>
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
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Kitchen Dashboard</h2>
                            <p className="text-gray-500 mt-1">
                                Monitor your kitchen performance in real-time
                            </p>
                        </div>
                        <a href="/k/orders">
                            <Button size="lg" className="w-full md:w-auto shadow-lg shadow-orange-500/20 bg-orange-600 hover:bg-orange-700">
                                View Active Orders <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                    </motion.div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-6"
                    >
                        {/* Stats Grid */}
                        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                            {[
                                { title: 'Pending Orders', val: stats.pendingOrders, icon: Clock, color: 'orange', sub: 'Requires immediate attention', subIcon: AlertCircle },
                                { title: 'Completed Today', val: stats.completedToday, icon: CheckCircle2, color: 'green', sub: '+12% from yesterday', subIcon: TrendingUp },
                                { title: 'Avg Prep Time', val: stats.avgPrepTime, icon: Timer, color: 'blue', sub: 'Target: 10 min' },
                                { title: "Today's Revenue", val: `₹${stats.todayRevenue.toLocaleString()}`, icon: DollarSign, color: 'purple', sub: `${stats.completedToday} orders` },
                                { title: 'Active Customers', val: stats.activeCustomers, icon: Users, color: 'cyan', sub: 'Currently dining' },
                                { title: 'Items Out of Stock', val: stats.outOfStock, icon: ChefHat, color: 'red', sub: 'Update menu availability', subIcon: ChefHat },
                            ].map((stat, i) => (
                                <motion.div key={i} variants={item}>
                                    <Card className={`border-l-4 border-l-${stat.color}-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm `}>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                            <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                                        </CardHeader>
                                        <CardContent>
                                            <div className={`text-3xl font-bold text-${stat.color}-600`}>{stat.val}</div>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                {stat.subIcon && <stat.subIcon className="h-3 w-3" />}
                                                {stat.sub}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Recent Orders */}
                        <motion.div variants={item}>
                            <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                                <CardHeader>
                                    <CardTitle>Recent Orders</CardTitle>
                                    <CardDescription>Latest order activity from your kitchen</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all duration-200"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div
                                                        className={`w-3 h-3 rounded-full ${getStatusColor(order.status)} animate-pulse shadow-md shadow-${getStatusColor(order.status).replace('bg-', '')}/50`}
                                                    />
                                                    <div>
                                                        <p className="font-semibold text-gray-900">Order {order.id}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {order.items} items • {order.time}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <span className="font-bold text-gray-900">₹{order.amount}</span>
                                                    {getStatusBadge(order.status)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 text-center">
                                        <a href="/k/orders">
                                            <Button variant="outline" className="w-full md:w-auto hover:bg-orange-50 border-orange-200 text-orange-700">
                                                View All Orders
                                            </Button>
                                        </a>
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
