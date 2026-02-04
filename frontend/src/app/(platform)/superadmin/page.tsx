'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    DollarSign,
    Building,
    AlertCircle,
    Globe,
    Store,
    UtensilsCrossed,
    Users,
    ShoppingBag,
    TrendingUp,
    TrendingDown,
    CheckCircle2,
    Clock,
    ArrowRight,
    Percent
} from 'lucide-react';

export default function SuperAdminPage() {
    // Mock data - replace with real data from API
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
        commissionRate: 5
    };

    const topMalls = [
        { id: 'm1', name: 'Phoenix Mall', location: 'Mumbai', foodCourts: 4, kitchens: 32, revenue: 345000, orders: 892, growth: 18, status: 'active' },
        { id: 'm2', name: 'Select City Walk', location: 'Delhi', foodCourts: 3, kitchens: 28, revenue: 298000, orders: 756, growth: 12, status: 'active' },
        { id: 'm3', name: 'Forum Mall', location: 'Bangalore', foodCourts: 3, kitchens: 24, revenue: 267000, orders: 698, growth: 8, status: 'active' },
        { id: 'm4', name: 'Inorbit Mall', location: 'Hyderabad', foodCourts: 2, kitchens: 18, revenue: 189000, orders: 501, growth: -3, status: 'active' },
    ];

    const pendingSettlements = [
        { id: 's1', kitchen: 'Burger House', mall: 'Phoenix Mall', amount: 45230, days: 2, status: 'pending' },
        { id: 's2', kitchen: 'Pizza Palace', mall: 'Select City Walk', amount: 38900, days: 1, status: 'pending' },
        { id: 's3', kitchen: 'Sushi Bar', mall: 'Forum Mall', amount: 32100, days: 3, status: 'pending' },
        { id: 's4', kitchen: 'Taco Fiesta', mall: 'Phoenix Mall', amount: 18500, days: 1, status: 'pending' },
        { id: 's5', kitchen: 'Noodle Station', mall: 'Inorbit Mall', amount: 10500, days: 4, status: 'urgent' },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active': return <Badge className="bg-green-600">Active</Badge>;
            case 'pending': return <Badge className="bg-orange-600">Pending</Badge>;
            case 'urgent': return <Badge className="bg-red-600">Urgent</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Platform Overview</h2>
                    <p className="text-muted-foreground mt-1">Monitor the entire Eateasy ecosystem</p>
                </div>
                <div className="flex gap-2">
                    <Link href="/superadmin/malls">
                        <Button variant="outline" className="w-full md:w-auto">
                            View All Malls
                        </Button>
                    </Link>
                    <Link href="/superadmin/payments">
                        <Button className="w-full md:w-auto">
                            Settlement Requests <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Primary Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Total Platform Revenue */}
                <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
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

                {/* Active Malls */}
                <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Malls</CardTitle>
                        <Building className="h-5 w-5 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">{stats.activeMalls}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.pendingMalls} pending approval
                        </p>
                    </CardContent>
                </Card>

                {/* Pending Settlements */}
                <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Settlements</CardTitle>
                        <AlertCircle className="h-5 w-5 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-red-600">{stats.pendingSettlements}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            ₹{stats.settlementAmount.toLocaleString()} to process
                        </p>
                    </CardContent>
                </Card>

                {/* Commission Earned */}
                <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Commission Earned</CardTitle>
                        <Percent className="h-5 w-5 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">₹{stats.commissionEarned.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.commissionRate}% platform fee
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Secondary Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Food Courts</CardTitle>
                        <Store className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.totalFoodCourts}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across all malls</p>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Kitchens</CardTitle>
                        <UtensilsCrossed className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">{stats.activeKitchens}/{stats.totalKitchens}</div>
                        <p className="text-xs text-muted-foreground mt-1">Active kitchens</p>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Platform Orders</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-cyan-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-cyan-600">{stats.platformOrders.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">Today's total</p>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-pink-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-pink-600">{stats.totalUsers.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">Registered customers</p>
                    </CardContent>
                </Card>
            </div>

            {/* Top Performing Malls */}
            <Card>
                <CardHeader>
                    <CardTitle>Top Performing Malls</CardTitle>
                    <CardDescription>Ranked by today's revenue and order volume</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {topMalls.map((mall, index) => (
                            <div
                                key={mall.id}
                                className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 font-bold text-primary">
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <p className="font-semibold flex items-center gap-2">
                                            {mall.name}
                                            {getStatusBadge(mall.status)}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {mall.location} • {mall.foodCourts} food courts • {mall.kitchens} kitchens
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">₹{mall.revenue.toLocaleString()}</p>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-muted-foreground">{mall.orders} orders</span>
                                        <span className={`flex items-center gap-1 ${mall.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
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
                    <div className="mt-4 text-center">
                        <Link href="/superadmin/malls">
                            <Button variant="outline" className="w-full md:w-auto">
                                View All Malls
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>

            {/* Pending Settlements */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Pending Settlement Requests</CardTitle>
                            <CardDescription>Kitchen payout requests awaiting approval</CardDescription>
                        </div>
                        <Badge variant="destructive" className="text-lg px-3 py-1">
                            {stats.pendingSettlements} Pending
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {pendingSettlements.map((settlement) => (
                            <div
                                key={settlement.id}
                                className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors gap-4"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-orange-500/10">
                                        <DollarSign className="h-6 w-6 text-orange-500" />
                                    </div>
                                    <div>
                                        <p className="font-semibold flex items-center gap-2">
                                            {settlement.kitchen}
                                            {getStatusBadge(settlement.status)}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {settlement.mall} • Requested {settlement.days} days ago
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="font-bold text-lg">₹{settlement.amount.toLocaleString()}</p>
                                        <p className="text-xs text-muted-foreground">Settlement amount</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button size="sm" variant="outline" className="text-red-600">
                                            Reject
                                        </Button>
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                            <CheckCircle2 className="h-4 w-4 mr-1" />
                                            Approve
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 text-center">
                        <Link href="/superadmin/payments">
                            <Button variant="outline" className="w-full md:w-auto">
                                View All Settlement Requests
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
