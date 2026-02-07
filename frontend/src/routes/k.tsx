import { createFileRoute, Outlet } from '@tanstack/react-router'
import { LayoutDashboardIcon, ListOrderedIcon, MenuIcon } from 'lucide-react'
import { HeaderAndSidebar, type NavItem } from '@/components/header-and-sidebar'
import { roleInfo } from '@/data'

export const Route = createFileRoute('/k')({
  component: RouteComponent,
})

const navItems: NavItem[] = [
  { href: '/k', icon: LayoutDashboardIcon, label: 'Dashboard' },
  { href: '/k/orders', icon: ListOrderedIcon, label: 'Orders' },
  { href: '/k/menu', icon: MenuIcon, label: 'Menu' },
]

function RouteComponent() {
  return (
    <HeaderAndSidebar navItems={navItems} roleInfo={roleInfo.kitchen}>
      <Outlet />
    </HeaderAndSidebar>
  )
}
