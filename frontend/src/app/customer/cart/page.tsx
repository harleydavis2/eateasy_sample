"use client";

import { useCart } from "@/providers/CartProvider";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { Loader2 } from "lucide-react";

function CartContent() {
    const searchParams = useSearchParams();
    const seat = searchParams.get("seat") || "Unknown";
    const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);

    // Group items by Kitchen
    const itemsByKitchen = items.reduce((acc, item) => {
        if (!acc[item.kitchenName]) acc[item.kitchenName] = [];
        acc[item.kitchenName].push(item);
        return acc;
    }, {} as Record<string, typeof items>);

    const handleCheckout = async () => {
        setIsProcessing(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const orderId = Math.floor(Math.random() * 10000);
        clearCart();
        setIsProcessing(false);
        router.push(`/customer/order/${orderId}?seat=${seat}`);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
                <p className="text-muted text-lg mb-8">Looks like you haven't added anything yet.</p>
                <Link href={`/customer/menu?seat=${seat}`} className="btn btn-primary">
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary/30 pb-28">
            <header className="bg-background border-b px-4 py-3 flex items-center gap-4 sticky top-0 z-10">
                <Link href={`/customer/menu?seat=${seat}`}>
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="font-bold text-lg">Your Cart</h1>
            </header>

            <div className="p-4 space-y-6">
                {Object.entries(itemsByKitchen).map(([kitchenName, kitchenItems]) => (
                    <div key={kitchenName} className="card p-4">
                        <h3 className="font-bold text-lg mb-3 pb-2 border-b">{kitchenName}</h3>
                        <div className="space-y-4">
                            {kitchenItems.map((item) => (
                                <div key={item.id} className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">{formatCurrency(item.price)}</p>
                                    </div>
                                    <div className="flex items-center gap-3 bg-secondary rounded-md px-2 py-1">
                                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 font-bold">-</button>
                                        <span className="text-sm font-bold">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 font-bold">+</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="card p-4 space-y-3">
                    <h3 className="font-bold text-lg">Bill Details</h3>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Item Total</span>
                        <span>{formatCurrency(totalAmount)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Taxes & Charges (5%)</span>
                        <span>{formatCurrency(totalAmount * 0.05)}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between font-bold text-lg">
                        <span>To Pay</span>
                        <span>{formatCurrency(totalAmount * 1.05)}</span>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 w-full p-4 bg-background shadow-[0_-5px_10px_rgba(0,0,0,0.05)] border-t z-20">
                <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground justify-center">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded">SSL Secured</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">Razorpay</span>
                </div>
                <button
                    onClick={handleCheckout}
                    disabled={isProcessing}
                    className="btn btn-primary w-full py-4 text-lg flex justify-between items-center px-6 disabled:opacity-70"
                >
                    {isProcessing ? (
                        <span className="mx-auto">Processing Payment...</span>
                    ) : (
                        <>
                            <span className="font-bold">{formatCurrency(totalAmount * 1.05)}</span>
                            <span className="flex items-center gap-2">Proceed to Pay <ArrowRight className="w-5 h-5" /></span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default function CartPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <CartContent />
        </Suspense>
    );
}
