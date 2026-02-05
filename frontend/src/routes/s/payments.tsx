import { createFileRoute } from '@tanstack/react-router'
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
    XCircle,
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
                return <Badge className="bg-orange-600">Pending</Badge>
            case 'urgent':
                return <Badge className="bg-red-600">Urgent</Badge>
            case 'completed':
                return <Badge className="bg-green-600">Completed</Badge>
            case 'rejected':
                return <Badge className="bg-gray-600">Rejected</Badge>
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
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <Building2 className="h-6 w-6" />
                        <h1 className="text-lg font-bold">Platform Admin</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <a
                        href="/s"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </a>
                    <a
                        href="/s/payments"
                        className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
                    >
                        <DollarSign className="h-5 w-5" />
                        <span>Payments</span>
                    </a>
                    <a
                        href="/s/logs"
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <FileText className="h-5 w-5" />
                        <span>Activity Logs</span>
                    </a>
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors w-full">
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">Payments & Settlements</h2>
                            <p className="text-gray-500 mt-1">Manage kitchen payout requests and transaction history</p>
                        </div>
                        <Button className="w-full md:w-auto">
                            <Download className="mr-2 h-4 w-4" />
                            Export Report
                        </Button>
                    </div>

                    {/* Stats Overview */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                        <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                                <AlertCircle className="h-5 w-5 text-red-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-red-600">{stats.pendingCount}</div>
                                <p className="text-xs text-gray-500 mt-1">
                                    ₹{stats.pendingAmount.toLocaleString()} total
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Processed Today</CardTitle>
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-green-600">{stats.processedToday}</div>
                                <p className="text-xs text-gray-500 mt-1">
                                    ₹{stats.processedAmount.toLocaleString()} paid out
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
                                <Clock className="h-5 w-5 text-blue-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-blue-600">{stats.avgProcessingTime} days</div>
                                <p className="text-xs text-gray-500 mt-1">From request to payout</p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Processed</CardTitle>
                                <TrendingUp className="h-5 w-5 text-purple-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-purple-600">{stats.totalProcessed}</div>
                                <p className="text-xs text-gray-500 mt-1">This month</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Search & Filter */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input placeholder="Search by kitchen, mall, or request ID..." className="pl-10" />
                        </div>
                        <Button variant="outline" className="w-full md:w-auto">
                            <Filter className="mr-2 h-4 w-4" />
                            Filters
                        </Button>
                    </div>

                    {/* Pending Settlement Requests */}
                    <Card className="mb-6">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Pending Settlement Requests</CardTitle>
                                    <CardDescription>Review and approve kitchen payout requests</CardDescription>
                                </div>
                                <Badge variant="destructive" className="text-lg px-3 py-1">
                                    {stats.pendingCount} Pending
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {settlements.map((settlement) => (
                                    <div
                                        key={settlement.id}
                                        className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors gap-4"
                                    >
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-orange-500/10 flex-shrink-0">
                                                <DollarSign className="h-6 w-6 text-orange-500" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <p className="font-semibold">{settlement.kitchen}</p>
                                                    {getStatusBadge(settlement.status)}
                                                    <Badge variant="outline" className="text-xs">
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
                                                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                                    <span>Bank: {settlement.bankAccount}</span>
                                                    <span>{settlement.documents} documents</span>
                                                    <span>{settlement.previousPayouts} previous payouts</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                            <div className="text-left md:text-right">
                                                <p className="font-bold text-2xl">
                                                    ₹{settlement.amount.toLocaleString()}
                                                </p>
                                                <p className="text-xs text-gray-500">Settlement amount</p>
                                            </div>
                                            <div className="flex gap-2 w-full md:w-auto">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="text-red-600 flex-1 md:flex-initial"
                                                >
                                                    <XCircle className="h-4 w-4 mr-1" />
                                                    Reject
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    className="bg-green-600 hover:bg-green-700 flex-1 md:flex-initial"
                                                >
                                                    <CheckCircle2 className="h-4 w-4 mr-1" />
                                                    Approve
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Payouts */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Payouts</CardTitle>
                            <CardDescription>Successfully processed settlements</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentPayouts.map((payout) => (
                                    <div
                                        key={payout.id}
                                        className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border gap-4"
                                    >
                                        <div className="flex items-center gap-4 flex-1">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/10">
                                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <p className="font-semibold">{payout.kitchen}</p>
                                                    {getStatusBadge(payout.status)}
                                                </div>
                                                <p className="text-sm text-gray-500">
                                                    {payout.mall} • {payout.requestId}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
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
                </div>
            </main>
        </div>
    )
}
