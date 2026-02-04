'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    Store,
    Search,
    Plus,
    Edit,
    MapPin,
    Users,
    UtensilsCrossed,
    DollarSign,
    TrendingUp,
    Clock,
    CheckCircle2
} from 'lucide-react';

export default function FoodCourtsPage() {
    // Mock data - replace with real data from API
    const foodCourts = [
        {
            id: 'fc1',
            name: 'Food Court A',
            location: 'Ground Floor, West Wing',
            totalSeats: 250,
            occupiedSeats: 215,
            kitchens: 8,
            activeKitchens: 7,
            revenue: 34590,
            orders: 98,
            status: 'active',
            openTime: '10:00 AM',
            closeTime: '10:00 PM',
            manager: 'Robert Johnson',
            phone: '+91 98765 43220'
        },
        {
            id: 'fc2',
            name: 'Food Court B',
            location: 'First Floor, East Wing',
            totalSeats: 200,
            occupiedSeats: 168,
            kitchens: 7,
            activeKitchens: 5,
            revenue: 20000,
            orders: 70,
            status: 'active',
            openTime: '10:00 AM',
            closeTime: '10:00 PM',
            manager: 'Lisa Anderson',
            phone: '+91 98765 43221'
        },
        {
            id: 'fc3',
            name: 'Food Court C',
            location: 'Second Floor, Central',
            totalSeats: 180,
            occupiedSeats: 0,
            kitchens: 6,
            activeKitchens: 0,
            revenue: 0,
            orders: 0,
            status: 'closed',
            openTime: '10:00 AM',
            closeTime: '10:00 PM',
            manager: 'Michael Chen',
            phone: '+91 98765 43222'
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active': return <Badge className="bg-green-600">Active</Badge>;
            case 'closed': return <Badge className="bg-gray-600">Closed</Badge>;
            case 'maintenance': return <Badge className="bg-orange-600">Maintenance</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    const getOccupancyColor = (percentage: number) => {
        if (percentage >= 80) return 'text-red-600';
        if (percentage >= 60) return 'text-orange-600';
        return 'text-green-600';
    };

    const stats = {
        total: foodCourts.length,
        active: foodCourts.filter(fc => fc.status === 'active').length,
        totalSeats: foodCourts.reduce((sum, fc) => sum + fc.totalSeats, 0),
        occupiedSeats: foodCourts.reduce((sum, fc) => sum + fc.occupiedSeats, 0),
        totalKitchens: foodCourts.reduce((sum, fc) => sum + fc.kitchens, 0),
        totalRevenue: foodCourts.reduce((sum, fc) => sum + fc.revenue, 0),
    };

    const overallOccupancy = Math.round((stats.occupiedSeats / stats.totalSeats) * 100);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Food Court Management</h2>
                    <p className="text-muted-foreground mt-1">Manage all food courts in your mall</p>
                </div>
                <Button className="w-full md:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Food Court
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Food Courts</CardTitle>
                        <Store className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                        <p className="text-xs text-muted-foreground mt-1">{stats.active} currently active</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Overall Occupancy</CardTitle>
                        <Users className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${getOccupancyColor(overallOccupancy)}`}>{overallOccupancy}%</div>
                        <p className="text-xs text-muted-foreground mt-1">{stats.occupiedSeats} of {stats.totalSeats} seats</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Kitchens</CardTitle>
                        <UtensilsCrossed className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">{stats.totalKitchens}</div>
                        <p className="text-xs text-muted-foreground mt-1">Across all food courts</p>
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
            </div>

            {/* Search Bar */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search food courts by name or location..."
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Food Courts List */}
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                {foodCourts.map((foodCourt) => {
                    const occupancyPercentage = Math.round((foodCourt.occupiedSeats / foodCourt.totalSeats) * 100);

                    return (
                        <Card key={foodCourt.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                                            <Store className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <CardTitle className="text-xl">{foodCourt.name}</CardTitle>
                                                {getStatusBadge(foodCourt.status)}
                                            </div>
                                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                <MapPin className="h-3 w-3" />
                                                {foodCourt.location}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Manager Info */}
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Manager:</span>
                                    <span className="font-medium">{foodCourt.manager}</span>
                                </div>

                                {/* Operating Hours */}
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        Hours:
                                    </span>
                                    <span className="font-medium">{foodCourt.openTime} - {foodCourt.closeTime}</span>
                                </div>

                                {/* Occupancy */}
                                <div>
                                    <div className="flex items-center justify-between text-sm mb-2">
                                        <span className="text-muted-foreground flex items-center gap-1">
                                            <Users className="h-3 w-3" />
                                            Occupancy:
                                        </span>
                                        <span className={`font-bold ${getOccupancyColor(occupancyPercentage)}`}>
                                            {occupancyPercentage}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-secondary rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full transition-all ${occupancyPercentage >= 80 ? 'bg-red-600' :
                                                    occupancyPercentage >= 60 ? 'bg-orange-600' :
                                                        'bg-green-600'
                                                }`}
                                            style={{ width: `${occupancyPercentage}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {foodCourt.occupiedSeats} of {foodCourt.totalSeats} seats occupied
                                    </p>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-purple-600">{foodCourt.activeKitchens}/{foodCourt.kitchens}</p>
                                        <p className="text-xs text-muted-foreground">Kitchens</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-orange-600">{foodCourt.orders}</p>
                                        <p className="text-xs text-muted-foreground">Orders</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-green-600">₹{foodCourt.revenue.toLocaleString()}</p>
                                        <p className="text-xs text-muted-foreground">Revenue</p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 pt-2">
                                    <Button variant="outline" size="sm" className="flex-1">
                                        <Edit className="h-4 w-4 mr-1" />
                                        Edit Details
                                    </Button>
                                    <Link href={`/admin/foodcourts/${foodCourt.id}`} className="flex-1">
                                        <Button variant="default" size="sm" className="w-full">
                                            <CheckCircle2 className="h-4 w-4 mr-1" />
                                            View Details
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
