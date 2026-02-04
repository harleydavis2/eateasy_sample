"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Plus, MapPin, ArrowRight } from "lucide-react";

// Mock Data Service
const fetchMalls = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return [
        { id: 1, name: "City Center Mall", location: "Downtown", courts: 3, kitchens: 12 },
        { id: 2, name: "Phoenix Marketcity", location: "East Side", courts: 4, kitchens: 18 },
        { id: 3, name: "Forum Mall", location: "Koramangala", courts: 2, kitchens: 8 },
    ];
};

export default function MallsPage() {
    const { data: malls, isLoading, error } = useQuery({
        queryKey: ["malls"],
        queryFn: fetchMalls,
    });

    if (isLoading) return <div className="p-8 text-center text-muted">Loading malls...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Failed to load malls</div>;

    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-center sm:flex-row flex-col gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Malls Management</h1>
                    <p className="text-muted">Manage all registered malls and their configurations.</p>
                </div>
                <Link href="/platform/malls/new" className="btn btn-primary self-start sm:self-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Mall
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {malls?.map((mall) => (
                    <div key={mall.id} className="card hover:border-primary cursor-pointer group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-secondary rounded-full">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-medium text-muted bg-secondary px-2 py-1 rounded">
                                ID: {mall.id}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{mall.name}</h3>
                        <p className="text-sm text-muted mb-4">{mall.location}</p>

                        <div className="flex justify-between text-sm py-3 border-t border-b mb-4">
                            <div className="text-center w-1/2 border-r">
                                <span className="block font-bold text-lg">{mall.courts}</span>
                                <span className="text-muted text-xs">Food Courts</span>
                            </div>
                            <div className="text-center w-1/2">
                                <span className="block font-bold text-lg">{mall.kitchens}</span>
                                <span className="text-muted text-xs">Kitchens</span>
                            </div>
                        </div>

                        <button className="w-full btn btn-outline group-hover:bg-primary group-hover:text-primary-foreground">
                            Manage Mall <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
