"use client";

import StatsCard from "@/components/StatsCard";
import { MapPin, Users, Store, DollarSign } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function MallDashboard() {
    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold mb-2">Mall Overview</h1>
                <p className="text-muted text-lg">
                    Manage your food courts, kitchens, and seating capacity.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Active Food Courts"
                    value="3"
                    icon={MapPin}
                    description="Total capacity: 450 seats"
                />
                <StatsCard
                    title="Total Kitchens"
                    value="15"
                    icon={Store}
                    trend="+1"
                    description="1 pending approval"
                />
                <StatsCard
                    title="Daily Footfall"
                    value="1,240"
                    icon={Users}
                    trend="+8%"
                    description="vs yesterday"
                />
                <StatsCard
                    title="Today's Revenue"
                    value={formatCurrency(245000)}
                    icon={DollarSign}
                    trend="+15%"
                    description="vs average"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Food Court Status */}
                <div className="card">
                    <h3 className="text-xl font-bold mb-4">Food Court Status</h3>
                    <div className="space-y-4">
                        {[
                            { name: "Ground Floor Atrium", kitchenCount: 6, seatOccupancy: "85%" },
                            { name: "Second Floor Deck", kitchenCount: 5, seatOccupancy: "45%" },
                            { name: "Rooftop Garden", kitchenCount: 4, seatOccupancy: "60%" },
                        ].map((fc) => (
                            <div key={fc.name} className="flex items-center justify-between p-3 border rounded-lg bg-secondary/20">
                                <div>
                                    <p className="font-semibold">{fc.name}</p>
                                    <p className="text-sm text-muted">{fc.kitchenCount} Kitchens</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">{fc.seatOccupancy}</p>
                                    <p className="text-xs text-muted">Occupancy</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="card">
                    <h3 className="text-xl font-bold mb-4">Live Alerts</h3>
                    <div className="space-y-4 max-h-[300px] overflow-auto">
                        {[
                            { msg: "Kitchen 'Burger King' requested settlement", time: "10 mins ago", type: "info" },
                            { msg: "Seat 45 in Atrium reported issue", time: "25 mins ago", type: "alert" },
                            { msg: "New feedback for 'Subway'", time: "1 hour ago", type: "success" },
                        ].map((alert, i) => (
                            <div key={i} className="flex gap-3 items-start border-b pb-3 last:border-0 last:pb-0">
                                <div className={`w-2 h-2 mt-2 rounded-full ${alert.type === "alert" ? "bg-red-500" :
                                        alert.type === "success" ? "bg-green-500" : "bg-blue-500"
                                    }`} />
                                <div>
                                    <p className="text-sm">{alert.msg}</p>
                                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
