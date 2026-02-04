'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    DollarSign,
    Store,
    Users,
    TrendingUp,
    UtensilsCrossed,
    ShoppingBag,
    AlertCircle,
    CheckCircle2,
    Clock,
    ArrowRight
} from 'lucide-react';

export default function AdminDashboard() {
    // Mock data - replace with real data from API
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
        peakHours: '12:30 PM - 2:30 PM'
    };

    const topKitchens = [
        { name: 'Burger House', orders: 52, revenue: 18240, status: 'active', growth: 18 },
        { name: 'Pizza Palace', orders: 41, revenue: 14350, status: 'active', growth: 10 },
        { name: 'Sushi Bar', orders: 35, revenue: 19250, status: 'active', growth: 25 },
        { name: 'Taco Fiesta', orders: 29, revenue: 9870, status: 'busy', growth: -3 },
        { name: 'Noodle Station', orders: 27, revenue: 8910, status: 'active', growth: 14 },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active': return <Badge className="bg-green-600">Active</Badge>;
            case 'busy': return <Badge className="bg-orange-600">Busy</Badge>;
            case 'closed': return <Badge className="bg-gray-600">Closed</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Mall Dashboard</h2>
                    <p className="text-muted-foreground mt-1">Overview of your food court operations</p>
                </div>
                <div className="flex gap-2">
                    <Link href="/admin/foodcourts">
                        <Button variant="outline" className="w-full md:w-auto">
                            Manage Food Courts
                        </Button>
                    </Link>
                    <Link href="/admin/kitchens">
                        <Button className="w-full md:w-auto">
                            View Kitchens <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Total Revenue */}
                <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-5 w-5 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            +{stats.revenueGrowth}% from last month
                        </p>
                    </CardContent>
                </Card>

                {/* Active Orders */}
                <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
                        <ShoppingBag className="h-5 w-5 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-orange-600">{stats.activeOrders}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.ordersToday} orders today
                        </p>
                    </CardContent>
                </Card>

                {/* Occupancy */}
                <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
                        <Users className="h-5 w-5 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">{stats.occupancy}%</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.occupiedSeats} of {stats.totalSeats} seats occupied
                        </p>
                    </CardContent>
                </Card>

                {/* Active Kitchens */}
                <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Kitchens</CardTitle>
                        <UtensilsCrossed className="h-5 w-5 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600">{stats.activeKitchens}/{stats.totalKitchens}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.totalKitchens - stats.activeKitchens} kitchens closed
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Additional Metrics */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{stats.avgOrderValue}</div>
                        <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Peak Hours</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.peakHours}</div>
                        <p className="text-xs text-muted-foreground mt-1">Highest traffic</p>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.ordersToday}</div>
                        <p className="text-xs text-muted-foreground mt-1">Completed & active</p>
                    </CardContent>
                </Card>
            </div>

            {/* Top Performing Kitchens */}
            <Card>
                <CardHeader>
                    <CardTitle>Top Performing Kitchens</CardTitle>
                    <CardDescription>Ranked by today's revenue and order volume</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {topKitchens.map((kitchen, index) => (
                            <div
                                key={kitchen.name}
                                className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 font-bold text-primary">
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <p className="font-semibold flex items-center gap-2">
                                            {kitchen.name}
                                            {getStatusBadge(kitchen.status)}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {kitchen.orders} orders today
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">₹{kitchen.revenue.toLocaleString()}</p>
                                    <p className={`text-xs flex items-center gap-1 justify-end ${kitchen.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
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
                    <div className="mt-4 text-center">
                        <Link href="/admin/kitchens">
                            <Button variant="outline" className="w-full md:w-auto">
                                View All Kitchens
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
