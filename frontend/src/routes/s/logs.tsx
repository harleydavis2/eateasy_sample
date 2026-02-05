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
    User,
    Building,
    Settings,
    Eye,
} from 'lucide-react'

export const Route = createFileRoute('/s/logs')({
    component: AuditLogsPage,
})

function AuditLogsPage() {
    const logs = [
        {
            id: 'log1',
            timestamp: '2026-02-04 22:45:30',
            user: 'admin@eateasy.com',
            action: 'Approved Settlement',
            entity: 'Settlement #S-1234',
            details: 'Approved ₹45,230 payout to Burger House',
            status: 'success',
            ip: '192.168.1.100',
        },
        {
            id: 'log2',
            timestamp: '2026-02-04 22:30:15',
            user: 'admin@eateasy.com',
            action: 'Created Mall',
            entity: 'Phoenix Mall',
            details: 'Added new mall in Mumbai with 4 food courts',
            status: 'success',
            ip: '192.168.1.100',
        },
        {
            id: 'log3',
            timestamp: '2026-02-04 22:15:45',
            user: 'system',
            action: 'Auto Settlement',
            entity: 'Settlement #S-1233',
            details: 'Automatically processed ₹12,500 payout',
            status: 'success',
            ip: 'system',
        },
        {
            id: 'log4',
            timestamp: '2026-02-04 22:00:20',
            user: 'admin@eateasy.com',
            action: 'Rejected Settlement',
            entity: 'Settlement #S-1232',
            details: 'Rejected ₹8,900 payout - Insufficient documentation',
            status: 'warning',
            ip: '192.168.1.100',
        },
        {
            id: 'log5',
            timestamp: '2026-02-04 21:45:10',
            user: 'admin@eateasy.com',
            action: 'Updated Mall',
            entity: 'Select City Walk',
            details: 'Modified operating hours and contact information',
            status: 'success',
            ip: '192.168.1.100',
        },
        {
            id: 'log6',
            timestamp: '2026-02-04 21:30:55',
            user: 'admin@eateasy.com',
            action: 'Deactivated Kitchen',
            entity: 'Taco Fiesta',
            details: 'Temporarily deactivated due to health inspection',
            status: 'warning',
            ip: '192.168.1.100',
        },
        {
            id: 'log7',
            timestamp: '2026-02-04 21:15:30',
            user: 'system',
            action: 'Failed Login Attempt',
            entity: 'User: unknown@test.com',
            details: 'Multiple failed login attempts detected',
            status: 'error',
            ip: '203.45.67.89',
        },
        {
            id: 'log8',
            timestamp: '2026-02-04 21:00:00',
            user: 'admin@eateasy.com',
            action: 'Updated Settings',
            entity: 'Platform Configuration',
            details: 'Changed commission rate from 4% to 5%',
            status: 'success',
            ip: '192.168.1.100',
        },
    ]

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'success':
                return <Badge className="bg-green-600">Success</Badge>
            case 'warning':
                return <Badge className="bg-orange-600">Warning</Badge>
            case 'error':
                return <Badge className="bg-red-600">Error</Badge>
            default:
                return <Badge>Unknown</Badge>
        }
    }

    const getActionIcon = (action: string) => {
        if (action.includes('Settlement')) return <DollarSign className="h-5 w-5 text-green-500" />
        if (action.includes('Mall') || action.includes('Kitchen'))
            return <Building className="h-5 w-5 text-blue-500" />
        if (action.includes('Settings')) return <Settings className="h-5 w-5 text-purple-500" />
        if (action.includes('Login')) return <User className="h-5 w-5 text-red-500" />
        return <FileText className="h-5 w-5 text-gray-500" />
    }

    const stats = {
        totalLogs: 1247,
        todayLogs: 156,
        successRate: 94,
        errorCount: 8,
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
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <DollarSign className="h-5 w-5" />
                        <span>Payments</span>
                    </a>
                    <a
                        href="/s/logs"
                        className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium"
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
                            <h2 className="text-3xl font-bold tracking-tight">Audit Logs</h2>
                            <p className="text-gray-500 mt-1">Track all platform activities and changes</p>
                        </div>
                        <Button className="w-full md:w-auto">
                            <Download className="mr-2 h-4 w-4" />
                            Export Logs
                        </Button>
                    </div>

                    {/* Stats Overview */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                        <Card className="border-l-4 border-l-blue-500">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Logs</CardTitle>
                                <FileText className="h-4 w-4 text-blue-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-blue-600">
                                    {stats.totalLogs.toLocaleString()}
                                </div>
                                <p className="text-xs text-gray-500 mt-1">All time</p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-purple-500">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Today's Activity</CardTitle>
                                <Clock className="h-4 w-4 text-purple-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-purple-600">{stats.todayLogs}</div>
                                <p className="text-xs text-gray-500 mt-1">Actions logged</p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-green-500">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-green-600">{stats.successRate}%</div>
                                <p className="text-xs text-gray-500 mt-1">Operations successful</p>
                            </CardContent>
                        </Card>

                        <Card className="border-l-4 border-l-red-500">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Errors Today</CardTitle>
                                <AlertCircle className="h-4 w-4 text-red-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-red-600">{stats.errorCount}</div>
                                <p className="text-xs text-gray-500 mt-1">Requires attention</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input placeholder="Search logs by action, user, or entity..." className="pl-10" />
                        </div>
                        <Button variant="outline" className="w-full md:w-auto">
                            <Filter className="mr-2 h-4 w-4" />
                            Filters
                        </Button>
                    </div>

                    {/* Logs List */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>Chronological log of all platform actions</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {logs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="flex flex-col md:flex-row md:items-start justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors gap-4"
                                    >
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 flex-shrink-0">
                                                {getActionIcon(log.action)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <p className="font-semibold">{log.action}</p>
                                                    {getStatusBadge(log.status)}
                                                </div>
                                                <p className="text-sm text-gray-500 mb-2">{log.entity}</p>
                                                <p className="text-sm mb-2">{log.details}</p>
                                                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <User className="h-3 w-3" />
                                                        {log.user}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {log.timestamp}
                                                    </span>
                                                    <span>IP: {log.ip}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="flex-shrink-0">
                                            <Eye className="h-4 w-4 mr-1" />
                                            Details
                                        </Button>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="mt-6 flex justify-center gap-2">
                                <Button variant="outline" size="sm">
                                    Previous
                                </Button>
                                <Button variant="outline" size="sm">
                                    1
                                </Button>
                                <Button variant="default" size="sm">
                                    2
                                </Button>
                                <Button variant="outline" size="sm">
                                    3
                                </Button>
                                <Button variant="outline" size="sm">
                                    Next
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
