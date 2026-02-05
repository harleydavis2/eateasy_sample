import { createFileRoute, Link } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Separator } from '../../components/ui/separator'
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, CreditCard, Coffee, Utensils } from 'lucide-react'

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
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta)
          return { ...item, quantity: newQty }
        }
        return item
      }).filter((item) => item.quantity > 0)
    )
  }

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.05) // 5% Tax
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24 md:pb-8">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/ordering">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-lg font-bold">Your Cart</h1>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium bg-orange-50 text-orange-700 px-3 py-1 rounded-full border border-orange-100">
            <ShoppingBag className="h-4 w-4" />
            {items.reduce((acc, i) => acc + i.quantity, 0)} Items
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-10 w-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link to="/ordering">
              <Button size="lg" className="rounded-full px-8 bg-orange-600 hover:bg-orange-700 text-white">
                Start Ordering
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="space-y-4">
              <AnimatePresence mode='popLayout'>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4"
                  >
                    <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center shadow-inner text-gray-400">
                      {item.name.toLowerCase().includes('drink') || item.name.toLowerCase().includes('coke') ? (
                        <Coffee className="h-8 w-8" />
                      ) : (
                        <Utensils className="h-8 w-8" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">{item.extras}</p>
                        </div>
                        <p className="font-bold text-gray-900">₹{item.price * item.quantity}</p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <p className="text-xs text-gray-400">₹{item.price} each</p>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-100">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-white shadow-sm text-gray-700 hover:text-red-500 disabled:opacity-50 transition-colors"
                          >
                            {item.quantity === 1 ? <Trash2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
                          </button>
                          <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-white shadow-sm text-gray-700 hover:text-green-600 transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Bill Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="rounded-2xl border-gray-200 shadow-sm overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-5 space-y-3 bg-white">
                    <h3 className="font-semibold text-gray-900 text-sm mb-2">Bill Details</h3>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Item Total</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Taxes & Charges (5%)</span>
                      <span>₹{tax}</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between text-base font-bold text-gray-900">
                      <span>To Pay</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 text-center text-xs text-green-700 font-medium border-t border-green-100">
                    🎉 You saved ₹45 on this order!
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </main>

      {/* Footer Checkout Bar */}
      {items.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20"
        >
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Total</p>
              <p className="text-xl font-bold text-gray-900">₹{total}</p>
            </div>
            <Button size="lg" className="flex-1 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg shadow-orange-500/30">
              <span className="mr-2">Proceed to Pay</span>
              <CreditCard className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
