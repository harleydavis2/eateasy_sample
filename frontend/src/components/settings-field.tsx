import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from './ui/item'

interface SettingsFieldProps extends React.ComponentProps<typeof Item> {
  name: string
  description: string
  icon: LucideIcon
  iconClass?: string
  action: () => void
}

export function SettingsField({
  name,
  description,
  icon: Icon,
  iconClass,
  action,
  ...props
}: SettingsFieldProps) {
  return (
    <Item
      size="sm"
      variant="muted"
      className="cursor-pointer"
      onClick={action}
      {...props}
    >
      <ItemMedia
        variant="icon"
        className="rounded size-10 bg-accent text-accent-foreground"
      >
        <Icon className={cn('size-6', iconClass)} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{description}</ItemDescription>
      </ItemContent>
    </Item>
  )
}
