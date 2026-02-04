"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Clock, CheckCircle2, XCircle, ChevronRight, Ban } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

type OrderStatus = "pending" | "preparing" | "ready" | "delivered" | "rejected";

interface OrderItem {
    name: string;
    quantity: number;
}

interface Order {
    id: string;
    table: string;
    items: OrderItem[];
    status: OrderStatus;
    timestamp: string;
    total: number;
}

// Mock Data
const MOCK_ORDERS: Order[] = [
    {
        id: "#8821",
        table: "A-12",
        items: [{ name: "Chicken Biryani", quantity: 2 }, { name: "Coke", quantity: 2 }],
        status: "pending",
        timestamp: "2 mins ago",
        total: 760,
    },
    {
        id: "#8820",
        table: "B-05",
        items: [{ name: "Paneer Tikka", quantity: 1 }],
        status: "preparing",
        timestamp: "15 mins ago",
        total: 280,
    },
    {
        id: "#8819",
        table: "C-01",
        items: [{ name: "Veg Meal", quantity: 2 }],
        status: "ready",
        timestamp: "25 mins ago",
        total: 400,
    },
];

export default function KitchenOrdersPage() {
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
    const [filter, setFilter] = useState<OrderStatus | "all">("all");

    const updateStatus = (id: string, newStatus: OrderStatus) => {
        setOrders((prev) =>
            prev.map((order) => (order.id === id ? { ...order, status: newStatus } : order))
        );
    };

    const filteredOrders = filter === "all"
        ? orders.filter(o => o.status !== "delivered" && o.status !== "rejected") // Hide history by default
        : orders.filter((order) => order.status === filter);

    return (
        <div className="flex flex-col h-full animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Live Orders Management</h1>

                <div className="flex gap-2">
                    {/* Simple Filter Tabs */}
                    {["all", "pending", "preparing", "ready"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            className={clsx(
                                "px-4 py-2 rounded-full text-sm font-medium capitalize border transition-colors",
                                filter === f
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-background text-muted-foreground hover:bg-secondary"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOrders.length === 0 && (
                    <div className="col-span-full py-20 text-center text-muted-foreground bg-secondary/20 rounded-lg border border-dashed">
                        <p>No orders found in this category.</p>
                    </div>
                )}

                {filteredOrders.map((order) => (
                    <div key={order.id} className="card flex flex-col justify-between border-l-4"
                        style={{
                            borderLeftColor:
                                order.status === 'pending' ? '#eab308' :
                                    order.status === 'preparing' ? '#3b82f6' :
                                        order.status === 'ready' ? '#22c55e' : '#9ca3af'
                        }}>
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold">{order.id}</h3>
                                    <div className="flex items-center text-sm text-muted-foreground gap-2">
                                        <Clock className="w-3 h-3" /> {order.timestamp}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block font-bold bg-secondary px-2 py-1 rounded text-sm">Table {order.table}</span>
                                </div>
                            </div>

                            <div className="border-t border-b py-3 my-3 space-y-2">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span className="font-medium text-foreground">
                                            <span className="font-bold mr-2 text-primary">{item.quantity}x</span>
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 pt-2">
                            {order.status === "pending" && (
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => updateStatus(order.id, "rejected")}
                                        className="btn btn-outline text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
                                    >
                                        <Ban className="w-4 h-4 mr-2" /> Reject
                                    </button>
                                    <button
                                        onClick={() => updateStatus(order.id, "preparing")}
                                        className="btn btn-primary"
                                    >
                                        Accept <ChevronRight className="w-4 h-4 ml-1" />
                                    </button>
                                </div>
                            )}

                            {order.status === "preparing" && (
                                <button
                                    onClick={() => updateStatus(order.id, "ready")}
                                    className="btn btn-primary w-full bg-blue-600 hover:bg-blue-700 text-white border-none"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-2" /> Mark Ready
                                </button>
                            )}

                            {order.status === "ready" && (
                                <button
                                    onClick={() => updateStatus(order.id, "delivered")}
                                    className="btn btn-primary w-full bg-green-600 hover:bg-green-700 text-white border-none"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-2" /> Complete Delivery
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
