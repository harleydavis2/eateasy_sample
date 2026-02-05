import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { Bell, ChefHat, LayoutDashboard, ListOrdered, Menu as MenuIcon, LogOut } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/orders')({
    component: KitchenOrdersPage,
})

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
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <ChefHat className="h-6 w-6" />
                        <h1 className="text-lg font-bold">Kitchen Panel</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a
                        href="/k"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    <a
                        href="/k/orders"
                        className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
                    >
                        <ListOrdered className="h-5 w-5" />
                        <span>Orders Queue</span>
                    </a>
                    <a
                        href="/k/menu"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <MenuIcon className="h-5 w-5" />
                        <span>Menu Management</span>
                    </a>
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors w-full">
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold">Kitchen Dashboard</h2>
                        <Button variant="ghost" size="icon">
                            <Bell className="h-5 w-5" />
                            <span className="sr-only">Notifications</span>
                        </Button>
                    </div>

                    {/* Active Orders Section */}
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-4">Active Orders</h3>

                        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
                            <TabsList>
                                <TabsTrigger value="active">Active Queue</TabsTrigger>
                                <TabsTrigger value="history">History</TabsTrigger>
                            </TabsList>

                            <TabsContent value="active" className="mt-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* New Orders Column */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge variant="secondary" className="text-lg px-3 py-1">
                                                {newOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-semibold">New Orders</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {newOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-blue-500">
                                                    <CardContent className="p-4">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <div>
                                                                <p className="font-bold text-lg">{order.id}</p>
                                                                <p className="text-sm text-gray-600">{order.table}</p>
                                                            </div>
                                                            <span className="text-xs text-gray-500">{order.time}</span>
                                                        </div>

                                                        <ul className="space-y-1 mb-4">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm">
                                                                    • {item}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        <div className="flex gap-2">
                                                            <Button variant="destructive" size="sm" className="flex-1">
                                                                Reject
                                                            </Button>
                                                            <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                                                                Accept
                                                            </Button>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Preparing Column */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge
                                                variant="secondary"
                                                className="text-lg px-3 py-1 bg-yellow-100 text-yellow-800"
                                            >
                                                {preparingOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-semibold">Preparing</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {preparingOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-yellow-500">
                                                    <CardContent className="p-4">
                                                        <div className="mb-3">
                                                            <p className="font-bold text-lg">{order.id}</p>
                                                            <p className="text-sm text-gray-600">{order.table}</p>
                                                        </div>

                                                        <ul className="space-y-1 mb-4">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm">
                                                                    • {item}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        {order.readyToServe && (
                                                            <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700">
                                                                <Bell className="h-4 w-4 mr-2" />
                                                                Ready to Serve
                                                            </Button>
                                                        )}
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Ready Column */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge
                                                variant="secondary"
                                                className="text-lg px-3 py-1 bg-green-100 text-green-800"
                                            >
                                                {readyOrders.length}
                                            </Badge>
                                            <h4 className="text-lg font-semibold">Ready</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {readyOrders.map((order) => (
                                                <Card key={order.id} className="border-l-4 border-l-green-500">
                                                    <CardContent className="p-4">
                                                        <div className="mb-3">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <p className="font-bold text-lg">{order.id}</p>
                                                                <Badge className="bg-green-600">{order.badge}</Badge>
                                                            </div>
                                                            <p className="text-sm text-gray-600">{order.table}</p>
                                                        </div>

                                                        <ul className="space-y-1 mb-4">
                                                            {order.items.map((item, idx) => (
                                                                <li key={idx} className="text-sm">
                                                                    • {item}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        {order.delivered && (
                                                            <div className="flex items-center gap-2 text-green-600 text-sm">
                                                                <svg
                                                                    className="h-4 w-4"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth={2}
                                                                        d="M5 13l4 4L19 7"
                                                                    />
                                                                </svg>
                                                                <span>Delivered</span>
                                                            </div>
                                                        )}
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="history">
                                <div className="text-center py-12 text-gray-500">
                                    <p>Order history will be displayed here</p>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </main>
        </div>
    )
}
