"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Utensils, QrCode, ArrowRight } from "lucide-react";

export default function CustomerLanding() {
    const [seatNumber, setSeatNumber] = useState("");
    const router = useRouter();

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        if (seatNumber) {
            // In a real app, we would validate the seat and fetch the linked food court
            router.push(`/customer/menu?seat=${seatNumber}`);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-secondary to-transparent -z-10" />

            <div className="max-w-md w-full animate-fade-in text-center">
                <div className="mb-8 flex justify-center">
                    <div className="w-20 h-20 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-xl rotate-3">
                        <Utensils className="w-10 h-10" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold mb-2">Welcome to Synergeek Eateasy</h1>
                <p className="text-muted mb-8">
                    Order food from multiple kitchens in one go. Enter your seat number to begin.
                </p>

                <form onSubmit={handleStart} className="card bg-white/50 backdrop-blur-sm border-secondary shadow-lg">
                    <div className="mb-6">
                        <label htmlFor="seat" className="block text-left text-sm font-medium mb-2">
                            Seat / Table Number
                        </label>
                        <div className="relative">
                            <QrCode className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                            <input
                                id="seat"
                                type="text"
                                placeholder="e.g. A-45"
                                className="input pl-10 text-lg py-6"
                                value={seatNumber}
                                onChange={(e) => setSeatNumber(e.target.value)}
                                required
                            />
                        </div>
                        <p className="text-xs text-muted-foreground text-left mt-2">
                            Usually found on the QR code sticker on your table.
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full py-6 text-lg group"
                    >
                        Start Ordering
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 flex justify-center gap-6 text-sm text-muted">
                    <span className="flex items-center gap-1">Fast Checkout</span>
                    <span className="flex items-center gap-1">Live Tracking</span>
                    <span className="flex items-center gap-1">No App Needed</span>
                </div>
            </div>
        </div>
    );
}
