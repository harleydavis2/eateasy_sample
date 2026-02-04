'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    ArrowRight,
    Clock,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    DollarSign,
    Users,
    Timer,
    ChefHat
} from 'lucide-react';

export default function KitchenDashboard() {
    // Mock data - replace with real data from API
    const stats = {
        pendingOrders: 12,
        completedToday: 45,
        avgPrepTime: '8 min',
        todayRevenue: 12450,
        outOfStock: 2,
        activeCustomers: 28
    };

    const recentOrders = [
        { id: '#103', status: 'delivered', time: '5 mins ago', items: 3, amount: 450 },
        { id: '#102', status: 'preparing', time: '12 mins ago', items: 2, amount: 320 },
        { id: '#104', status: 'new', time: '15 mins ago', items: 5, amount: 680 },
        { id: '#101', status: 'ready', time: '18 mins ago', items: 1, amount: 150 },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-500';
            case 'ready': return 'bg-blue-500';
            case 'preparing': return 'bg-yellow-500';
            case 'new': return 'bg-orange-500';
            default: return 'bg-gray-500';
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'delivered': return <Badge className="bg-green-600">Delivered</Badge>;
            case 'ready': return <Badge className="bg-blue-600">Ready</Badge>;
            case 'preparing': return <Badge className="bg-yellow-600">Preparing</Badge>;
            case 'new': return <Badge className="bg-orange-600">New</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Kitchen Dashboard</h2>
                    <p className="text-muted-foreground mt-1">Monitor your kitchen performance in real-time</p>
                </div>
                <Link href="/kitchen/orders">
                    <Button size="lg" className="w-full md:w-auto">
                        View Active Orders <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Pending Orders - Urgent */}
                <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                        <Clock className="h-5 w-5 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-orange-600">{stats.pendingOrders}</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            Requires immediate attention
                        </p>
                    </CardContent>
                </Card>

                {/* Completed Orders */}
                <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{stats.completedToday}</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            +12% from yesterday
                        </p>
                    </CardContent>
                </Card>

                {/* Average Prep Time */}
                <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Prep Time</CardTitle>
                        <Timer className="h-5 w-5 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">{stats.avgPrepTime}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Target: 10 min
                        </p>
                    </CardContent>
                </Card>

                {/* Revenue */}
                <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
                        <DollarSign className="h-5 w-5 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600">₹{stats.todayRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.completedToday} orders
                        </p>
                    </CardContent>
                </Card>

                {/* Active Customers */}
                <Card className="border-l-4 border-l-cyan-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                        <Users className="h-5 w-5 text-cyan-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-cyan-600">{stats.activeCustomers}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Currently dining
                        </p>
                    </CardContent>
                </Card>

                {/* Out of Stock */}
                <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Items Out of Stock</CardTitle>
                        <ChefHat className="h-5 w-5 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-red-600">{stats.outOfStock}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Update menu availability
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Orders */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest order activity from your kitchen</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentOrders.map((order) => (
                            <div
                                key={order.id}
                                className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)} animate-pulse`} />
                                    <div>
                                        <p className="font-semibold">Order {order.id}</p>
                                        <p className="text-sm text-muted-foreground">{order.items} items • {order.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-bold">₹{order.amount}</span>
                                    {getStatusBadge(order.status)}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 text-center">
                        <Link href="/kitchen/orders">
                            <Button variant="outline" className="w-full md:w-auto">
                                View All Orders
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
