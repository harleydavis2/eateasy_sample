"use client";

import StatsCard from "@/components/StatsCard";
import { ClipboardList, Clock, CheckCircle2, DollarSign } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function KitchenDashboard() {
    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Kitchen Dashboard</h1>
                    <p className="text-muted text-lg">
                        Manage your incoming orders and status.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-medium text-green-600">Kitchen Online</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Pending Orders"
                    value="12"
                    icon={ClipboardList}
                    description="Avg wait: 14 mins"
                    trend="High Load"
                />
                <StatsCard
                    title="Preparing"
                    value="8"
                    icon={Clock}
                    description="In kitchen"
                />
                <StatsCard
                    title="Completed Today"
                    value="156"
                    icon={CheckCircle2}
                    trend="+24"
                />
                <StatsCard
                    title="Today's Sales"
                    value={formatCurrency(45200)}
                    icon={DollarSign}
                    trend="+12%"
                />
            </div>

            {/* Live Orders Queue Preview */}
            <div className="card">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Incoming Orders Queue</h3>
                    <button className="btn btn-primary text-sm">View All Orders</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { id: "#2023", items: ["2x Chicken Burger", "1x Coke"], status: "Pending", time: "2m ago" },
                        { id: "#2024", items: ["1x Veg Pizza", "1x Garlic Bread"], status: "Pending", time: "4m ago" },
                        { id: "#2020", items: ["3x Tacos", "2x Pepsi"], status: "Preparing", time: "12m ago", active: true },
                    ].map((order) => (
                        <div key={order.id} className={`p-4 border rounded-lg ${order.active ? 'border-primary bg-secondary/30' : 'bg-background'}`}>
                            <div className="flex justify-between items-start mb-3">
                                <span className="font-bold text-lg">{order.id}</span>
                                <span className={`text-xs px-2 py-1 rounded-full ${order.status === "Pending" ? "bg-yellow-100 text-yellow-800" : "bg-blue-100 text-blue-800"
                                    }`}>
                                    {order.status}
                                </span>
                            </div>
                            <ul className="text-sm text-muted mb-4 space-y-1">
                                {order.items.map((item, idx) => <li key={idx}>• {item}</li>)}
                            </ul>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="text-xs text-muted-foreground">{order.time}</span>
                                <div className="flex gap-2">
                                    <button className="btn btn-outline text-xs px-2 py-1 h-8">Reject</button>
                                    <button className="btn btn-primary text-xs px-2 py-1 h-8">
                                        {order.status === 'Pending' ? 'Accept' : 'Ready'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
