import { createFileRoute, Outlet } from '@tanstack/react-router'
import {
  LayoutDashboardIcon,
  SettingsIcon,
  StoreIcon,
  UtensilsCrossedIcon,
} from 'lucide-react'
import { HeaderAndSidebar, type NavItem } from '@/components/header-and-sidebar'
import { roleInfo } from '@/data'

export const Route = createFileRoute('/a')({
  component: RouteComponent,
})

const navItems: NavItem[] = [
  { href: '/a', icon: LayoutDashboardIcon, label: 'Dashboard' },
  { href: '/a/foodcourts', icon: StoreIcon, label: 'Food Courts' },
  { href: '/a/kitchens', icon: UtensilsCrossedIcon, label: 'Kitchens' },
  { href: '/a/settings', icon: SettingsIcon, label: 'Settings' },
]

function RouteComponent() {
  return (
    <HeaderAndSidebar navItems={navItems} roleInfo={roleInfo.admin}>
      <Outlet />
    </HeaderAndSidebar>
  )
}
