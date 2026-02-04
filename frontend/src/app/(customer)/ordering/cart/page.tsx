'use client';

import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';

const checkoutSchema = z.object({
    customerName: z.string().min(2, 'Name must be at least 2 characters'),
    phoneNumber: z.string().min(10, 'Phone number must be valid'),
    paymentMethod: z.enum(['upi', 'card'], { required_error: 'Please select a payment method' }),
});

export default function CartPage() {
    const { items, removeItem, updateQuantity, total, clearCart } = useCartStore();
    const router = useRouter();

    const form = useForm<z.infer<typeof checkoutSchema>>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            customerName: '',
            phoneNumber: '',
            paymentMethod: 'upi',
        },
    });

    const onSubmit = async (values: z.infer<typeof checkoutSchema>) => {
        // Simulate API call to create order
        console.log('Order Data:', { ...values, items, total });

        // Simulate successful payment
        setTimeout(() => {
            clearCart();
            // Redirect to track page (simulating order ID 123)
            router.push('/ordering/track/123');
        }, 1500);
    };

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
                <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
                <Link href="/ordering">
                    <Button>Browse Kitchens</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
                <h1 className="text-2xl font-bold">Your Cart</h1>
                {items.map((item) => (
                    <Card key={item.id}>
                        <CardContent className="flex justify-between items-center p-4">
                            <div className="flex gap-4 items-center">
                                <div className="h-16 w-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-md flex items-center justify-center">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-muted-foreground">{item.kitchenName}</p>
                                    <p className="font-bold">₹{item.price}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-8 text-center">{item.quantity}</span>
                                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive ml-2" onClick={() => removeItem(item.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="lg:col-span-1">
                <Card>
                    <CardContent className="p-6 space-y-6">
                        <h2 className="text-xl font-bold">Checkout</h2>
                        <div className="flex justify-between text-lg font-semibold">
                            <span>Total</span>
                            <span>₹{total}</span>
                        </div>
                        <Separator />

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="customerName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="John Doe" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input placeholder="9876543210" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {/* Payment Method Selector could go here */}

                                <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                                    {form.formState.isSubmitting ? 'Processing...' : 'Pay & Order'}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
