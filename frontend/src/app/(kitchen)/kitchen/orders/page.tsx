'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check, X, ChefHat, Bell } from 'lucide-react';

type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered';

interface Order {
    id: string;
    items: string[];
    total: number;
    status: OrderStatus;
    table: string;
    time: string;
}

const MOCK_ORDERS: Order[] = [
    { id: '101', items: ['Whopper x2', 'Fries'], total: 497, status: 'pending', table: 'T-12', time: '2 mins ago' },
    { id: '102', items: ['Chicken Royale'], total: 249, status: 'preparing', table: 'T-05', time: '10 mins ago' },
    { id: '103', items: ['Veggie Bean Burger'], total: 199, status: 'ready', table: 'T-08', time: '15 mins ago' },
];

export default function KitchenOrdersPage() {
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

    const updateStatus = (id: string, newStatus: OrderStatus) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    };

    const pendingOrders = orders.filter(o => o.status === 'pending');
    const preparingOrders = orders.filter(o => o.status === 'preparing');
    const readyOrders = orders.filter(o => o.status === 'ready');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold tracking-tight">Active Orders</h2>
                <Button variant="outline">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                </Button>
            </div>

            <Tabs defaultValue="active" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="active">Active Queue</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                <TabsContent value="active" className="grid gap-6 md:grid-cols-3">
                    {/* Column 1: New Orders */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-sm">{pendingOrders.length}</span>
                            New Orders
                        </h3>
                        {pendingOrders.map(order => (
                            <Card key={order.id} className="border-l-4 border-l-blue-500">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle>#{order.id}</CardTitle>
                                        <span className="text-xs text-muted-foreground">{order.time}</span>
                                    </div>
                                    <p className="text-sm font-medium">Table: {order.table}</p>
                                </CardHeader>
                                <CardContent className="pb-2">
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                        {order.items.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </CardContent>
                                <CardFooter className="flex gap-2 justify-end">
                                    <Button size="sm" variant="destructive" onClick={() => updateStatus(order.id, 'delivered')}>Reject</Button>
                                    <Button size="sm" onClick={() => updateStatus(order.id, 'preparing')}>Accept</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>

                    {/* Column 2: Preparing */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-sm">{preparingOrders.length}</span>
                            Preparing
                        </h3>
                        {preparingOrders.map(order => (
                            <Card key={order.id} className="border-l-4 border-l-yellow-500">
                                <CardHeader className="pb-2">
                                    <CardTitle>#{order.id}</CardTitle>
                                    <span className="text-xs text-muted-foreground">Table: {order.table}</span>
                                </CardHeader>
                                <CardContent>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                        {order.items.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </CardContent>
                                <CardFooter className="justify-end">
                                    <Button size="sm" variant="secondary" onClick={() => updateStatus(order.id, 'ready')}>
                                        <ChefHat className="mr-2 h-4 w-4" /> Ready to Serve
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>

                    {/* Column 3: Ready */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-sm">{readyOrders.length}</span>
                            Ready
                        </h3>
                        {readyOrders.map(order => (
                            <Card key={order.id} className="border-l-4 border-l-green-500 opacity-90">
                                <CardHeader className="pb-2">
                                    <CardTitle>#{order.id}</CardTitle>
                                    <Badge className="bg-green-600 w-fit">READY</Badge>
                                </CardHeader>
                                <CardContent>
                                    <span className="text-sm font-medium">Table: {order.table}</span>
                                    <ul className="list-disc list-inside text-sm space-y-1 mt-2">
                                        {order.items.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </CardContent>
                                <CardFooter className="justify-end">
                                    <Button size="sm" variant="outline" onClick={() => updateStatus(order.id, 'delivered')}>
                                        <Check className="mr-2 h-4 w-4" /> Delivered
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
