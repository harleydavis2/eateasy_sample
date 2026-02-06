import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import {
    Building2,
    LayoutDashboard,
    Store,
    UtensilsCrossed,
    Settings as SettingsIcon,
    LogOut
} from 'lucide-react'

export const Route = createFileRoute('/a/')({
    component: AdminDashboard,
})

function AdminDashboard() {
    const stats = {
        totalRevenue: 450000,
        revenueLabel: 'Monthly Revenue (Rent/Comm)',
        activeFoodCourts: 3,
        totalFoodCourts: 4,
        activeKitchens: 12,
        totalKitchens: 15,
        occupancyRate: 80,
    }

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-slate-200">
            {/* Sidebar - Consistent with other modules */}
            <aside className="w-24 lg:w-72 bg-white border-r border-slate-200/60 flex flex-col sticky top-0 h-screen z-20">
                <div className="p-8 border-b border-slate-100/80">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-slate-950 rounded-[1.25rem] shadow-lg shadow-slate-200 ring-4 ring-slate-50">
                            <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div className="hidden lg:block">
                            <h1 className="text-xl font-black tracking-tight text-slate-950">Eateasy</h1>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Mall Admin</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 lg:p-6 space-y-2 mt-4">
                    <NavItem href="/a" icon={<LayoutDashboard />} label="Dashboard" active />
                    <NavItem href="/a/foodcourts" icon={<Store />} label="Food Courts" />
                    <NavItem href="/a/kitchens" icon={<UtensilsCrossed />} label="Kitchens" />
                    <NavItem href="/a/settings" icon={<SettingsIcon />} label="Settings" />
                </nav>

                <div className="p-6 border-t border-slate-100/80">
                    <button className="group flex items-center justify-center lg:justify-start gap-4 px-5 py-4 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-[1.25rem] w-full font-black uppercase tracking-widest text-[10px]">
                        <LogOut className="h-5 w-5" />
                        <span className="hidden lg:block">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]">
                <div className="p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto">
                    {/* Header with Title */}
                    <div className="mb-12 md:mb-16">
                        <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-950 leading-none">
                            Operations <span className="text-slate-300">Overview</span>
                        </h2>
                        <div className="flex items-center gap-2 mt-4">
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                            <p className="text-slate-500 font-bold text-sm tracking-tight">Facility Monitoring Active</p>
                        </div>
                    </div>

                    <div className="space-y-12">
                        {/* Operational Stats Grid */}
                        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                            <Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white group">
                                <CardContent className="p-8 md:p-10">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="p-4 bg-blue-50 rounded-2xl shadow-inner">
                                            <Store className="h-8 w-8 text-blue-600" />
                                        </div>
                                        <Badge variant="outline" className="font-black border-slate-100 text-[10px] tracking-widest text-slate-400 uppercase">Operational</Badge>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-6xl font-black text-slate-950 tracking-tighter flex items-baseline gap-2">
                                            {stats.activeFoodCourts}
                                            <span className="text-2xl text-slate-300 font-black">/ {stats.totalFoodCourts}</span>
                                        </p>
                                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Active Food Court Facilities</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white group">
                                <CardContent className="p-8 md:p-10">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="p-4 bg-purple-50 rounded-2xl shadow-inner">
                                            <UtensilsCrossed className="h-8 w-8 text-purple-600" />
                                        </div>
                                        <Badge variant="outline" className="font-black border-slate-100 text-[10px] tracking-widest text-slate-400 uppercase">{stats.occupancyRate}% Occupied</Badge>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-6xl font-black text-slate-950 tracking-tighter flex items-baseline gap-2">
                                            {stats.activeKitchens}
                                            <span className="text-2xl text-slate-300 font-black">/ {stats.totalKitchens}</span>
                                        </p>
                                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Leased Kitchen Base Units</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

// Reusable Components

function NavItem({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <a
            href={href}
            className={`flex items-center gap-4 px-5 py-4 rounded-[1.25rem] group ${active
                ? 'bg-slate-950 text-white shadow-xl shadow-slate-200'
                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-950 border border-transparent hover:border-slate-100'
                }`}
        >
            <div className={`${active ? 'text-white' : 'group-hover:text-slate-950'}`}>
                {icon}
            </div>
            <span className="hidden lg:block text-[11px] font-black uppercase tracking-[0.1em]">{label}</span>
        </a>
    )
}

