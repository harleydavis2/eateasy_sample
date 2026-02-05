import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, Kitchen } from '../lib/types';

interface CartState {
    items: CartItem[];
    addItem: (item: MenuItem, kitchen: Kitchen) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    total: number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            total: 0,
            addItem: (item, kitchen) => {
                const currentItems = get().items;
                const existingItem = currentItems.find((i) => i.id === item.id);

                if (existingItem) {
                    set({
                        items: currentItems.map((i) =>
                            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                        ),
                    });
                } else {
                    set({
                        items: [
                            ...currentItems,
                            { ...item, quantity: 1, kitchenName: kitchen.name },
                        ],
                    });
                }
                // Recalculate total
                set((state) => ({
                    total: state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
                }));
            },
            removeItem: (itemId) => {
                set((state) => ({
                    items: state.items.filter((i) => i.id !== itemId),
                }));
                set((state) => ({
                    total: state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
                }));
            },
            updateQuantity: (itemId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(itemId);
                    return;
                }
                set((state) => ({
                    items: state.items.map((i) =>
                        i.id === itemId ? { ...i, quantity } : i
                    ),
                }));
                set((state) => ({
                    total: state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
                }));
            },
            clearCart: () => set({ items: [], total: 0 }),
        }),
        {
            name: 'cart-storage',
        }
    )
);
