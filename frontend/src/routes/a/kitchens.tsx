import { createFileRoute } from '@tanstack/react-router'
import {
  DollarSign,
  Edit,
  MoreVertical,
  Plus,
  Power,
  Search,
  ShoppingBag,
  Star,
  TrendingUp,
  UtensilsCrossed,
} from 'lucide-react'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Input } from '../../components/ui/input'

export const Route = createFileRoute('/a/kitchens')({
  component: KitchensPage,
})

function KitchensPage() {
  const stats = {
    totalKitchens: 6,
    active: 4,
    closed: 1,
    totalRevenue: 54590,
    totalOrders: 168,
    avgRevenue: 13648,
  }

  const kitchens = [
    {
      id: 1,
      name: 'Burger House',
      foodCourt: 'Food Court A',
      manager: 'John Doe',
      orders: 45,
      revenue: 12450,
      growth: 15,
      rating: 4.5,
      status: 'active',
    },
    {
      id: 2,
      name: 'Pizza Palace',
      foodCourt: 'Food Court A',
      manager: 'Jane Smith',
      orders: 38,
      revenue: 10890,
      growth: 8,
      rating: 4.7,
      status: 'active',
    },
    {
      id: 3,
      name: 'Sushi Bar',
      foodCourt: 'Food Court B',
      manager: 'Mike Johnson',
      orders: 32,
      revenue: 15200,
      growth: 22,
      rating: 4.8,
      status: 'active',
    },
    {
      id: 4,
      name: 'Taco Fiesta',
      foodCourt: 'Food Court B',
      manager: 'Sarah Williams',
      orders: 28,
      revenue: 8950,
      growth: -5,
      rating: 4.2,
      status: 'active',
    },
  ]

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Mall Administration</p>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Kitchen Management</h2>
              <p className="text-gray-600 mt-1">
                Manage all kitchens across your food courts
              </p>
            </div>
            <AddKitchenDialog />
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card className="border-border border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-600">
                  Total Kitchens
                </p>
                <UtensilsCrossed className="h-5 w-5 text-purple-500" />
              </div>
              <p className="text-4xl font-bold">{stats.totalKitchens}</p>
              <p className="text-xs text-gray-500 mt-2">
                {stats.active} active, {stats.closed} closed
              </p>
            </CardContent>
          </Card>

          <Card className="border-border border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-600">
                  Total Revenue
                </p>
                <DollarSign className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-4xl font-bold">
                ₹{stats.totalRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-2">Today's earnings</p>
            </CardContent>
          </Card>

          <Card className="border-border border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-600">
                  Total Orders
                </p>
                <ShoppingBag className="h-5 w-5 text-orange-500" />
              </div>
              <p className="text-4xl font-bold">{stats.totalOrders}</p>
              <p className="text-xs text-gray-500 mt-2">Across all kitchens</p>
            </CardContent>
          </Card>

          <Card className="border-border border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-600">Avg Revenue</p>
                <TrendingUp className="h-5 w-5 text-blue-500" />
              </div>
              <p className="text-4xl font-bold">
                ₹{stats.avgRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-2">Per active kitchen</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search kitchens by name, manager, or food court..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Kitchens List */}
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="mb-4">
              <h3 className="text-lg font-bold">All Kitchens</h3>
              <p className="text-sm text-gray-600">
                View and manage all registered kitchens
              </p>
            </div>

            <div className="space-y-4">
              {kitchens.map((kitchen) => (
                <div
                  key={kitchen.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <UtensilsCrossed className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold">{kitchen.name}</h4>
                        <Badge className="bg-green-600">Active</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {kitchen.foodCourt} • Manager: {kitchen.manager}
                      </p>
                      <div className="flex items-center gap-4 mt-1 text-sm">
                        <span className="flex items-center gap-1">
                          <ShoppingBag className="h-3 w-3" />
                          {kitchen.orders} orders
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />₹
                          {kitchen.revenue.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1 text-yellow-600">
                          <Star className="h-3 w-3 fill-current" />
                          {kitchen.rating}
                        </span>
                        <span
                          className={cn(
                            'flex items-center gap-1',
                            kitchen.growth >= 0
                              ? 'text-green-600'
                              : 'text-red-600',
                          )}
                        >
                          <TrendingUp className="h-3 w-3" />
                          {kitchen.growth >= 0 ? '+' : ''}
                          {kitchen.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <KitchenActionsMenu kitchen={kitchen} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

function AddKitchenDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="size-4" />
          Add New Kitchen
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Kitchen</DialogTitle>
          <DialogDescription>
            Register a new kitchen to your food court system
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Kitchen Name</Label>
            <Input id="name" placeholder="e.g. Burger House" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="foodcourt">Food Court</Label>
            <Select>
              <SelectTrigger id="foodcourt">
                <SelectValue placeholder="Select food court" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fc-a">Food Court A</SelectItem>
                <SelectItem value="fc-b">Food Court B</SelectItem>
                <SelectItem value="fc-c">Food Court C</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="manager">Manager Name</Label>
            <Input id="manager" placeholder="e.g. John Doe" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Contact Number</Label>
            <Input id="phone" type="tel" placeholder="+91 98765 43210" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button variant="default">Add Kitchen</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function KitchenActionsMenu({ kitchen }: { kitchen: any }) {
  const [editOpen, setEditOpen] = useState(false)
  const [deactivateOpen, setDeactivateOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Edit className="size-4 mr-2" />
            Edit Kitchen
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setDeactivateOpen(true)}
            className="text-destructive focus:text-destructive"
          >
            <Power className="size-4 mr-2" />
            Deactivate
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Kitchen</DialogTitle>
            <DialogDescription>
              Update kitchen information for {kitchen.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Kitchen Name</Label>
              <Input id="edit-name" defaultValue={kitchen.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-foodcourt">Food Court</Label>
              <Select
                defaultValue={kitchen.foodCourt.toLowerCase().replace(' ', '-')}
              >
                <SelectTrigger id="edit-foodcourt">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="food-court-a">Food Court A</SelectItem>
                  <SelectItem value="food-court-b">Food Court B</SelectItem>
                  <SelectItem value="food-court-c">Food Court C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-manager">Manager Name</Label>
              <Input id="edit-manager" defaultValue={kitchen.manager} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setEditOpen(false)}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Deactivate Confirmation Dialog */}
      <Dialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deactivate Kitchen</DialogTitle>
            <DialogDescription>
              Are you sure you want to deactivate {kitchen.name}? This will
              prevent new orders from being placed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeactivateOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => setDeactivateOpen(false)}
            >
              Deactivate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
