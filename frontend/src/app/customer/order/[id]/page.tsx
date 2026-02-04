"use client";

import { useSearchParams, useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, ChefHat, Home, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect, Suspense } from "react";

// Mock Order Status Stages
const STAGES = [
    { status: "received", label: "Order Received", icon: CheckCircle2, desc: "Kitchen has received your order" },
    { status: "preparing", label: "Preparing", icon: ChefHat, desc: "Chefs are working on your meal" },
    { status: "ready", label: "Ready to Serve", icon: Clock, desc: "Order is ready for pickup/delivery" },
    { status: "delivered", label: "Delivered", icon: CheckCircle2, desc: "Enjoy your meal!" },
];

function OrderTrackingContent() {
    const params = useParams();
    const searchParams = useSearchParams();
    const seat = searchParams.get("seat");
    const orderId = params.id;

    // Simulate status progression
    const [currentStage, setCurrentStage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentStage((prev) => (prev < 3 ? prev + 1 : prev));
        }, 4000); // Advance every 4 seconds for demo
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-fade-in relative bg-secondary/30">

            <div className="w-full max-w-md">
                <div className="mb-8">
                    <div className="mx-auto w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Order #{orderId} Confirmed!</h1>
                    <p className="text-muted">Sit back and relax at Table {seat}. We will bring it to you.</p>
                </div>

                <div className="card text-left p-6 mb-8 relative overflow-hidden">
                    {/* Progress Line */}
                    <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-secondary -z-10" />

                    <div className="space-y-8 relative">
                        {STAGES.map((stage, index) => {
                            const isActive = index === currentStage;
                            const isCompleted = index < currentStage;
                            const Icon = stage.icon;

                            return (
                                <div key={stage.status} className={`flex gap-4 ${index > currentStage ? 'opacity-40' : 'opacity-100'} transition-opacity duration-500`}>
                                    <div className={`
                       relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2 
                       ${isActive || isCompleted ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-muted text-muted-foreground'}
                       transition-colors duration-300
                     `}>
                                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="font-bold text-lg">{stage.label}</h3>
                                        <p className="text-sm text-muted-foreground">{stage.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {currentStage === 3 && (
                    <div className="animate-fade-in">
                        <Link href={`/customer/menu?seat=${seat}`} className="btn btn-primary w-full py-4">
                            Order More <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function OrderTrackingPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <OrderTrackingContent />
        </Suspense>
    );
}
