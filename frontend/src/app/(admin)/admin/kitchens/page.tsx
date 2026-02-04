'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    UtensilsCrossed,
    Search,
    Plus,
    MoreVertical,
    Edit,
    Power,
    Trash2,
    TrendingUp,
    TrendingDown,
    DollarSign,
    ShoppingBag
} from 'lucide-react';

export default function KitchensPage() {
    // Mock data - replace with real data from API
    const kitchens = [
        {
            id: 'k1',
            name: 'Burger House',
            foodCourt: 'Food Court A',
            status: 'active',
            orders: 45,
            revenue: 12450,
            rating: 4.5,
            growth: 15,
            manager: 'John Doe',
            phone: '+91 98765 43210'
        },
        {
            id: 'k2',
            name: 'Pizza Palace',
            foodCourt: 'Food Court A',
            status: 'active',
            orders: 38,
            revenue: 10890,
            rating: 4.7,
            growth: 8,
            manager: 'Jane Smith',
            phone: '+91 98765 43211'
        },
        {
            id: 'k3',
            name: 'Sushi Bar',
            foodCourt: 'Food Court B',
            status: 'active',
            orders: 32,
            revenue: 15600,
            rating: 4.8,
            growth: 22,
            manager: 'Mike Johnson',
            phone: '+91 98765 43212'
        },
        {
            id: 'k4',
            name: 'Taco Fiesta',
            foodCourt: 'Food Court A',
            status: 'busy',
            orders: 28,
            revenue: 8400,
            rating: 4.2,
            growth: -5,
            manager: 'Sarah Williams',
            phone: '+91 98765 43213'
        },
        {
            id: 'k5',
            name: 'Noodle Station',
            foodCourt: 'Food Court B',
            status: 'active',
            orders: 25,
            revenue: 7250,
            rating: 4.6,
            growth: 12,
            manager: 'David Brown',
            phone: '+91 98765 43214'
        },
        {
            id: 'k6',
            name: 'Sandwich Corner',
            foodCourt: 'Food Court A',
            status: 'closed',
            orders: 0,
            revenue: 0,
            rating: 4.3,
            growth: 0,
            manager: 'Emily Davis',
            phone: '+91 98765 43215'
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active': return <Badge className="bg-green-600">Active</Badge>;
            case 'busy': return <Badge className="bg-orange-600">Busy</Badge>;
            case 'closed': return <Badge className="bg-gray-600">Closed</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    const stats = {
        total: kitchens.length,
        active: kitchens.filter(k => k.status === 'active').length,
        closed: kitchens.filter(k => k.status === 'closed').length,
        totalRevenue: kitchens.reduce((sum, k) => sum + k.revenue, 0),
        totalOrders: kitchens.reduce((sum, k) => sum + k.orders, 0),
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Kitchen Management</h2>
                    <p className="text-muted-foreground mt-1">Manage all kitchens across your food courts</p>
                </div>
                <Button className="w-full md:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Kitchen
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Kitchens</CardTitle>
                        <UtensilsCrossed className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.total}</div>
                        <p className="text-xs text-muted-foreground mt-1">{stats.active} active, {stats.closed} closed</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">Today's earnings</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">{stats.totalOrders}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across all kitchens</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Revenue</CardTitle>
                        <TrendingUp className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">₹{Math.round(stats.totalRevenue / stats.active).toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">Per active kitchen</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search Bar */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search kitchens by name, manager, or food court..."
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Kitchens List */}
            <Card>
                <CardHeader>
                    <CardTitle>All Kitchens</CardTitle>
                    <CardDescription>View and manage all registered kitchens</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {kitchens.map((kitchen) => (
                            <div
                                key={kitchen.id}
                                className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors gap-4"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                                        <UtensilsCrossed className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-lg">{kitchen.name}</h3>
                                            {getStatusBadge(kitchen.status)}
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            {kitchen.foodCourt} • Manager: {kitchen.manager}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-sm">
                                            <span className="flex items-center gap-1">
                                                <ShoppingBag className="h-3 w-3" />
                                                {kitchen.orders} orders
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <DollarSign className="h-3 w-3" />
                                                ₹{kitchen.revenue.toLocaleString()}
                                            </span>
                                            <span className={`flex items-center gap-1 ${kitchen.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {kitchen.growth >= 0 ? (
                                                    <TrendingUp className="h-3 w-3" />
                                                ) : (
                                                    <TrendingDown className="h-3 w-3" />
                                                )}
                                                {kitchen.growth >= 0 ? '+' : ''}{kitchen.growth}%
                                            </span>
                                            <span className="text-yellow-600">
                                                ⭐ {kitchen.rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm">
                                        <Edit className="h-4 w-4 mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className={kitchen.status === 'closed' ? 'text-green-600' : 'text-orange-600'}
                                    >
                                        <Power className="h-4 w-4 mr-1" />
                                        {kitchen.status === 'closed' ? 'Activate' : 'Deactivate'}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
