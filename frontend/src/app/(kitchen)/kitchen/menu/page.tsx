'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    UtensilsCrossed,
    DollarSign,
    Star,
    TrendingUp,
    Package,
    AlertCircle
} from 'lucide-react';

export default function MenuPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Mock data - replace with real data from API
    const menuItems = [
        {
            id: 'm1',
            name: 'Classic Burger',
            category: 'Burgers',
            price: 250,
            description: 'Juicy beef patty with fresh vegetables',
            status: 'available',
            isVeg: false,
            rating: 4.5,
            orders: 145,
            image: 'burger.jpg',
            prepTime: '15 min'
        },
        {
            id: 'm2',
            name: 'Margherita Pizza',
            category: 'Pizza',
            price: 350,
            description: 'Classic tomato and mozzarella',
            status: 'available',
            isVeg: true,
            rating: 4.7,
            orders: 198,
            image: 'pizza.jpg',
            prepTime: '20 min'
        },
        {
            id: 'm3',
            name: 'Chicken Wings',
            category: 'Appetizers',
            price: 180,
            description: 'Crispy wings with BBQ sauce',
            status: 'available',
            isVeg: false,
            rating: 4.3,
            orders: 87,
            image: 'wings.jpg',
            prepTime: '12 min'
        },
        {
            id: 'm4',
            name: 'Caesar Salad',
            category: 'Salads',
            price: 220,
            description: 'Fresh romaine with caesar dressing',
            status: 'available',
            isVeg: true,
            rating: 4.2,
            orders: 56,
            image: 'salad.jpg',
            prepTime: '8 min'
        },
        {
            id: 'm5',
            name: 'Chocolate Brownie',
            category: 'Desserts',
            price: 120,
            description: 'Rich chocolate brownie with ice cream',
            status: 'out_of_stock',
            isVeg: true,
            rating: 4.8,
            orders: 234,
            image: 'brownie.jpg',
            prepTime: '5 min'
        },
        {
            id: 'm6',
            name: 'Grilled Chicken',
            category: 'Main Course',
            price: 380,
            description: 'Tender grilled chicken with herbs',
            status: 'available',
            isVeg: false,
            rating: 4.6,
            orders: 167,
            image: 'chicken.jpg',
            prepTime: '25 min'
        },
    ];

    const categories = ['all', 'Burgers', 'Pizza', 'Appetizers', 'Salads', 'Main Course', 'Desserts'];

    const filteredItems = selectedCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'available': return <Badge className="bg-green-600">Available</Badge>;
            case 'out_of_stock': return <Badge className="bg-red-600">Out of Stock</Badge>;
            case 'hidden': return <Badge className="bg-gray-600">Hidden</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    const stats = {
        totalItems: menuItems.length,
        available: menuItems.filter(i => i.status === 'available').length,
        outOfStock: menuItems.filter(i => i.status === 'out_of_stock').length,
        avgRating: (menuItems.reduce((sum, i) => sum + i.rating, 0) / menuItems.length).toFixed(1),
        totalOrders: menuItems.reduce((sum, i) => sum + i.orders, 0)
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Menu Management</h2>
                    <p className="text-muted-foreground mt-1">Manage your kitchen's menu items</p>
                </div>
                <Button className="w-full md:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Item
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                        <UtensilsCrossed className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.totalItems}</div>
                        <p className="text-xs text-muted-foreground mt-1">In your menu</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Available</CardTitle>
                        <Package className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{stats.available}</div>
                        <p className="text-xs text-muted-foreground mt-1">Ready to order</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-red-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
                        <AlertCircle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">{stats.outOfStock}</div>
                        <p className="text-xs text-muted-foreground mt-1">Need restocking</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
                        <Star className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">{stats.avgRating}</div>
                        <p className="text-xs text-muted-foreground mt-1">Customer rating</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                        <TrendingUp className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.totalOrders}</div>
                        <p className="text-xs text-muted-foreground mt-1">All time</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search menu items..."
                        className="pl-10"
                    />
                </div>
                <Button variant="outline" className="w-full md:w-auto">
                    <Filter className="mr-2 h-4 w-4" />
                    Filters
                </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                    <Button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        variant={selectedCategory === cat ? 'default' : 'outline'}
                        size="sm"
                        className="whitespace-nowrap"
                    >
                        {cat === 'all' ? 'All Items' : cat}
                    </Button>
                ))}
            </div>

            {/* Menu Items Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        {/* Item Image */}
                        <div className="relative h-48 bg-gradient-to-br from-orange-400 to-red-500">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <UtensilsCrossed className="w-16 h-16 text-white/30" />
                            </div>

                            {/* Veg/Non-Veg Badge */}
                            <div className="absolute top-3 left-3">
                                <div className={`w-6 h-6 border-2 flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'
                                    }`}>
                                    <div className={`w-3 h-3 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'
                                        }`}></div>
                                </div>
                            </div>

                            {/* Status Badge */}
                            <div className="absolute top-3 right-3">
                                {getStatusBadge(item.status)}
                            </div>
                        </div>

                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <CardTitle className="text-lg">{item.name}</CardTitle>
                                    <CardDescription className="mt-1">{item.description}</CardDescription>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center gap-4 mt-3 text-sm">
                                <div className="flex items-center gap-1 text-yellow-600">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-semibold">{item.rating}</span>
                                </div>
                                <div className="flex items-center gap-1 text-muted-foreground">
                                    <TrendingUp className="w-4 h-4" />
                                    <span>{item.orders} orders</span>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            {/* Price & Category */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-2xl font-bold text-primary">₹{item.price}</p>
                                    <p className="text-xs text-muted-foreground">{item.prepTime} prep time</p>
                                </div>
                                <Badge variant="outline">{item.category}</Badge>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                    <Edit className="h-4 w-4 mr-1" />
                                    Edit
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1">
                                    {item.status === 'available' ? (
                                        <>
                                            <EyeOff className="h-4 w-4 mr-1" />
                                            Hide
                                        </>
                                    ) : (
                                        <>
                                            <Eye className="h-4 w-4 mr-1" />
                                            Show
                                        </>
                                    )}
                                </Button>
                                <Button variant="outline" size="sm" className="text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
