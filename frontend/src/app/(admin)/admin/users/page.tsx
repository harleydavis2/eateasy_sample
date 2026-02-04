'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Search,
    Filter,
    Download,
    UserPlus,
    User,
    Mail,
    Phone,
    Calendar,
    ShoppingBag,
    DollarSign,
    MoreVertical,
    Edit,
    Trash2,
    Ban,
    CheckCircle2
} from 'lucide-react';

export default function UsersPage() {
    // Mock data - replace with real data from API
    const users = [
        {
            id: 'u1',
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@email.com',
            phone: '+91 98765 43210',
            role: 'customer',
            status: 'active',
            joinDate: '2024-01-15',
            totalOrders: 45,
            totalSpent: 12450,
            lastOrder: '2 days ago',
            avatar: 'RK'
        },
        {
            id: 'u2',
            name: 'Priya Sharma',
            email: 'priya.sharma@email.com',
            phone: '+91 98765 43211',
            role: 'customer',
            status: 'active',
            joinDate: '2024-02-20',
            totalOrders: 32,
            totalSpent: 8900,
            lastOrder: '1 day ago',
            avatar: 'PS'
        },
        {
            id: 'u3',
            name: 'Amit Patel',
            email: 'amit.patel@email.com',
            phone: '+91 98765 43212',
            role: 'kitchen_manager',
            status: 'active',
            joinDate: '2023-11-10',
            totalOrders: 0,
            totalSpent: 0,
            lastOrder: 'N/A',
            avatar: 'AP'
        },
        {
            id: 'u4',
            name: 'Sneha Reddy',
            email: 'sneha.reddy@email.com',
            phone: '+91 98765 43213',
            role: 'customer',
            status: 'active',
            joinDate: '2024-03-05',
            totalOrders: 28,
            totalSpent: 7200,
            lastOrder: '3 hours ago',
            avatar: 'SR'
        },
        {
            id: 'u5',
            name: 'Vikram Singh',
            email: 'vikram.singh@email.com',
            phone: '+91 98765 43214',
            role: 'customer',
            status: 'inactive',
            joinDate: '2023-12-01',
            totalOrders: 15,
            totalSpent: 3500,
            lastOrder: '30 days ago',
            avatar: 'VS'
        },
        {
            id: 'u6',
            name: 'Ananya Iyer',
            email: 'ananya.iyer@email.com',
            phone: '+91 98765 43215',
            role: 'admin',
            status: 'active',
            joinDate: '2023-10-15',
            totalOrders: 0,
            totalSpent: 0,
            lastOrder: 'N/A',
            avatar: 'AI'
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active': return <Badge className="bg-green-600">Active</Badge>;
            case 'inactive': return <Badge className="bg-gray-600">Inactive</Badge>;
            case 'suspended': return <Badge className="bg-red-600">Suspended</Badge>;
            default: return <Badge>Unknown</Badge>;
        }
    };

    const getRoleBadge = (role: string) => {
        switch (role) {
            case 'customer': return <Badge variant="outline">Customer</Badge>;
            case 'kitchen_manager': return <Badge className="bg-orange-600">Kitchen Manager</Badge>;
            case 'admin': return <Badge className="bg-blue-600">Admin</Badge>;
            case 'superadmin': return <Badge className="bg-purple-600">Super Admin</Badge>;
            default: return <Badge variant="outline">Unknown</Badge>;
        }
    };

    const stats = {
        totalUsers: users.length,
        activeUsers: users.filter(u => u.status === 'active').length,
        customers: users.filter(u => u.role === 'customer').length,
        newThisMonth: 3,
        totalRevenue: users.reduce((sum, u) => sum + u.totalSpent, 0)
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
                    <p className="text-muted-foreground mt-1">Manage all users and their access</p>
                </div>
                <Button className="w-full md:w-auto">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add New User
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <User className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.totalUsers}</div>
                        <p className="text-xs text-muted-foreground mt-1">All registered users</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{stats.activeUsers}</div>
                        <p className="text-xs text-muted-foreground mt-1">Currently active</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Customers</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.customers}</div>
                        <p className="text-xs text-muted-foreground mt-1">Customer accounts</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New This Month</CardTitle>
                        <Calendar className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">{stats.newThisMonth}</div>
                        <p className="text-xs text-muted-foreground mt-1">Recent signups</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">₹{stats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">From customers</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name, email, or phone..."
                        className="pl-10"
                    />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="w-full md:w-auto">
                        <Filter className="mr-2 h-4 w-4" />
                        Filters
                    </Button>
                    <Button variant="outline" className="w-full md:w-auto">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>
            </div>

            {/* Users Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>View and manage user accounts</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors gap-4"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    {/* Avatar */}
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-lg font-bold text-primary">{user.avatar}</span>
                                    </div>

                                    {/* User Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <h3 className="font-semibold text-lg">{user.name}</h3>
                                            {getStatusBadge(user.status)}
                                            {getRoleBadge(user.role)}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-2">
                                            <div className="flex items-center gap-1">
                                                <Mail className="h-3 w-3" />
                                                <span className="truncate">{user.email}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Phone className="h-3 w-3" />
                                                <span>{user.phone}</span>
                                            </div>
                                        </div>

                                        {user.role === 'customer' && (
                                            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <ShoppingBag className="h-3 w-3" />
                                                    {user.totalOrders} orders
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <DollarSign className="h-3 w-3" />
                                                    ₹{user.totalSpent.toLocaleString()} spent
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    Last order: {user.lastOrder}
                                                </span>
                                            </div>
                                        )}

                                        {user.role !== 'customer' && (
                                            <div className="text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    Joined: {user.joinDate}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm">
                                        <Edit className="h-4 w-4 mr-1" />
                                        Edit
                                    </Button>
                                    {user.status === 'active' ? (
                                        <Button variant="outline" size="sm" className="text-orange-600">
                                            <Ban className="h-4 w-4 mr-1" />
                                            Suspend
                                        </Button>
                                    ) : (
                                        <Button variant="outline" size="sm" className="text-green-600">
                                            <CheckCircle2 className="h-4 w-4 mr-1" />
                                            Activate
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-6 flex justify-center gap-2">
                        <Button variant="outline" size="sm">Previous</Button>
                        <Button variant="outline" size="sm">1</Button>
                        <Button variant="default" size="sm">2</Button>
                        <Button variant="outline" size="sm">3</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
