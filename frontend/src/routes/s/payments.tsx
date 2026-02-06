import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import {
    Building2,
    LayoutDashboard,
    DollarSign,
    FileText,
    LogOut,
    Search,
    Filter,
    Download,
    AlertCircle,
    CheckCircle2,
    Clock,
    TrendingUp,
    Calendar,
    Building,
} from 'lucide-react'

export const Route = createFileRoute('/s/payments')({
    component: PaymentsPage,
})

function PaymentsPage() {
    const settlements = [
        {
            id: 's1',
            requestId: 'SR-2024-001',
            kitchen: 'Burger House',
            mall: 'Phoenix Mall',
            amount: 45230,
            requestDate: '2026-02-02',
            daysAgo: 2,
            status: 'pending',
            bankAccount: '****1234',
            documents: 3,
            previousPayouts: 12,
        },
        {
            id: 's2',
            requestId: 'SR-2024-002',
            kitchen: 'Pizza Palace',
            mall: 'Select City Walk',
            amount: 38900,
            requestDate: '2026-02-03',
            daysAgo: 1,
            status: 'pending',
            bankAccount: '****5678',
            documents: 2,
            previousPayouts: 8,
        },
        {
            id: 's3',
            requestId: 'SR-2024-003',
            kitchen: 'Sushi Bar',
            mall: 'Forum Mall',
            amount: 32100,
            requestDate: '2026-02-01',
            daysAgo: 3,
            status: 'pending',
            bankAccount: '****9012',
            documents: 4,
            previousPayouts: 15,
        },
        {
            id: 's4',
            requestId: 'SR-2024-004',
            kitchen: 'Taco Fiesta',
            mall: 'Phoenix Mall',
            amount: 18500,
            requestDate: '2026-02-03',
            daysAgo: 1,
            status: 'pending',
            bankAccount: '****3456',
            documents: 2,
            previousPayouts: 5,
        },
        {
            id: 's5',
            requestId: 'SR-2024-005',
            kitchen: 'Noodle Station',
            mall: 'Inorbit Mall',
            amount: 10500,
            requestDate: '2026-01-31',
            daysAgo: 4,
            status: 'urgent',
            bankAccount: '****7890',
            documents: 1,
            previousPayouts: 3,
        },
    ]

    const recentPayouts = [
        {
            id: 'p1',
            requestId: 'SR-2024-000',
            kitchen: 'Sandwich Corner',
            mall: 'Phoenix Mall',
            amount: 28900,
            processedDate: '2026-02-03',
            status: 'completed',
            transactionId: 'TXN-2024-123456',
        },
        {
            id: 'p2',
            requestId: 'SR-2024-999',
            kitchen: 'Coffee Hub',
            mall: 'Select City Walk',
            amount: 15600,
            processedDate: '2026-02-02',
            status: 'completed',
            transactionId: 'TXN-2024-123455',
        },
        {
            id: 'p3',
            requestId: 'SR-2024-998',
            kitchen: 'Juice Bar',
            mall: 'Forum Mall',
            amount: 12300,
            processedDate: '2026-02-01',
            status: 'completed',
            transactionId: 'TXN-2024-123454',
        },
    ]

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return <Badge className="bg-orange-100 text-orange-700 border-orange-200">Pending</Badge>
            case 'urgent':
                return <Badge className="bg-red-100 text-red-700 border-red-200 uppercase font-black tracking-tighter shadow-lg shadow-red-500/10">Urgent</Badge>
            case 'completed':
                return <Badge className="bg-green-100 text-green-700 border-green-200">Completed</Badge>
            case 'rejected':
                return <Badge className="bg-slate-100 text-slate-700 border-slate-200">Rejected</Badge>
            default:
                return <Badge>Unknown</Badge>
        }
    }

    const stats = {
        pendingCount: settlements.length,
        pendingAmount: settlements.reduce((sum, s) => sum + s.amount, 0),
        processedToday: 3,
        processedAmount: recentPayouts.reduce((sum, p) => sum + p.amount, 0),
        avgProcessingTime: 2.5,
        totalProcessed: 156,
    }

    return (
        <div className="flex min-h-screen bg-[#f8fafc] font-sans selection:bg-slate-200">
            {/* Sidebar - Responsive HUD feel */}
            <aside className="w-24 lg:w-72 bg-white border-r border-slate-200/60 flex flex-col sticky top-0 h-screen z-20">
                <div className="p-8 border-b border-slate-100/80">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-slate-950 rounded-[1.25rem] shadow-lg shadow-slate-200 ring-4 ring-slate-50">
                            <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div className="hidden lg:block">
                            <h1 className="text-xl font-black tracking-tight text-slate-950">Eateasy</h1>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Platform Admin</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 lg:p-6 space-y-2 mt-4">
                    <NavItem href="/s" icon={<LayoutDashboard />} label="Dashboard" />
                    <NavItem href="/s/payments" icon={<DollarSign />} label="Payments" active />
                    <NavItem href="/s/logs" icon={<FileText />} label="Logs" />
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
                    {/* Header with Title & Action */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-12">
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-950 leading-none">
                                Settlements <span className="text-slate-300">Treasury</span>
                            </h2>
                            <div className="flex items-center gap-2 mt-4">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                                <p className="text-slate-500 font-bold text-sm tracking-tight">Active Financial Control Active</p>
                            </div>
                        </div>
                        <Button className="h-12 md:h-14 px-6 md:px-8 rounded-[1.25rem] bg-slate-950 hover:bg-slate-800 text-white font-black uppercase tracking-widest text-[9px] md:text-[10px] shadow-2xl shadow-slate-950/20 gap-3 group shrink-0">
                            <Download className="h-4 w-4" />
                            Consolidated Export
                        </Button>
                    </div>

                    <div className="space-y-12">
                        {/* HUD Stats Area - Standardized Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                            <PrimaryStatCard
                                icon={<AlertCircle className="h-6 w-6 text-orange-600" />}
                                bgColor="bg-orange-50"
                                label="AWAITING"
                                value={stats.pendingCount.toString()}
                                subValue={`₹${stats.pendingAmount.toLocaleString()}`}
                                subColor="text-orange-600"
                            />

                            <PrimaryStatCard
                                icon={<CheckCircle2 className="h-6 w-6 text-emerald-600" />}
                                bgColor="bg-emerald-50"
                                label="DISPOSED"
                                value={stats.processedToday.toString()}
                                subValue={`₹${stats.processedAmount.toLocaleString()}`}
                                subColor="text-emerald-600"
                            />

                            <PrimaryStatCard
                                icon={<Clock className="h-6 w-6 text-blue-600" />}
                                bgColor="bg-blue-50"
                                label="CYCLE TIME"
                                value={`${stats.avgProcessingTime}d`}
                                subValue="TURNAROUND"
                                subColor="text-slate-500"
                            />

                            <PrimaryStatCard
                                icon={<TrendingUp className="h-6 w-6 text-indigo-600" />}
                                bgColor="bg-indigo-50"
                                label="VOLUME"
                                value={stats.totalProcessed.toString()}
                                subValue="MONTH TO DATE"
                                subColor="text-slate-500"
                            />
                        </div>

                        {/* Search & Filter */}
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                <input
                                    placeholder="Global financial search (Unit, ID, Merchant)..."
                                    className="w-full pl-12 h-14 rounded-2xl border border-slate-200 bg-white shadow-sm focus:ring-0 font-medium text-slate-600 outline-none"
                                />
                            </div>
                            <Button variant="outline" className="h-14 rounded-2xl px-6 border-slate-200 gap-3 font-bold text-slate-600">
                                <Filter className="h-4 w-4" />
                                Advanced Filters
                            </Button>
                        </div>

                        {/* Pending Settlement Requests */}
                        <Card className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden">
                            <CardHeader className="p-10 border-b border-slate-50 bg-white/50">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-2xl font-black text-slate-900">Request Queue</CardTitle>
                                        <CardDescription className="font-bold text-slate-400 uppercase tracking-widest text-[10px] mt-1">Authorized payout authorizations pending execution</CardDescription>
                                    </div>
                                    <Badge className="bg-red-500 text-white font-black px-6 py-2 rounded-2xl shadow-lg shadow-red-500/20 text-[10px] uppercase tracking-widest border-none">
                                        {stats.pendingCount} FLAGGS
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-50">
                                    {settlements.map((settlement) => (
                                        <div
                                            key={settlement.id}
                                            className="flex flex-col lg:flex-row lg:items-center justify-between p-10 hover:bg-slate-50/50 gap-8"
                                        >
                                            <div className="flex items-start gap-8 flex-1">
                                                <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-slate-900 text-white shadow-xl shadow-slate-900/20 flex-shrink-0">
                                                    <DollarSign className="h-8 w-8" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-4 mb-3 flex-wrap">
                                                        <p className="font-black text-xl text-slate-900">{settlement.kitchen}</p>
                                                        {getStatusBadge(settlement.status)}
                                                        <Badge variant="outline" className="font-black text-[8px] border-slate-200 text-slate-400 uppercase tracking-widest">
                                                            {settlement.requestId}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                                                        <span className="flex items-center gap-2">
                                                            <Building className="h-3 w-3" />
                                                            {settlement.mall}
                                                        </span>
                                                        <span className="flex items-center gap-2">
                                                            <Calendar className="h-3 w-3" />
                                                            {settlement.daysAgo} Days Aging
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-6 text-[10px] font-bold text-slate-400/60 lowercase tracking-widest">
                                                        <span>Bank Hash: {settlement.bankAccount}</span>
                                                        <span>{settlement.documents} audit artifacts verified</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
                                                <div className="text-left md:text-right">
                                                    <p className="font-black text-4xl text-slate-900 tracking-tighter">
                                                        ₹{settlement.amount.toLocaleString()}
                                                    </p>
                                                    <p className="font-black text-[8px] text-slate-300 uppercase tracking-[0.2em] mt-2">Gross Settlement</p>
                                                </div>
                                                <Button className="w-full md:w-auto h-14 px-8 rounded-2xl bg-white border border-slate-200 text-slate-900 font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 shadow-sm">
                                                    Authorize
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Payouts */}
                        <Card className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden">
                            <CardHeader className="p-10 border-b border-slate-50">
                                <CardTitle className="text-2xl font-black text-slate-900">Execution History</CardTitle>
                                <CardDescription className="font-bold text-slate-400 uppercase tracking-widest text-[10px] mt-1">Recently finalized financial transfers</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-50">
                                    {recentPayouts.map((payout) => (
                                        <div
                                            key={payout.id}
                                            className="flex flex-col md:flex-row md:items-center justify-between p-8 hover:bg-slate-50/30 gap-8"
                                        >
                                            <div className="flex items-center gap-8 flex-1">
                                                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 grayscale">
                                                    <CheckCircle2 className="h-6 w-6" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-4 mb-2 flex-wrap">
                                                        <p className="font-black text-lg text-slate-900 leading-none">{payout.kitchen}</p>
                                                        {getStatusBadge(payout.status)}
                                                    </div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                        {payout.mall} • ID: {payout.requestId}
                                                    </p>
                                                    <p className="text-[8px] font-bold text-slate-300 uppercase tracking-widest mt-2">
                                                        TXN_HASH: {payout.transactionId}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-left md:text-right">
                                                <p className="font-black text-2xl text-slate-900 tabular-nums">
                                                    ₹{payout.amount.toLocaleString()}
                                                </p>
                                                <p className="font-black text-[8px] text-slate-300 uppercase tracking-widest mt-1">
                                                    Processed {payout.processedDate}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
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

function PrimaryStatCard({ icon, bgColor, label, value, subValue, subColor, subIcon }: {
    icon: React.ReactNode,
    bgColor: string,
    label: string,
    value: string,
    subValue: string,
    subColor: string,
    subIcon?: React.ReactNode
}) {
    return (
        <Card className="border-slate-200/60 shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white whitespace-nowrap min-w-0">
            <CardContent className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 ${bgColor} rounded-2xl shadow-inner shrink-0`}>
                        {icon}
                    </div>
                    <Badge variant="outline" className="font-black border-slate-100 text-[10px] tracking-widest text-slate-400 shrink-0">
                        {label}
                    </Badge>
                </div>
                <div className="space-y-1 overflow-hidden">
                    <p className="text-2xl md:text-3xl font-black text-slate-950 tracking-tighter truncate">{value}</p>
                    <div className={`flex items-center gap-1.5 ${subColor}`}>
                        {subIcon}
                        <p className="text-[10px] font-black uppercase tracking-widest truncate">{subValue}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

