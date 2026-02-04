"use client";

import StatsCard from "@/components/StatsCard";
import { Building2, DollarSign, Store, Users } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function PlatformDashboard() {
    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
                <p className="text-muted text-lg">
                    Welcome back, Super Admin. Here is what is happening today.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Malls"
                    value="12"
                    icon={Building2}
                    trend="+2"
                    description="compated to last month"
                />
                <StatsCard
                    title="Active Kitchens"
                    value="48"
                    icon={Store}
                    trend="+5"
                    description="across all malls"
                />
                <StatsCard
                    title="Total Revenue"
                    value={formatCurrency(1250000)}
                    icon={DollarSign}
                    trend="+12%"
                    description="from last week"
                />
                <StatsCard
                    title="Total Users"
                    value="24.5k"
                    icon={Users}
                    trend="+540"
                    description="active this week"
                />
            </div>

            <div className="card">
                <h2 className="text-xl font-bold mb-4">Recent Settlements</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-secondary text-muted-foreground uppercase">
                            <tr>
                                <th className="px-6 py-3">Kitchen</th>
                                <th className="px-6 py-3">Mall</th>
                                <th className="px-6 py-3">Amount</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Mock Data */}
                            <tr className="border-b">
                                <td className="px-6 py-4 font-medium">Spicy Treatz</td>
                                <td className="px-6 py-4">City Center Mall</td>
                                <td className="px-6 py-4">{formatCurrency(45000)}</td>
                                <td className="px-6 py-4 text-green-600">Paid</td>
                                <td className="px-6 py-4">Today, 2:00 PM</td>
                            </tr>
                            <tr className="border-b">
                                <td className="px-6 py-4 font-medium">Burger King</td>
                                <td className="px-6 py-4">Forum Mall</td>
                                <td className="px-6 py-4">{formatCurrency(120000)}</td>
                                <td className="px-6 py-4 text-yellow-600">Processing</td>
                                <td className="px-6 py-4">Yesterday</td>
                            </tr>
                            <tr className="border-b">
                                <td className="px-6 py-4 font-medium">Pizza Hut</td>
                                <td className="px-6 py-4">Phoenix Marketcity</td>
                                <td className="px-6 py-4">{formatCurrency(85000)}</td>
                                <td className="px-6 py-4 text-green-600">Paid</td>
                                <td className="px-6 py-4">02 Feb 2026</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
