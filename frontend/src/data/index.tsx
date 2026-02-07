import { Building2Icon, ChefHatIcon } from 'lucide-react'

export const roleInfo = {
  superAdmin: {
    roleName: 'Platform Admin',
    roleIcon: Building2Icon,
  },
  admin: {
    roleName: 'Branch Admin',
    roleIcon: Building2Icon,
  },
  kitchen: {
    roleName: 'Kitchen',
    roleIcon: ChefHatIcon,
  },
} as const
