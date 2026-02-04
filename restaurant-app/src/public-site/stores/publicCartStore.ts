import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Dish, ExtraOption } from '../../types/domain';

interface PublicCartState {
  items: CartItem[];
  addItem: (dish: Dish, extras?: ExtraOption[]) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  updateCustomization: (itemId: string, note: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const usePublicCartStore = create<PublicCartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (dish, extras = []) => {
        const itemId = `${dish.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
        const newItem: CartItem = {
          id: itemId,
          dishId: dish.id,
          name: dish.name,
          unitPrice: dish.price + extras.reduce((sum, e) => sum + e.priceDelta, 0),
          quantity: 1,
          extrasSelected: extras,
          customization: ''
        };
        set((state) => ({ items: [...state.items, newItem] }));
      },

      removeItem: (itemId) => {
        set((state) => ({ items: state.items.filter((i) => i.id !== itemId) }));
      },

      updateQuantity: (itemId, delta) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
          ),
        }));
      },

      updateCustomization: (itemId, note) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === itemId ? { ...i, customization: note } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return Number(get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0).toFixed(2));
      },
    }),
    {
      name: 'vinapp_public_cart',
    }
  )
);
