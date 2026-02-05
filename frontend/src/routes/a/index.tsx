import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import {
    Building2,
    LayoutDashboard,
    Store,
    UtensilsCrossed,
    Users as UsersIcon,
    Settings as SettingsIcon,
    LogOut,
    DollarSign,
    TrendingUp,
    ShoppingBag,
    AlertCircle,
    CheckCircle2,
    ArrowRight,
} from 'lucide-react'

export const Route = createFileRoute('/a/')({
    component: AdminDashboard,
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

function AdminDashboard() {
    const stats = {
        totalRevenue: 40000,
        revenueGrowth: 12.5,
        activeOrders: 64,
        ordersToday: 287,
        occupancy: 78,
        totalSeats: 450,
        occupiedSeats: 351,
        activeKitchens: 11,
        totalKitchens: 15,
        avgOrderValue: 385,
    }

    const topKitchens = [
        { name: 'Burger House', orders: 52, revenue: 18240, status: 'active', growth: 18 },
        { name: 'Pizza Palace', orders: 41, revenue: 14350, status: 'active', growth: 10 },
        { name: 'Sushi Bar', orders: 35, revenue: 19250, status: 'active', growth: 25 },
        { name: 'Taco Fiesta', orders: 29, revenue: 9870, status: 'busy', growth: -3 },
        { name: 'Noodle Station', orders: 27, revenue: 8910, status: 'active', growth: 14 },
    ]

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return <Badge className="bg-green-600/10 text-green-700 border-green-200 hover:bg-green-600/20">Active</Badge>
            case 'busy':
                return <Badge className="bg-orange-600/10 text-orange-700 border-orange-200 hover:bg-orange-600/20">Busy</Badge>
            case 'closed':
                return <Badge className="bg-gray-600/10 text-gray-700 border-gray-200 hover:bg-gray-600/20">Closed</Badge>
            default:
                return <Badge>Unknown</Badge>
        }
    }

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/20 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
                <div className="p-6 border-b border-gray-200/50">
                    <div className="flex items-center gap-2 text-primary">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <Building2 className="h-6 w-6" />
                        </div>
                        <h1 className="text-lg font-bold tracking-tight">Mall Admin</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a href="/a" className="flex items-center gap-3 px-4 py-3 bg-primary/5 text-primary rounded-xl font-medium shadow-sm ring-1 ring-primary/10">
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    {/* Navigation Items with Hover Effects */}
                    {[
                        { href: "/a/foodcourts", icon: Store, label: "Food Courts" },
                        { href: "/a/kitchens", icon: UtensilsCrossed, label: "Kitchens" },
                        { href: "/a/users", icon: UsersIcon, label: "Users" },
                        { href: "/a/settings", icon: SettingsIcon, label: "Settings" },
                    ].map((nav) => (
                        <a
                            key={nav.href}
                            href={nav.href}
                            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all duration-200"
                        >
                            <nav.icon className="h-5 w-5" />
                            <span>{nav.label}</span>
                        </a>
                    ))}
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
                <div className="p-8 max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Mall Dashboard</h2>
                                <p className="text-gray-500 mt-1">Real-time overview of operations</p>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline" className="bg-white/50 backdrop-blur-sm shadow-sm hover:bg-white/80 border-gray-200/60">Manage Food Courts</Button>
                                <Button className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                                    View Kitchens <ArrowRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-6"
                    >
                        {/* Stats Grid - 4 main cards */}
                        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { title: 'Total Revenue', value: stats.totalRevenue, prefix: '₹', icon: DollarSign, color: 'green', change: `+${stats.revenueGrowth}%` },
                                { title: 'Active Orders', value: stats.activeOrders, icon: ShoppingBag, color: 'orange', footer: 'Orders Today', footerVal: stats.ordersToday },
                                { title: 'Occupancy Rate', value: `${stats.occupancy}%`, icon: UsersIcon, color: 'blue', footer: 'Seats Occupied', footerVal: `${stats.occupiedSeats}/${stats.totalSeats}` },
                                { title: 'Active Kitchens', value: `${stats.activeKitchens}/${stats.totalKitchens}`, icon: UtensilsCrossed, color: 'purple', footer: 'Closed', footerVal: stats.totalKitchens - stats.activeKitchens },
                            ].map((stat, i) => (
                                <motion.div key={i} variants={item}>
                                    <Card className={`border-l-4 border-l-${stat.color}-500 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/60 backdrop-blur-sm border-t-white/50`}>
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between mb-2">
                                                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.title}</p>
                                                <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                                            </div>
                                            <p className={`text-4xl font-bold text-${stat.color}-600 tracking-tight`}>
                                                {stat.prefix && <span className="text-2xl align-top mr-1">{stat.prefix}</span>}
                                                {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-2 font-medium flex items-center gap-1">
                                                {stat.change ? (
                                                    <><TrendingUp className="h-3 w-3" /> {stat.change} from last month</>
                                                ) : (
                                                    <>{stat.footerVal} {stat.footer?.toLowerCase()}</>
                                                )}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Additional Metrics - 2 cards */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <motion.div variants={item}>
                                <Card className="shadow-sm hover:shadow-md transition-all bg-white/60 backdrop-blur-sm">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm font-medium text-gray-500">Avg Order Value</p>
                                            <DollarSign className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <p className="text-3xl font-bold text-gray-900">₹{stats.avgOrderValue}</p>
                                        <p className="text-xs text-gray-500 mt-1">Per transaction</p>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            <motion.div variants={item}>
                                <Card className="shadow-sm hover:shadow-md transition-all bg-white/60 backdrop-blur-sm">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm font-medium text-gray-500">Orders Today</p>
                                            <CheckCircle2 className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <p className="text-3xl font-bold text-gray-900">{stats.ordersToday}</p>
                                        <p className="text-xs text-gray-500 mt-1">Completed & active</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Top Performing Kitchens */}
                        <motion.div variants={item}>
                            <Card className="shadow-sm border-gray-200/60 transition-all bg-white/80 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle>Top Performing Kitchens</CardTitle>
                                    <CardDescription>Ranked by today's revenue and order volume</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {topKitchens.map((kitchen, index) => (
                                            <div
                                                key={kitchen.name}
                                                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all duration-200"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 font-bold text-blue-600 ring-4 ring-blue-50/50">
                                                        #{index + 1}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold flex items-center gap-2 text-gray-900">
                                                            {kitchen.name}
                                                            {getStatusBadge(kitchen.status)}
                                                        </p>
                                                        <p className="text-sm text-gray-500 font-medium">{kitchen.orders} orders today</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-lg text-gray-900">₹{kitchen.revenue.toLocaleString()}</p>
                                                    <p
                                                        className={`text-xs flex items-center gap-1 justify-end font-medium ${kitchen.growth >= 0 ? 'text-green-600' : 'text-red-600'
                                                            }`}
                                                    >
                                                        {kitchen.growth >= 0 ? (
                                                            <>
                                                                <TrendingUp className="h-3 w-3" />
                                                                +{kitchen.growth}%
                                                            </>
                                                        ) : (
                                                            <>
                                                                <AlertCircle className="h-3 w-3" />
                                                                {kitchen.growth}%
                                                            </>
                                                        )}
                                                    </p>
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
