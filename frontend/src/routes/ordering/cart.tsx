import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Separator } from '../../components/ui/separator'
import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  Coffee,
  Utensils,
} from 'lucide-react'

export const Route = createFileRoute('/ordering/cart')({
  component: CartPage,
})

function CartPage() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Spicy Chicken Burger',
      price: 249,
      quantity: 2,
      image: '🍔',
      extras: 'Extra Cheese, No Onion',
    },
    {
      id: 2,
      name: 'Peri Peri Fries',
      price: 129,
      quantity: 1,
      image: '🍟',
      extras: 'Medium',
    },
    {
      id: 3,
      name: 'Coke Zero',
      price: 60,
      quantity: 2,
      image: '🥤',
      extras: 'Chilled',
    },
  ])

  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(0, item.quantity + delta)
            return { ...item, quantity: newQty }
          }
          return item
        })
        .filter((item) => item.quantity > 0),
    )
  }

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  )
  const tax = Math.round(subtotal * 0.05) // 5% Tax
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 md:pb-8">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/ordering">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-slate-100"
              >
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </Button>
            </Link>
            <h1 className="text-xl font-black text-slate-900">Your Bag</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full">
            <ShoppingBag className="h-3.5 w-3.5" />
            {items.reduce((acc, i) => acc + i.quantity, 0)} Items
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mb-8 border border-slate-200">
              <ShoppingBag className="h-12 w-12 text-slate-300" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-3">
              Bag is empty
            </h2>
            <p className="text-slate-500 mb-10 max-w-xs mx-auto font-medium">
              Time to add some delicious items results to your cart!
            </p>
            <Link to="/ordering">
              <Button
                size="lg"
                className="rounded-2xl px-12 bg-slate-900 text-white font-bold h-14 uppercase tracking-widest text-xs"
              >
                Browse Kitchens
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Cart Items */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex gap-6"
                >
                  <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 text-slate-200">
                    {item.name.toLowerCase().includes('drink') ||
                    item.name.toLowerCase().includes('coke') ? (
                      <Coffee className="h-10 w-10" />
                    ) : (
                      <Utensils className="h-10 w-10" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">
                          {item.name}
                        </h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                          {item.extras}
                        </p>
                      </div>
                      <p className="font-black text-slate-900 text-lg">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        ₹{item.price} each
                      </p>
                      <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-1.5 border border-slate-200">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 border border-slate-200"
                        >
                          {item.quantity === 1 ? (
                            <Trash2 className="h-4 w-4" />
                          ) : (
                            <Minus className="h-4 w-4" />
                          )}
                        </button>
                        <span className="text-sm font-black w-6 text-center text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 border border-slate-200"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bill Details */}
            <Card className="rounded-3xl border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="p-8 space-y-4 bg-white">
                  <h3 className="font-black text-slate-900 text-lg mb-4 uppercase tracking-widest text-xs opacity-50">
                    Summary
                  </h3>
                  <div className="flex justify-between text-sm font-bold text-slate-600">
                    <span>Base Amount</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-600">
                    <span>GST & Fees (5%)</span>
                    <span>₹{tax}</span>
                  </div>
                  <Separator className="my-4 bg-slate-100" />
                  <div className="flex justify-between text-xl font-black text-slate-900">
                    <span>Total Pay</span>
                    <span>₹{total}</span>
                  </div>
                </div>
                <div className="bg-green-50 p-4 text-center text-xs text-green-700 font-black uppercase tracking-[0.2em] border-t border-green-100">
                  Savings Check: ₹45 applied!
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer Checkout Bar */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-6 shadow-2xl z-20">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-8">
            <div className="hidden sm:block">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1">
                Total
              </p>
              <p className="text-2xl font-black text-slate-900">₹{total}</p>
            </div>
            <Button
              size="lg"
              className="flex-1 h-14 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-slate-900/20"
            >
              <span className="mr-3">Proceed to Checkout</span>
              <CreditCard className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
