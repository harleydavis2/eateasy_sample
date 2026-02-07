import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeftIcon,
  CreditCardIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  Trash2Icon,
  UtensilsIcon,
} from 'lucide-react'
import { FoodTypeLogo } from '@/components/food-type-logo'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/format'
import { useStore } from '@tanstack/react-store'
import { cartStore, cartActions } from '@/store/cartStore'

export const Route = createFileRoute('/ordering/cart')({
  component: CartPage,
})

function CartPage() {
  const cartItems = useStore(cartStore, (state) => state.items) ?? []

  const updateQuantity = (id: string, delta: number) => {
    const item = cartItems.find((item) => item.id === id)
    if (item) {
      const newQuantity = Math.max(0, item.quantity + delta)
      cartActions.updateQuantity(id, newQuantity)
    }
  }

  const removeItem = (id: string) => {
    cartActions.removeItem(id)
  }

  const subtotal = cartActions.getTotal()
  const tax = subtotal * 0.05
  const platformFee = subtotal ? 40 : 0
  const total = subtotal + tax + platformFee
  const itemCount = cartItems?.reduce((acc, i) => acc + i.quantity, 0) ?? 0

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/ordering">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeftIcon className="size-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-black">Your Bag</h1>
          </div>
          <Badge className="font-semibold gap-2 py-1 px-2.5">
            <ShoppingCartIcon className="size-4" />
            {itemCount} Items
          </Badge>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 pb-32">
        {!cartItems || cartItems.length === 0 ? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ShoppingCartIcon className="size-12 text-muted-foreground" />
              </EmptyMedia>
              <EmptyTitle>Bag is empty</EmptyTitle>
              <EmptyDescription>
                Time to add some delicious items to your cart!
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link to="/ordering" preload="intent">
                <Button size="lg" className="font-bold uppercase">
                  Browse Kitchens
                </Button>
              </Link>
            </EmptyContent>
          </Empty>
        ) : (
          <div className="space-y-8">
            {/* Cart Items */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="flex gap-4">
                    <div className="size-24 bg-muted rounded-2xl flex items-center justify-center border">
                      <UtensilsIcon className="size-10 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p className="font-black text-lg">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                      <FoodTypeLogo type={item.type} />

                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                          {formatCurrency(item.price)} each
                        </p>
                        <ButtonGroup>
                          {item.quantity === 1 ? (
                            <Button
                              variant="destructive"
                              size="icon-sm"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2Icon />
                            </Button>
                          ) : (
                            <Button
                              variant="destructive"
                              size="icon-sm"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <MinusIcon />
                            </Button>
                          )}
                          <span
                            className={buttonVariants({
                              variant: 'outline',
                              size: 'icon-sm',
                            })}
                          >
                            {item.quantity}
                          </span>
                          <Button
                            variant="default"
                            size="icon-sm"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <PlusIcon />
                          </Button>
                        </ButtonGroup>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Bill Details */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg uppercase tracking-widest">
                  Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm font-bold text-card-foreground/80">
                  <span>Base Amount</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-card-foreground/80">
                  <span>GST (5%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-card-foreground/80">
                  <span>Platform Fee</span>
                  <span>{formatCurrency(platformFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-black">
                  <span>Total Pay</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer Checkout Bar */}
      {cartItems && cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-6 shadow-2xl z-20">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-8">
            <div className="hidden sm:block">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mb-1">
                Total (including GST & Fees)
              </p>
              <p className="text-2xl font-black">{formatCurrency(total)}</p>
            </div>
            <Button
              size="lg"
              className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl"
            >
              <span className="mr-3">Proceed to Checkout</span>
              <CreditCardIcon className="size-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
