"use client";

import DashboardLayout from "@/components/DashboardLayout";
import {
    LayoutDashboard,
    MapPin,
    Store,
    Armchair,
    FileText
} from "lucide-react";

const sidebarItems = [
    { label: "Overview", href: "/mall", icon: LayoutDashboard },
    { label: "Food Courts", href: "/mall/food-courts", icon: MapPin },
    { label: "Kitchens", href: "/mall/kitchens", icon: Store },
    { label: "Seating Areas", href: "/mall/seats", icon: Armchair },
    { label: "Reports", href: "/mall/reports", icon: FileText },
];

export default function MallLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Mall Admin" items={sidebarItems}>
            {children}
        </DashboardLayout>
    );
}
