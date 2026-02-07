import { createFileRoute, Outlet } from '@tanstack/react-router'
import { DollarSignIcon, FileTextIcon, LayoutDashboardIcon } from 'lucide-react'
import { HeaderAndSidebar, type NavItem } from '@/components/header-and-sidebar'
import { roleInfo } from '@/data'

export const Route = createFileRoute('/s')({
  component: RouteComponent,
})

const navItems: NavItem[] = [
  { href: '/s', icon: LayoutDashboardIcon, label: 'Dashboard' },
  { href: '/s/payments', icon: DollarSignIcon, label: 'Payments' },
  { href: '/s/logs', icon: FileTextIcon, label: 'Activity Logs' },
]

function RouteComponent() {
  return (
    <HeaderAndSidebar navItems={navItems} roleInfo={roleInfo.superAdmin}>
      <Outlet />
    </HeaderAndSidebar>
  )
}
