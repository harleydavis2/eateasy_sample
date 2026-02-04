'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
    const items = useCartStore((state) => state.items);
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="border-b p-4 sticky top-0 bg-background z-50">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/ordering" className="text-xl font-bold">
                    Eateasy
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/ordering/cart">
                        <Button variant="outline" className="relative">
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Cart
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
