import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '../../components/ui/badge'
import {
    ArrowRight,
    TrendingUp,
    DollarSign,
    ChefHat,
    LayoutDashboard,
    ListOrdered,
    Menu as MenuIcon,
    LogOut,
    Activity,
    Target,
    Zap
} from 'lucide-react'

export const Route = createFileRoute('/k/')({
    component: KitchenDashboard,
})

function KitchenDashboard() {
    const stats = {
        pendingOrders: 12,
        completedToday: 45,
        avgPrepTime: '8m',
        todayRevenue: 12450,
        outOfStock: 2,
        activeCustomers: 28,
    }

    const recentOrders = [
        { id: '#103', status: 'delivered', time: '5m ago', items: 3, amount: 450 },
        { id: '#102', status: 'preparing', time: '12m ago', items: 2, amount: 320 },
        { id: '#104', status: 'new', time: '15m ago', items: 5, amount: 680 },
        { id: '#101', status: 'ready', time: '18m ago', items: 1, amount: 150 },
    ]

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-emerald-500 text-emerald-500'
            case 'ready': return 'bg-blue-500 text-blue-500'
            case 'preparing': return 'bg-orange-500 text-orange-500'
            case 'new': return 'bg-blue-400 text-blue-400'
            default: return 'bg-slate-400 text-slate-400'
        }
    }

    return (
        <div className="flex min-h-screen bg-[#f8fafc] font-sans selection:bg-slate-200">
            {/* Sidebar - Consistent with Orders Page */}
            <aside className="w-24 lg:w-72 bg-white border-r border-slate-200/60 flex flex-col sticky top-0 h-screen z-20">
                <div className="p-8 border-b border-slate-100/80">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-slate-950 rounded-[1.25rem] shadow-lg shadow-slate-200 ring-4 ring-slate-50">
                            <ChefHat className="h-6 w-6 text-white" />
                        </div>
                        <div className="hidden lg:block">
                            <h1 className="text-xl font-black tracking-tight text-slate-950">Eateasy</h1>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kitchen Pro</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 lg:p-6 space-y-2 mt-4">
                    <NavItem href="/k" icon={<LayoutDashboard />} label="Dashboard" active />
                    <NavItem href="/k/orders" icon={<ListOrdered />} label="Orders" />
                    <NavItem href="/k/menu" icon={<MenuIcon />} label="Menu" />
                </nav>

                <div className="p-6 border-t border-slate-100/80">
                    <button className="group flex items-center justify-center lg:justify-start gap-4 px-5 py-4 text-slate-400 bg-red-50 rounded-[1.25rem] w-full font-black uppercase tracking-widest text-[10px]">
                        <LogOut className="h-5 w-5" />
                        <span className="hidden lg:block">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]">
                <div className="p-4 md:p-8 lg:p-12 max-w-[1800px] mx-auto">

                    {/* Header with Title */}
                    <div className="mb-12 md:mb-16">
                        <div>
                            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-slate-950 leading-none">
                                Performance <br />
                                <span className="text-slate-300">Overview</span>
                            </h2>
                        </div>
                    </div>

                    <div className="space-y-12 md:space-y-16">
                        {/* High-Fidelity Stats Grid */}
                        <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
                            <StatCard
                                icon={<Activity className="text-orange-500" />}
                                label="Pending Load"
                                value={stats.pendingOrders.toString()}
                                sub="High Traffic"
                                trend="up"
                            />
                            <StatCard
                                icon={<Zap className="text-yellow-500" />}
                                label="Prep Efficiency"
                                value={stats.avgPrepTime}
                                sub="-2m vs Yesterday"
                                trend="up"
                            />
                            <StatCard
                                icon={<DollarSign className="text-emerald-500" />}
                                label="Real-time Revenue"
                                value={`₹${stats.todayRevenue.toLocaleString()}`}
                                sub="+18.4% Growth"
                                trend="up"
                            />
                            <StatCard
                                icon={<Target className="text-blue-500" />}
                                label="Completion Rate"
                                value="94.2%"
                                sub="98/104 Orders"
                                trend="up"
                            />
                        </div>

                        <div className="w-full">
                            {/* Recent Activity Feed */}
                            <div>
                                <section>
                                    <div className="flex items-center justify-between mb-8 px-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-slate-950 tracking-tight">Recent Activity Feed</h3>
                                            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">Live Processing Stream</p>
                                        </div>
                                        <Badge variant="outline" className="border-slate-200 rounded-xl px-4 py-2 font-black text-[10px] text-slate-400 uppercase tracking-widest">REAL-TIME</Badge>
                                    </div>

                                    <div className="space-y-4">
                                        {recentOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="group flex items-center justify-between p-6 rounded-[2.5rem] bg-white border border-slate-200/60 shadow-sm"
                                            >
                                                <div className="flex items-center gap-6">
                                                    <div className="relative">
                                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-50 border border-slate-100`}>
                                                            <div className={`w-3 h-3 rounded-full ${getStatusStyles(order.status).split(' ')[0]} shadow-lg ring-4 ring-white shadow-sm ring-white`} />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-xl text-slate-950">#{order.id.replace('#', '')}</p>
                                                        <div className="flex items-center gap-3 mt-1.5">
                                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{order.items} ITEMS</span>
                                                            <div className="w-1 h-1 rounded-full bg-slate-200" />
                                                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">{order.time}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-8">
                                                    <div className="flex flex-col items-end mr-4">
                                                        <span className="text-lg font-black text-slate-950 tracking-tight">₹{order.amount}</span>
                                                        <Badge variant="outline" className={`mt-1 border-slate-100 font-bold text-[8px] tracking-[0.1em] px-2 rounded-md uppercase ${getStatusStyles(order.status).split(' ')[1]}`}>
                                                            {order.status}
                                                        </Badge>
                                                    </div>
                                                    <div className="p-3 bg-slate-50 rounded-xl shadow-inner">
                                                        <ArrowRight className="h-5 w-5" />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

// Support Components

function NavItem({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <a
            href={href}
            className={`flex items-center gap-4 px-5 py-4 rounded-[1.25rem] group ${active
                ? 'bg-slate-950 text-white shadow-xl shadow-slate-200'
                : 'text-slate-400 bg-slate-50 border-slate-100'
                }`}
        >
            <div className={`${active ? 'text-white' : 'text-slate-950'}`}>
                {icon}
            </div>
            <span className="hidden lg:block text-[11px] font-black uppercase tracking-[0.1em]">{label}</span>
        </a>
    )
}

function StatCard({ icon, label, value, sub, trend }: { icon: React.ReactNode, label: string, value: string, sub: string, trend: 'up' | 'down' }) {
    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm flex flex-col justify-between group">
            <div>
                <div className="flex items-center justify-between mb-8">
                    <div className="p-4 bg-slate-50 rounded-2xl shadow-inner">
                        {icon}
                    </div>
                    {trend === 'up' ? (
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                            <TrendingUp className="h-4 w-4" />
                        </div>
                    ) : (
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                            <TrendingUp className="h-4 w-4 rotate-180" />
                        </div>
                    )}
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">{label}</label>
                    <span className="text-4xl font-black text-slate-950 tracking-tighter block">{value}</span>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-50">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">{sub}</p>
            </div>
        </div>
    )
}
