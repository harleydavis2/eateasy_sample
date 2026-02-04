import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Store, UtensilsCrossed, Users, Settings, LogOut } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-muted/40">
            {/* Sidebar */}
            <aside className="hidden w-64 border-r bg-background md:block fixed inset-y-0 left-0 z-10">
                <div className="flex h-14 items-center border-b px-6 md:h-[60px]">
                    <Link href="/admin" className="flex items-center gap-2 font-semibold">
                        <LayoutDashboard className="h-6 w-6" />
                        <span className="">Mall Admin</span>
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2">
                    <nav className="grid items-start px-2 text-sm font-medium md:px-4">
                        <Link href="/admin" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <LayoutDashboard className="h-4 w-4" />
                            Dashboard
                        </Link>
                        <Link href="/admin/foodcourts" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <Store className="h-4 w-4" />
                            Food Courts
                        </Link>
                        <Link href="/admin/kitchens" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <UtensilsCrossed className="h-4 w-4" />
                            Kitchens
                        </Link>
                        <Link href="/admin/users" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <Users className="h-4 w-4" />
                            Users
                        </Link>
                        <Link href="/admin/settings" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <Settings className="h-4 w-4" />
                            Settings
                        </Link>
                    </nav>
                </div>
                <div className="border-t p-4">
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col md:pl-64 w-full">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 md:h-[60px]">
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-semibold md:text-xl">Mall Administration</h1>
                    </div>
                </header>
                <main className="flex-1 p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
