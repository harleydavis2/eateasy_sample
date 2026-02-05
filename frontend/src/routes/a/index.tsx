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
    CheckCircle2,
    ArrowRight,
    AlertCircle,
    Activity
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
        totalRevenue: 450000,
        revenueLabel: 'Monthly Revenue (Rent/Comm)',
        activeFoodCourts: 3,
        totalFoodCourts: 4,
        activeKitchens: 12,
        totalKitchens: 15,
        occupancyRate: 80,
    }

    const tenantStatus = [
        { name: 'Burger House', location: 'Food Court A', status: 'active', rentStatus: 'Paid' },
        { name: 'Pizza Palace', location: 'Food Court A', status: 'active', rentStatus: 'Paid' },
        { name: 'Sushi Bar', location: 'Food Court B', status: 'active', rentStatus: 'Paid' },
        { name: 'Taco Fiesta', location: 'Food Court B', status: 'maintenance', rentStatus: 'Pending' },
        { name: 'Noodle Station', location: 'Food Court C', status: 'active', rentStatus: 'Paid' },
    ]

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return <Badge className="bg-green-600/10 text-green-700 border-green-200">Operational</Badge>
            case 'maintenance':
                return <Badge className="bg-orange-600/10 text-orange-700 border-orange-200">Maintenance</Badge>
            case 'closed':
                return <Badge className="bg-gray-600/10 text-gray-700 border-gray-200">Closed</Badge>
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
                        <div className="p-2 bg-blue-100 rounded-xl">
                            <Building2 className="h-6 w-6 text-blue-600" />
                        </div>
                        <h1 className="text-lg font-bold tracking-tight">Mall Admin</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a href="/a" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-900 rounded-xl font-medium shadow-sm ring-1 ring-blue-100">
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    {/* Navigation Items */}
                    {[
                        { href: "/a/foodcourts", icon: Store, label: "Food Courts" },
                        { href: "/a/kitchens", icon: UtensilsCrossed, label: "Kitchens" },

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
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Operational Overview</h2>
                                <p className="text-gray-500 mt-1">Manage mall occupancy and facilities</p>
                            </div>
                            <div className="flex gap-3">
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-6"
                    >
                        {/* Operational Stats Grid */}
                        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
                            <motion.div variants={item} className="h-full">
                                <Card className="border-l-4 border-l-blue-500 shadow-sm bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <p className="text-sm font-medium text-gray-500 uppercase">Food Courts</p>
                                            <Store className="h-5 w-5 text-blue-500" />
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-4xl font-bold text-gray-900">{stats.activeFoodCourts}/{stats.totalFoodCourts}</p>
                                            <span className="text-sm text-green-600 font-medium">Active</span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">Operational zones</p>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            <motion.div variants={item} className="h-full">
                                <Card className="border-l-4 border-l-purple-500 shadow-sm bg-white/60 backdrop-blur-sm h-full flex flex-col justify-between">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <p className="text-sm font-medium text-gray-500 uppercase">Kitchen Occupancy</p>
                                            <UtensilsCrossed className="h-5 w-5 text-purple-500" />
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-4xl font-bold text-gray-900">{stats.activeKitchens}/{stats.totalKitchens}</p>
                                            <span className="text-sm text-purple-600 font-medium">{stats.occupancyRate}% Leased</span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">Tenant spaces occupied</p>
                                    </CardContent>
                                </Card>
                            </motion.div>


                        </div>


                    </motion.div>
                </div>
            </main>
        </div>
    )
}
