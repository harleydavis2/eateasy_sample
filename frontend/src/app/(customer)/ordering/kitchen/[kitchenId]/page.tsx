'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchMenu } from '@/lib/api';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cartStore';
import { Kitchen, MenuItem } from '@/lib/types'; // Assuming Kitchen type is needed but we only have ID. 
// Ideally we fetch Kitchen info too.

export default function KitchenMenuPage() {
    const params = useParams();
    const kitchenId = params.kitchenId as string;
    const addItem = useCartStore((state) => state.addItem);

    const { data: menu, isLoading, error } = useQuery({
        queryKey: ['menu', kitchenId],
        queryFn: () => fetchMenu(kitchenId),
    });

    // Mock kitchen details fetch or pass via query/state
    const kitchenDetails: Kitchen = { id: kitchenId, name: 'Kitchen ' + kitchenId, foodCourtId: 'fc1', isOpen: true };

    const handleAddToCart = (item: MenuItem) => {
        addItem(item, kitchenDetails);
    };

    if (isLoading) return <div className="space-y-4">{[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full" />)}</div>;
    if (error) return <div>Error loading menu</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Menu</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menu?.map((item) => (
                    <Card key={item.id} className="flex flex-row p-4 gap-4 items-center">
                        <div className="h-24 w-24 bg-gradient-to-br from-accent/10 to-primary/10 rounded-md flex-shrink-0 flex items-center justify-center">
                            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex justify-between">
                                <h3 className="font-semibold">{item.name}</h3>
                                <span className="font-bold">₹{item.price}</span>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                            <div className="flex justify-between items-center pt-2">
                                <Badge variant="secondary">{item.category}</Badge>
                                <Button size="sm" onClick={() => handleAddToCart(item)}>Add</Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
