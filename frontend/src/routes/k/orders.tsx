import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { ChefHat, ListOrdered, LayoutDashboard, Menu as MenuIcon, LogOut, Bell, Check, Clock, Timer, Users, Flame } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/k/orders')({
    component: KitchenOrdersPage,
})

function KitchenOrdersPage() {
    const [activeTab, setActiveTab] = useState('active')

    // Mock data for orders
    const newOrders = [
        {
            id: '#101',
            table: 'T-12',
            time: '2m ago',
            items: ['Double Whopper x2', 'Large Fries', 'Coke Zero'],
            priority: 'high'
        },
        {
            id: '#104',
            table: 'T-03',
            time: '5m ago',
            items: ['Chicken Garden Salad', 'Mineral Water'],
            priority: 'normal'
        }
    ]

    const preparingOrders = [
        {
            id: '#102',
            table: 'T-05',
            time: '12m',
            items: ['Chicken Royale XL', 'Onion Rings'],
            readyToServe: true,
            chef: 'Chef Marco'
        }
    ]

    const readyOrders = [
        {
            id: '#103',
            table: 'T-08',
            items: ['Veggie Bean Burger'],
            delivered: true,
            completedAt: '10:45 AM'
        }
    ]

    return (
        <div className="flex min-h-screen bg-[#f8fafc] font-sans selection:bg-slate-200">
            {/* Sidebar - Sleek & Modern */}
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
                    <NavItem href="/k" icon={<LayoutDashboard />} label="Dashboard" />
                    <NavItem href="/k/orders" icon={<ListOrdered />} label="Orders" active />
                    <NavItem href="/k/menu" icon={<MenuIcon />} label="Menu" />
                </nav>

                <div className="p-6 border-t border-slate-100/80">
                    <button className="group flex items-center justify-center lg:justify-start gap-4 px-5 py-4 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-[1.25rem] w-full font-black uppercase tracking-widest text-[10px]">
                        <LogOut className="h-5 w-5" />
                        <span className="hidden lg:block">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]">
                <div className="p-4 md:p-8 lg:p-12 max-w-[1800px] mx-auto">

                    {/* Top Stats Bar - Premium HUD feel */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
                        <div className="sm:col-span-2 xl:col-span-1 flex flex-col justify-center mb-2 xl:mb-0">
                            <h2 className="text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tighter text-slate-950 leading-none">
                                Orders <span className="text-slate-300">Queue</span>
                            </h2>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                <p className="text-slate-500 font-bold text-[10px] md:text-xs tracking-tight uppercase">Live Synchronized</p>
                            </div>
                        </div>

                        <StatCard icon={<Timer className="h-5 w-5 text-blue-500" />} label="Avg. Prep" value="14m" />
                        <StatCard icon={<Flame className="h-5 w-5 text-orange-500" />} label="Active" value={preparingOrders.length.toString()} />
                        <StatCard icon={<Users className="h-5 w-5 text-slate-500" />} label="Capacity" value="82%" />
                    </div>

                    {/* Tab Navigation - Ultra Modern Pills */}
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 mt-4 md:mt-0">
                            <TabsList className="bg-white/80 backdrop-blur-md p-1 rounded-[1.25rem] md:rounded-[1.5rem] border border-slate-200/60 shadow-sm h-auto inline-flex self-start overflow-x-auto scrollbar-hide">
                                <TabsTrigger value="active" className="px-5 md:px-8 py-2 md:py-3 rounded-xl font-black uppercase tracking-widest text-[9px] md:text-[10px] data-[state=active]:bg-slate-950 data-[state=active]:text-white">Active Pipeline</TabsTrigger>
                                <TabsTrigger value="history" className="px-5 md:px-8 py-2 md:py-3 rounded-xl font-black uppercase tracking-widest text-[9px] md:text-[10px] data-[state=active]:bg-slate-950 data-[state=active]:text-white">Order History</TabsTrigger>
                            </TabsList>

                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="px-3 md:px-4 py-2 bg-white border border-slate-200/60 rounded-[0.75rem] md:rounded-[1rem] shadow-sm flex items-center gap-2 md:gap-3">
                                    <div className="w-1.5 h-1.5 md:w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                                    <span className="text-[9px] md:text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none">Live Connection</span>
                                </div>
                                <Button variant="outline" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-[0.75rem] md:rounded-[1rem] border-slate-200 shadow-sm bg-white hover:bg-slate-50 relative group">
                                    <Bell className="h-4 w-4 md:h-5 md:w-5 text-slate-600" />
                                    <div className="absolute top-2.5 right-2.5 md:top-3 md:right-3 w-2 md:w-2.5 h-2 md:h-2.5 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-100" />
                                </Button>
                            </div>
                        </div>

                        <TabsContent value="active" className="mt-0 outline-none">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 xl:gap-8 items-start">

                                {/* 1. NEW ORDERS - Blue Theme */}
                                <Column
                                    title="Incoming"
                                    count={newOrders.length}
                                    color="blue"
                                    label="NEW"
                                >
                                    {newOrders.map((order) => (
                                        <OrderCard
                                            key={order.id}
                                            order={order}
                                            status="new"
                                            buttonLabel="Start Cooking"
                                            color="blue"
                                        />
                                    ))}
                                </Column>

                                {/* 2. PREPARING - Orange Theme */}
                                <Column
                                    title="In Progress"
                                    count={preparingOrders.length}
                                    color="orange"
                                    label="LIVE"
                                >
                                    {preparingOrders.map((order) => (
                                        <OrderCard
                                            key={order.id}
                                            order={order}
                                            status="cooking"
                                            buttonLabel="Done & Notify"
                                            color="orange"
                                        />
                                    ))}
                                </Column>

                                {/* 3. READY - Emerald Theme */}
                                <Column
                                    title="Ready"
                                    count={readyOrders.length}
                                    color="emerald"
                                    label="READY"
                                >
                                    {readyOrders.map((order) => (
                                        <OrderCard
                                            key={order.id}
                                            order={order}
                                            status="ready"
                                            color="emerald"
                                        />
                                    ))}
                                </Column>

                            </div>
                        </TabsContent>

                        <TabsContent value="history">
                            <div className="flex flex-col items-center justify-center py-32 bg-white/50 backdrop-blur-sm border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
                                <div className="p-6 bg-slate-50 rounded-full mb-6">
                                    <Clock className="h-12 w-12 text-slate-300" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Archive Empty</h3>
                                <p className="text-slate-400 mt-2 font-bold text-sm tracking-tight max-w-xs">Order history logs will appear here once orders are dispatched from the ready queue.</p>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    )
}

// Support Components for Redesign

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

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="bg-white p-4 lg:p-5 rounded-[1.5rem] md:rounded-[2rem] border border-slate-200/60 shadow-sm flex items-center group">
            <div className="flex items-center gap-3 lg:gap-4 w-full min-w-0">
                <div className="p-3 lg:p-4 bg-slate-50 rounded-xl lg:rounded-2xl shrink-0">
                    {icon}
                </div>
                <div className="min-w-0 flex-1 overflow-visible">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-0.5 truncate">{label}</label>
                    <span className="text-lg md:text-xl lg:text-2xl font-black text-slate-950 tracking-tight leading-none block">{value}</span>
                </div>
            </div>
        </div>
    )
}

function Column({ title, count, label, color, children }: { title: string, count: number, label: string, color: 'blue' | 'orange' | 'emerald', children: React.ReactNode }) {
    const colorMap = {
        blue: 'bg-blue-50/50 border-blue-100 ring-blue-50/50 text-blue-700',
        orange: 'bg-orange-50/50 border-orange-100 ring-orange-50/50 text-orange-700',
        emerald: 'bg-emerald-50/50 border-emerald-100 ring-emerald-50/50 text-emerald-700'
    }

    return (
        <div className="flex flex-col bg-white/80 backdrop-blur-md rounded-[2.5rem] p-5 border border-slate-200/60 min-h-[700px] shadow-sm ring-4 ring-slate-50/50">
            <div className="flex items-center justify-between mb-8 px-2">
                <div>
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{title}</h3>
                    <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${color === 'blue' ? 'bg-blue-500' : color === 'orange' ? 'bg-orange-500' : 'bg-emerald-500'}`} />
                        <span className="text-lg font-black text-slate-950">{count} Active</span>
                    </div>
                </div>
                <Badge className={`h-8 px-4 font-black text-[10px] tracking-widest rounded-xl border-2 ${colorMap[color]}`}>
                    {label}
                </Badge>
            </div>

            <div className="space-y-5 scrollbar-hide overflow-y-auto">
                {children}
            </div>
        </div>
    )
}

function OrderCard({ order, status, buttonLabel, color }: { order: any, status: 'new' | 'cooking' | 'ready', buttonLabel?: string, color: 'blue' | 'orange' | 'emerald' }) {
    const isReady = status === 'ready'

    return (
        <Card className={`group border-slate-200/60 shadow-lg rounded-[2rem] overflow-hidden bg-white relative h-[420px] flex flex-col ${isReady ? 'opacity-80 grayscale-[0.2]' : ''}`}>
            {/* Top Priority Bar */}
            {order.priority === 'high' && (
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500" />
            )}

            <CardContent className="p-4 md:p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-5 pb-4 border-b border-slate-50">
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-xl md:text-2xl font-black text-slate-950 tracking-tight leading-none">{order.id}</span>
                            <div className={`h-2 w-2 rounded-full ${color === 'blue' ? 'bg-blue-500 ring-4 ring-blue-50' : color === 'orange' ? 'bg-orange-500 ring-4 ring-orange-50' : 'bg-emerald-500'}`} />
                        </div>
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="border-slate-100 bg-slate-50 font-black text-[8px] md:text-[9px] h-5 px-2 rounded-md tracking-tighter text-slate-500">
                                {order.table}
                            </Badge>
                            {order.time && (
                                <span className="text-[8px] md:text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none">{order.time}</span>
                            )}
                        </div>
                    </div>
                    {isReady ? (
                        <div className="h-10 w-10 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shrink-0">
                            <Check className="h-5 w-5 text-emerald-600 stroke-[3]" />
                        </div>
                    ) : (
                        <div className="bg-slate-50 p-2 rounded-xl shrink-0">
                            <Clock className="h-4 w-4 text-slate-300" />
                        </div>
                    )}
                </div>

                <div className="space-y-3 mb-6 flex-1 overflow-y-auto scrollbar-hide pr-1">
                    {order.items.map((item: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3 group/item">
                            <div className={`h-1.5 w-1.5 rounded-full bg-slate-100 shrink-0 ${color === 'blue' ? 'group-hover/item:bg-blue-400' : 'group-hover/item:bg-orange-400'}`} />
                            <span className="text-xs md:text-sm font-bold text-slate-700 leading-tight break-words line-clamp-2">{item}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-auto pt-4">
                    {buttonLabel ? (
                        <Button className={`w-full h-12 md:h-14 rounded-[1.25rem] text-white font-black uppercase tracking-widest text-[9px] md:text-[10px] shadow-2xl ${color === 'blue'
                            ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
                            : 'bg-orange-600 hover:bg-orange-700 shadow-orange-200'
                            }`}>
                            {buttonLabel}
                        </Button>
                    ) : (
                        <div className="bg-emerald-50/80 backdrop-blur-sm h-12 md:h-14 px-4 rounded-[1.25rem] flex items-center justify-center gap-2 border border-emerald-100/50">
                            <Check className="h-4 w-4 text-emerald-600 stroke-[3] shrink-0" />
                            <span className="text-[9px] md:text-[10px] font-black text-emerald-700 uppercase tracking-widest truncate">Handed Over</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
