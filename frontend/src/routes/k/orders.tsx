import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { Bell, ChefHat, LayoutDashboard, ListOrdered, Menu as MenuIcon, LogOut, Check } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/orders')({
    component: KitchenOrdersPage,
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

function KitchenOrdersPage() {
    const [activeTab, setActiveTab] = useState('active')

    // Mock data for orders
    const newOrders = [
        {
            id: '#101',
            table: 'Table: T-12',
            time: '2 mins ago',
            items: ['Whopper x2', 'Fries'],
        },
    ]

    const preparingOrders = [
        {
            id: '#102',
            table: 'Table: T-05',
            items: ['Chicken Royale'],
            readyToServe: true,
        },
    ]

    const readyOrders = [
        {
            id: '#103',
            badge: 'READY',
            table: 'Table: T-08',
            items: ['Veggie Bean Burger'],
            delivered: true,
        },
    ]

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
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    <a
                        href="/k/orders"
                        className="flex items-center gap-3 px-4 py-3 bg-orange-50 text-orange-900 rounded-xl font-medium shadow-sm ring-1 ring-orange-100"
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
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Orders Queue</h2>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-orange-50">
                            <Bell className="h-5 w-5 text-gray-600" />
                            <span className="sr-only">Notifications</span>
                        </Button>
                    </div>

                    {/* Active Orders Section */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="mb-6"
                    >
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
                            <TabsList className="bg-white/50 backdrop-blur-sm p-1 rounded-xl border border-gray-200/50">
                                <TabsTrigger value="active" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Active Queue</TabsTrigger>
                                <TabsTrigger value="history" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">History</TabsTrigger>
                            </TabsList>

                            <TabsContent value="active" className="mt-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* New Orders Column */}
                                    <motion.div variants={item} className="flex flex-col h-full bg-gray-50/50 rounded-xl p-4 border border-dashed border-gray-200">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge variant="secondary" className="text-sm px-2.5 py-0.5 bg-blue-100 text-blue-700 hover:bg-blue-200">
                                                {newOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-bold text-gray-700">New Orders</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {newOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm min-h-[240px] flex flex-col justify-between">
                                                    <CardContent className="p-4">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="font-bold text-lg text-gray-900">{order.id}</span>
                                                                    <span className="animate-pulse w-2 h-2 rounded-full bg-blue-500"></span>
                                                                </div>
                                                                <p className="text-sm text-gray-500 font-medium">{order.table}</p>
                                                            </div>
                                                            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{order.time}</span>
                                                        </div>

                                                        <ul className="space-y-2">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400" />
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                        {/* Actions Removed as requested */}
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Preparing Column */}
                                    <motion.div variants={item} className="flex flex-col h-full bg-gray-50/50 rounded-xl p-4 border border-dashed border-gray-200">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge
                                                variant="secondary"
                                                className="text-sm px-2.5 py-0.5 bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                                            >
                                                {preparingOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-bold text-gray-700">Preparing</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {preparingOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-yellow-500 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm min-h-[240px] flex flex-col justify-between">
                                                    <CardContent className="p-4">
                                                        <div className="mb-3">
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-bold text-lg text-gray-900">{order.id}</p>
                                                                <span className="animate-pulse w-2 h-2 rounded-full bg-yellow-500"></span>
                                                            </div>
                                                            <p className="text-sm text-gray-500 font-medium">{order.table}</p>
                                                        </div>

                                                        <ul className="space-y-2 mb-4">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400" />
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        {order.readyToServe && (
                                                            <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 shadow-md shadow-purple-500/20 text-white font-medium rounded-lg h-9">
                                                                <Bell className="h-4 w-4 mr-2" />
                                                                Mark as Ready
                                                            </Button>
                                                        )}
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Ready Column */}
                                    <motion.div variants={item} className="flex flex-col h-full bg-gray-50/50 rounded-xl p-4 border border-dashed border-gray-200">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge
                                                variant="secondary"
                                                className="text-sm px-2.5 py-0.5 bg-green-100 text-green-800 hover:bg-green-200"
                                            >
                                                {readyOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-bold text-gray-700">Ready</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {readyOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm min-h-[240px] flex flex-col justify-between">
                                                    <CardContent className="p-4">
                                                        <div className="mb-3">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <p className="font-bold text-lg text-gray-900">{order.id}</p>
                                                                <Badge className="bg-green-600 text-[10px] px-1.5 h-5">{order.badge}</Badge>
                                                            </div>
                                                            <p className="text-sm text-gray-500 font-medium">{order.table}</p>
                                                        </div>

                                                        <ul className="space-y-2 mb-4">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400" />
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        {order.delivered && (
                                                            <div className="flex items-center gap-2 text-green-600 text-sm font-semibold bg-green-50 p-2 rounded-lg border border-green-100 justify-center">
                                                                <Check className="h-4 w-4" />
                                                                <span>Delivered</span>
                                                            </div>
                                                        )}
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </TabsContent>

                            <TabsContent value="history">
                                <motion.div variants={item} className="text-center py-20 bg-white/50 border border-dashed border-gray-200 rounded-xl">
                                    <p className="text-gray-500">Order history will be displayed here</p>
                                </motion.div>
                            </TabsContent>
                        </Tabs>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
