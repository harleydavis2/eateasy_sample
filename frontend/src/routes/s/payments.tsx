import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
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

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const item = {
    hidden: { y: 20, opacity: 0 },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            stiffness: 100,
        },
    },
}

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
                return <Badge className="bg-orange-600/10 text-orange-700 border-orange-200">Pending</Badge>
            case 'urgent':
                return <Badge className="bg-red-600/10 text-red-700 border-red-200">Urgent</Badge>
            case 'completed':
                return <Badge className="bg-green-600/10 text-green-700 border-green-200">Completed</Badge>
            case 'rejected':
                return <Badge className="bg-gray-600/10 text-gray-700 border-gray-200">Rejected</Badge>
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
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-purple-50/20 font-sans">
            {/* Sidebar - Sticky & Glass */}
            <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 flex flex-col sticky top-0 h-screen z-10 shadow-sm">
                <div className="p-6 border-b border-gray-200/50">
                    <div className="flex items-center gap-2 text-primary">
                        <div className="p-2 bg-purple-100 rounded-xl">
                            <Building2 className="h-6 w-6 text-purple-600" />
                        </div>
                        <h1 className="text-lg font-bold tracking-tight">Platform Admin</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a
                        href="/s"
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    <a
                        href="/s/payments"
                        className="flex items-center gap-3 px-4 py-3 bg-purple-50 text-purple-900 rounded-xl font-medium shadow-sm ring-1 ring-purple-100"
                    >
                        <DollarSign className="h-5 w-5" />
                        <span>Payments</span>
                    </a>
                    <a
                        href="/s/logs"
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 rounded-xl transition-all"
                    >
                        <FileText className="h-5 w-5" />
                        <span>Activity Logs</span>
                    </a>
                </nav>

                <div className="p-4 border-t border-gray-200/50">
                    <button className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full font-medium">
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8 max-w-[1600px] mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8"
                    >
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Payments & Settlements</h2>
                            <p className="text-gray-500 mt-1">Manage kitchen payout requests and transaction history</p>
                        </div>
                        <Button className="w-full md:w-auto bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/20">
                            <Download className="mr-2 h-4 w-4" />
                            Export Report
                        </Button>
                    </motion.div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-6"
                    >
                        {/* Stats Overview */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {[
                                { title: "Pending Requests", value: stats.pendingCount, sub: `₹${stats.pendingAmount.toLocaleString()} total`, icon: AlertCircle, color: "red", border: "red" },
                                { title: "Processed Today", value: stats.processedToday, sub: `₹${stats.processedAmount.toLocaleString()} paid out`, icon: CheckCircle2, color: "green", border: "green" },
                                { title: "Avg Processing Time", value: `${stats.avgProcessingTime} days`, sub: "From request to payout", icon: Clock, color: "blue", border: "blue" },
                                { title: "Total Processed", value: stats.totalProcessed, sub: "This month", icon: TrendingUp, color: "purple", border: "purple" }
                            ].map((stat, i) => (
                                <motion.div key={i} variants={item}>
                                    <Card className={`border-l-4 border-l-${stat.border}-500 hover:shadow-lg transition-all hover:-translate-y-1 bg-white/60 backdrop-blur-sm h-full`}>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                                            <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                                        </CardHeader>
                                        <CardContent>
                                            <div className={`text-2xl xl:text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {stat.sub}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Search & Filter */}
                        <motion.div variants={item} className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search by kitchen, mall, or request ID..."
                                    className="pl-10 h-11 bg-white/60 backdrop-blur-sm border-gray-200/50"
                                />
                            </div>
                            <Button variant="outline" className="w-full md:w-auto h-11 bg-white/60 border-gray-200/50">
                                <Filter className="mr-2 h-4 w-4" />
                                Filters
                            </Button>
                        </motion.div>

                        {/* Pending Settlement Requests */}
                        <motion.div variants={item}>
                            <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle>Pending Settlement Requests</CardTitle>
                                            <CardDescription>Review kitchen payout requests</CardDescription>
                                        </div>
                                        <Badge variant="destructive" className="text-lg px-3 py-1 shadow-md shadow-red-500/20">
                                            {stats.pendingCount} Pending
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {settlements.map((settlement) => (
                                            <div
                                                key={settlement.id}
                                                className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all gap-4"
                                            >
                                                <div className="flex items-start gap-4 flex-1">
                                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex-shrink-0">
                                                        <DollarSign className="h-6 w-6" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                            <p className="font-bold text-gray-900">{settlement.kitchen}</p>
                                                            {getStatusBadge(settlement.status)}
                                                            <Badge variant="outline" className="text-xs border-gray-200 bg-gray-50/50">
                                                                {settlement.requestId}
                                                            </Badge>
                                                        </div>
                                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-2">
                                                            <span className="flex items-center gap-1">
                                                                <Building className="h-3 w-3" />
                                                                {settlement.mall}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                Requested {settlement.daysAgo} days ago
                                                            </span>
                                                        </div>
                                                        <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                                                            <span>Bank: {settlement.bankAccount}</span>
                                                            <span>{settlement.documents} documents check</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                                    <div className="text-left md:text-right">
                                                        <p className="font-bold text-2xl text-gray-900">
                                                            ₹{settlement.amount.toLocaleString()}
                                                        </p>
                                                        <p className="text-xs text-gray-500">Settlement amount</p>
                                                    </div>
                                                    {/* Actions Removed as requested */}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Recent Payouts */}
                        <motion.div variants={item}>
                            <Card className="border-gray-200/60 bg-white/80 backdrop-blur-sm shadow-sm">
                                <CardHeader>
                                    <CardTitle>Recent Payouts</CardTitle>
                                    <CardDescription>Successfully processed settlements</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentPayouts.map((payout) => (
                                            <div
                                                key={payout.id}
                                                className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-gray-100 bg-white/50 hover:bg-white hover:shadow-md transition-all gap-4"
                                            >
                                                <div className="flex items-center gap-4 flex-1">
                                                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-50 text-green-600 ring-4 ring-green-50/50">
                                                        <CheckCircle2 className="h-5 w-5" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                            <p className="font-semibold text-gray-900">{payout.kitchen}</p>
                                                            {getStatusBadge(payout.status)}
                                                        </div>
                                                        <p className="text-sm text-gray-500">
                                                            {payout.mall} • {payout.requestId}
                                                        </p>
                                                        <p className="text-xs text-gray-400 mt-1">
                                                            Transaction ID: {payout.transactionId}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-left md:text-right">
                                                    <p className="font-bold text-lg text-green-600">
                                                        ₹{payout.amount.toLocaleString()}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        Processed on {payout.processedDate}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
