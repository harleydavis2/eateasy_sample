"use client";

import DashboardLayout from "@/components/DashboardLayout";
import {
    BarChart3,
    Building2,
    CreditCard,
    Settings,
    Users
} from "lucide-react";
import { LayoutDashboard } from "lucide-react";

const sidebarItems = [
    { label: "Overview", href: "/platform", icon: LayoutDashboard },
    { label: "Malls Management", href: "/platform/malls", icon: Building2 },
    { label: "Payments & payouts", href: "/platform/payments", icon: CreditCard },
    { label: "User Audit", href: "/platform/users", icon: Users },
    { label: "Settings", href: "/platform/settings", icon: Settings },
];

export default function PlatformLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Platform Admin" items={sidebarItems}>
            {children}
        </DashboardLayout>
    );
}
