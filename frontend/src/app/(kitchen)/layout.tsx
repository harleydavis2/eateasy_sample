import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChefHat, ListTodo, Menu, BarChart3, LogOut } from 'lucide-react';

export default function KitchenLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-muted/40">
            <aside className="hidden w-64 border-r bg-background md:block fixed inset-y-0 left-0 z-10">
                <div className="flex h-14 items-center border-b px-6 md:h-[60px]">
                    <Link href="/kitchen" className="flex items-center gap-2 font-semibold">
                        <ChefHat className="h-6 w-6" />
                        <span className="">Kitchen Panel</span>
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2">
                    <nav className="grid items-start px-2 text-sm font-medium md:px-4">
                        <Link href="/kitchen" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <BarChart3 className="h-4 w-4" />
                            Dashboard
                        </Link>
                        <Link href="/kitchen/orders" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <ListTodo className="h-4 w-4" />
                            Orders Queue
                        </Link>
                        <Link href="/kitchen/menu" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                            <Menu className="h-4 w-4" />
                            Menu Management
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

            <div className="flex flex-col md:pl-64 w-full">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 md:h-[60px]">
                    <h1 className="text-lg font-semibold md:text-xl">Kitchen Dashboard</h1>
                </header>
                <main className="flex-1 p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
