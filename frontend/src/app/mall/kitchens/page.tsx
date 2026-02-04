"use client";

import { useQuery } from "@tanstack/react-query";
import { Search, MoreVertical, Power, PowerOff } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

// Mock Data
const MOCK_KITCHENS = [
    { id: 1, name: "Spice Garden", mall: "City Center", status: "active", revenue: 45000 },
    { id: 2, name: "Burger King", mall: "City Center", status: "active", revenue: 120000 },
    { id: 3, name: "Pizza Hut", mall: "City Center", status: "inactive", revenue: 0 },
    { id: 4, name: "Taco Bell", mall: "Phoenix Marketcity", status: "active", revenue: 65000 },
];

export default function MallKitchensPage() {
    const [kitchens, setKitchens] = useState(MOCK_KITCHENS);
    const [search, setSearch] = useState("");

    const toggleStatus = (id: number) => {
        setKitchens(prev => prev.map(k => {
            if (k.id === id) {
                return { ...k, status: k.status === 'active' ? 'inactive' : 'active' };
            }
            return k;
        }));
    };

    const filtered = kitchens.filter(k => k.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Manage Kitchens</h1>
                    <p className="text-muted">Enable or disable kitchens in your food courts.</p>
                </div>
            </div>

            <div className="bg-background border rounded-lg overflow-hidden">
                <div className="p-4 border-b flex items-center gap-2">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search kitchens..."
                        className="bg-transparent outline-none w-full text-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <table className="w-full text-sm text-left">
                    <thead className="bg-secondary text-muted-foreground font-medium border-b">
                        <tr>
                            <th className="px-6 py-4 w-[40%]">Kitchen Name</th>
                            <th className="px-6 py-4">Food Court / Mall</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {filtered.map((k) => (
                            <tr key={k.id} className="hover:bg-secondary/20 transition-colors">
                                <td className="px-6 py-4 font-medium text-base">{k.name}</td>
                                <td className="px-6 py-4 text-muted-foreground">{k.mall}</td>
                                <td className="px-6 py-4">
                                    <span className={clsx(
                                        "px-2 py-1 rounded-full text-xs font-semibold capitalize inline-flex items-center gap-1",
                                        k.status === 'active'
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    )}>
                                        <span className={clsx("w-2 h-2 rounded-full", k.status === 'active' ? 'bg-green-500' : 'bg-red-500')} />
                                        {k.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => toggleStatus(k.id)}
                                        className={clsx(
                                            "btn text-xs h-8 px-3 border",
                                            k.status === 'active'
                                                ? "btn-outline text-red-600 border-red-200 hover:bg-red-50"
                                                : "btn-outline text-green-600 border-green-200 hover:bg-green-50"
                                        )}
                                    >
                                        {k.status === 'active' ? (
                                            <><PowerOff className="w-3 h-3 mr-1" /> Disable</>
                                        ) : (
                                            <><Power className="w-3 h-3 mr-1" /> Enable</>
                                        )}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filtered.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                        No kitchens found matching "{search}"
                    </div>
                )}
            </div>
        </div>
    );
}
