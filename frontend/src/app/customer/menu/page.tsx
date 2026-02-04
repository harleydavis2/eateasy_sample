"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/providers/CartProvider";
import { formatCurrency } from "@/lib/utils";
import { ShoppingBag, Plus, Minus, Search, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, Suspense } from "react";

// Mock Data
const MOCK_MENU = [
    {
        kitchenId: "k1",
        kitchenName: "Spice Garden",
        items: [
            { id: "101", name: "Chicken Biryani", price: 350, desc: "Aromatic basmati rice with tender chicken" },
            { id: "102", name: "Paneer Tikka", price: 280, desc: "Grilled cottage cheese with spices" },
        ],
    },
    {
        kitchenId: "k2",
        kitchenName: "Burger King",
        items: [
            { id: "201", name: "Whopper", price: 199, desc: "Flame grilled beef patty" },
            { id: "202", name: "Fries (L)", price: 99, desc: "Crispy salted fries" },
            { id: "203", name: "Coke (M)", price: 60, desc: "Chilled soft drink" },
        ],
    },
    {
        kitchenId: "k3",
        kitchenName: "Pizza Hut",
        items: [
            { id: "301", name: "Margherita", price: 299, desc: "Classic cheese and tomato" },
            { id: "302", name: "Pepperoni", price: 450, desc: "Spiced pepperoni slices" },
        ],
    },
];

function MenuContent() {
    const searchParams = useSearchParams();
    const seat = searchParams.get("seat") || "Unknown";
    const { addItem, items: cartItems, updateQuantity, totalItems, totalAmount } = useCart();
    const [searchTerm, setSearchTerm] = useState("");

    const getQuantity = (id: string) => cartItems.find((i) => i.id === id)?.quantity || 0;

    const filteredMenu = MOCK_MENU.map((kitchen) => ({
        ...kitchen,
        items: kitchen.items.filter((item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        ),
    })).filter((kitchen) => kitchen.items.length > 0);

    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-background border-b shadow-sm px-4 py-3 flex justify-between items-center">
                <div>
                    <h1 className="font-bold text-lg">Seat {seat}</h1>
                    <p className="text-xs text-muted-foreground">Ordering for Table {seat}</p>
                </div>
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                </div>
            </header>

            {/* Search */}
            <div className="p-4 sticky top-16 z-10 bg-background/95 backdrop-blur shadow-sm">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for food..."
                        className="input pl-10 bg-secondary/50 border-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Menu List */}
            <div className="p-4 space-y-8 animate-fade-in">
                {filteredMenu.map((kitchen) => (
                    <div key={kitchen.kitchenId}>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="h-6 w-1 bg-primary rounded-full" />
                            <h2 className="text-xl font-bold">{kitchen.kitchenName}</h2>
                        </div>

                        <div className="space-y-4">
                            {kitchen.items.map((item) => {
                                const qty = getQuantity(item.id);
                                return (
                                    <div key={item.id} className="card p-4 flex justify-between gap-4">
                                        <div className="flex-1">
                                            <h3 className="font-bold">{item.name}</h3>
                                            <p className="text-sm text-muted-foreground line-clamp-2">{item.desc}</p>
                                            <p className="text-sm font-semibold mt-2">{formatCurrency(item.price)}</p>
                                        </div>

                                        <div className="flex flex-col items-center justify-center gap-2 min-w-[80px]">
                                            {qty === 0 ? (
                                                <button
                                                    onClick={() => addItem({
                                                        id: item.id,
                                                        name: item.name,
                                                        price: item.price,
                                                        kitchenId: kitchen.kitchenId,
                                                        kitchenName: kitchen.kitchenName,
                                                    })}
                                                    className="btn btn-outline h-9 text-xs w-full border-dashed"
                                                >
                                                    ADD +
                                                </button>
                                            ) : (
                                                <div className="flex items-center gap-3 bg-primary text-primary-foreground rounded-md px-2 py-1">
                                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-sm font-bold w-4 text-center">{qty}</span>
                                                    <button onClick={() => addItem({ ...item, kitchenId: kitchen.kitchenId, kitchenName: kitchen.kitchenName })} className="p-1">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {filteredMenu.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        No items found for "{searchTerm}"
                    </div>
                )}
            </div>

            {/* Floating Cart Button */}
            {totalItems > 0 && (
                <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background to-transparent pt-8">
                    <Link href={`/customer/cart?seat=${seat}`} className="btn btn-primary w-full py-4 text-base shadow-lg flex justify-between items-center px-6">
                        <div className="flex flex-col items-start leading-tight">
                            <span>{totalItems} Items</span>
                            <span className="text-xs font-normal opacity-80">View Cart</span>
                        </div>
                        <span className="font-bold text-lg">{formatCurrency(totalAmount)}</span>
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function MenuPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <MenuContent />
        </Suspense>
    );
}
