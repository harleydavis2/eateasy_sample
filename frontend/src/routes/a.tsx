import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import {
  Building2Icon,
  LayoutDashboardIcon,
  LogOutIcon,
  MoonIcon,
  SettingsIcon,
  StoreIcon,
  SunIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'
import { useTheme } from '@/components/theme-provider'
import { Button } from '@/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar'

export const Route = createFileRoute('/a')({
  component: RouteComponent,
})

const navItems = [
  { href: '/a', icon: LayoutDashboardIcon, label: 'Dashboard' },
  { href: '/a/foodcourts', icon: StoreIcon, label: 'Food Courts' },
  { href: '/a/kitchens', icon: UtensilsCrossedIcon, label: 'Kitchens' },
  { href: '/a/settings', icon: SettingsIcon, label: 'Settings' },
]

function RouteComponent() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar className="border-slate-200/60">
        <SidebarHeader>
          <div className="flex gap-4">
            <div className="p-3 bg-accent rounded-2xl">
              <Building2Icon className="size-6" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
              <h1 className="text-xl font-bold">EatEasy</h1>
              <p className="text-xs uppercase">Mall Admin</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="mt-4">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-2">
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild>
                      <Link to={item.href} className="flex items-center gap-4">
                        <item.icon className="size-4" />
                        <span className="font-semibold">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="p-6 border-t border-slate-100/80">
          <Button variant="destructive" className="w-full">
            <LogOutIcon className="size-4" />
            <span className="group-data-[collapsible=icon]:hidden">Logout</span>
          </Button>
        </SidebarFooter>
      </Sidebar>

      <div className="flex flex-1 flex-col w-full">
        <header className="sticky top-0 z-10 flex h-12 items-center gap-4 border-b border-border bg-background px-6">
          <SidebarTrigger />

          <div className="ml-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <SunIcon className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <MoonIcon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  )
}
