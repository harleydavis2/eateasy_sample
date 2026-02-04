"use client";

import DashboardLayout from "@/components/DashboardLayout";
import {
    ClipboardList,
    Utensils,
    History,
    Wallet,
    LayoutDashboard
} from "lucide-react";

const sidebarItems = [
    { label: "Overview", href: "/kitchen", icon: LayoutDashboard },
    { label: "Live Orders", href: "/kitchen/orders", icon: ClipboardList },
    { label: "Menu Management", href: "/kitchen/menu", icon: Utensils },
    { label: "Order History", href: "/kitchen/history", icon: History },
    { label: "Settlements", href: "/kitchen/finance", icon: Wallet },
];

export default function KitchenLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Kitchen Panel" items={sidebarItems}>
            {children}
        </DashboardLayout>
    );
}
