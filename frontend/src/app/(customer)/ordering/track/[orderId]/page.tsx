'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Mock function
async function fetchOrderStatus(orderId: string) {
    await new Promise(r => setTimeout(r, 1000));
    return {
        id: orderId,
        status: 'preparing',
        kitchens: [
            { name: 'Burger King', status: 'ready', items: ['Whopper', 'Fries'] },
            { name: 'Pizza Hut', status: 'preparing', items: ['Pepperoni Pizza'] }
        ],
        estimatedTime: '15 mins',
        updatedAt: new Date().toLocaleTimeString()
    };
}

export default function TrackOrderPage() {
    const params = useParams();
    const orderId = params.orderId as string;

    const { data: order, isLoading, error } = useQuery({
        queryKey: ['order-status', orderId],
        queryFn: () => fetchOrderStatus(orderId),
        refetchInterval: 5000, // Poll every 5s for live updates
    });

    if (isLoading) return <div className="p-8 text-center">Loading status...</div>;
    if (error) return <div className="text-destructive p-8 text-center">Error fetching status.</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">Order #{orderId}</h1>
                <p className="text-muted-foreground">Estimated Time: <span className="text-foreground font-bold">{order?.estimatedTime}</span></p>
                <Badge className="text-lg px-4 py-1 capitalize">{order?.status}</Badge>
            </div>

            <div className="space-y-6">
                {order?.kitchens.map((k, idx) => (
                    <Card key={idx}>
                        <CardHeader className="bg-muted/50 pb-4">
                            <div className="flex justify-between items-center">
                                <CardTitle>{k.name}</CardTitle>
                                <Badge variant={k.status === 'ready' ? 'default' : 'secondary'} className={k.status === 'ready' ? 'bg-green-600' : ''}>
                                    {k.status.toUpperCase()}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <ul className="list-disc list-inside space-y-1">
                                {k.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                            <div className="mt-4">
                                <p className="text-sm text-muted-foreground">
                                    {k.status === 'ready' ? 'Please collect your order from the counter.' : 'Your food is being prepared.'}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="text-center text-sm text-muted-foreground">
                Last updated: {order?.updatedAt}
            </div>
        </div>
    );
}
