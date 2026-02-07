import { Link } from '@tanstack/react-router'
import { LogOutIcon, type LucideIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from './theme-provider'
import { Button } from './ui/button'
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
} from './ui/sidebar'

type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

type HeaderRoleInfo = {
  roleName: string
  roleIcon: LucideIcon
}

function HeaderAndSidebar({
  navItems,
  roleInfo,
  children,
}: {
  navItems: NavItem[]
  roleInfo: HeaderRoleInfo
  children: React.ReactNode
}) {
  const { theme, setTheme } = useTheme()

  function logout() {
    // Implement logout logic here
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar className="border-border">
        <SidebarHeader>
          <div className="flex gap-4">
            <div className="p-3 bg-accent rounded-2xl">
              <roleInfo.roleIcon className="size-6" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
              <h1 className="text-xl font-bold">EatEasy</h1>
              <p className="text-xs uppercase">{roleInfo.roleName}</p>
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
                      <Link
                        to={item.href}
                        className="flex items-center gap-4"
                        preload="intent"
                      >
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

        <SidebarFooter className="p-6 border-t border-border">
          <Button
            variant="destructive"
            className="w-full rounded-xl"
            onClick={logout}
          >
            <LogOutIcon className="size-4" />
            <span className="group-data-[collapsible=icon]:hidden">Logout</span>
          </Button>
        </SidebarFooter>
      </Sidebar>

      <div className="flex flex-1 flex-col w-full">
        <header className="sticky top-0 z-10 flex h-12 items-center gap-4 border-b border-border bg-background px-6">
          <SidebarTrigger />

          <div className="ml-auto">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <SunIcon className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <MoonIcon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </header>

        {children}
      </div>
    </div>
  )
}

export { type NavItem, type HeaderRoleInfo, HeaderAndSidebar }
