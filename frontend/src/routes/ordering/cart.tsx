import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Coffee,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
} from 'lucide-react'
import { FoodTypeLogo } from '@/components/food-type-logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/format'
import { useCartStore } from '@/store/cartStore'

export const Route = createFileRoute('/ordering/cart')({
  component: CartPage,
})

function CartPage() {
  const store = useCartStore()

  const updateQuantity = (id: string, delta: number) => {
    const item = store.items.find((item) => item.id === id)
    if (item) {
      const newQuantity = Math.max(0, item.quantity + delta)
      store.updateQuantity(id, newQuantity)
    }
  }

  const removeItem = (id: string) => {
    store.removeItem(id)
  }

  const subtotal = store.getTotal()
  const tax = subtotal * 0.05
  const total = subtotal + tax
  const itemCount = store.items?.reduce((acc, i) => acc + i.quantity, 0) ?? 0

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/ordering">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-black">Your Bag</h1>
          </div>
          <Badge
            variant="secondary"
            className="font-black uppercase tracking-widest"
          >
            <ShoppingBag className="h-3.5 w-3.5 mr-2" />
            {itemCount} Items
          </Badge>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 pb-32">
        {!store.items || store.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center mb-8 border">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-black mb-3">Bag is empty</h2>
            <p className="text-muted-foreground mb-10 max-w-xs mx-auto font-medium">
              Time to add some delicious items to your cart!
            </p>
            <Link to="/ordering">
              <Button
                size="lg"
                className="rounded-2xl px-12 font-bold h-14 uppercase tracking-widest text-xs"
              >
                Browse Kitchens
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Cart Items */}
            <div className="space-y-4">
              {store.items.map((item) => (
                <Card key={item.id} className="rounded-3xl overflow-hidden">
                  <CardContent className="p-6 flex gap-6">
                    <div className="size-24 bg-muted rounded-2xl flex items-center justify-center border">
                      {item.name.toLowerCase().includes('drink') ||
                      item.name.toLowerCase().includes('coke') ? (
                        <Coffee className="size-10 text-muted-foreground" />
                      ) : (
                        <Utensils className="size-10 text-muted-foreground" />
                      )}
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
                        <div className="flex items-center gap-4 bg-muted rounded-xl p-1.5 border">
                          {item.quantity === 1 ? (
                            <Button
                              variant="destructive"
                              size="icon-sm"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 />
                            </Button>
                          ) : (
                            <Button
                              variant="destructive"
                              size="icon-sm"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus />
                            </Button>
                          )}
                          <span className="text-sm font-black w-6 text-center font-mono">
                            {item.quantity}
                          </span>
                          <Button
                            variant="default"
                            size="icon-sm"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Bill Details */}
            <Card className="rounded-3xl overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg uppercase tracking-widest opacity-50">
                  Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm font-bold text-muted-foreground">
                  <span>Base Amount</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-muted-foreground">
                  <span>GST & Fees (5%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between text-xl font-black">
                  <span>Total Pay</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </CardContent>
              <div className="bg-green-500/10 dark:bg-green-500/20 p-4 text-center text-xs text-green-700 dark:text-green-400 font-black uppercase tracking-[0.2em] border-t border-green-500/20">
                Savings Check: ₹45 applied!
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Footer Checkout Bar */}
      {store.items && store.items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-6 shadow-2xl z-20">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-8">
            <div className="hidden sm:block">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mb-1">
                Total
              </p>
              <p className="text-2xl font-black">{formatCurrency(total)}</p>
            </div>
            <Button
              size="lg"
              className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl"
            >
              <span className="mr-3">Proceed to Checkout</span>
              <CreditCard className="size-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
