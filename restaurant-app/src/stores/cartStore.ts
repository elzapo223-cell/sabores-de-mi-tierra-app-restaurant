import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { z } from 'zod'
import type { CartItem, Dish, ExtraOption } from '../types/domain'

const extraOptionSchema = z.object({
  id: z.string(),
  name: z.string(),
  priceDelta: z.number().min(0),
})

const cartItemSchema = z.object({
  id: z.string(),
  dishId: z.string(),
  name: z.string(),
  unitPrice: z.number().min(0),
  quantity: z.number().int().min(1),
  extrasSelected: z.array(extraOptionSchema),
  customization: z.string().optional(),
})

type CartState = {
  items: CartItem[]
  addDish: (dish: Dish, extrasSelected?: ExtraOption[]) => void
  removeItem: (id: string) => void
  decrementDish: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  updateCustomization: (id: string, customization: string) => void
  splitItem: (id: string) => void
  clear: () => void
  total: () => number
}

const calcUnitPrice = (dish: Dish, extrasSelected: ExtraOption[] = []) => {
  const extrasTotal = extrasSelected.reduce((sum, e) => sum + (e.priceDelta || 0), 0)
  return Number((dish.price + extrasTotal).toFixed(2))
}

const generateItemId = (dishId: string, extras: ExtraOption[], customization?: string) => {
  const extrasPart = extras.map((e) => e.id).sort().join('+') || 'base'
  const customPart = customization ? `-${customization.trim().toLowerCase()}` : ''
  return `${dishId}-${extrasPart}${customPart}`
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addDish: (dish, extrasSelected = []) => {
        const quantity = 1
        const unitPrice = calcUnitPrice(dish, extrasSelected)
        // Generar un ID único para cada entrada de plato, permitiendo personalización independiente desde el inicio
        const itemId = `${dish.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
        
        const newItem: CartItem = {
          id: itemId,
          dishId: dish.id,
          name: dish.name,
          unitPrice,
          quantity,
          extrasSelected,
          customization: '',
        }
        
        const parsed = cartItemSchema.safeParse(newItem)
        if (!parsed.success) return
        
        set((state) => ({ items: [...state.items, newItem] }))
      },
      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      decrementDish: (id) => {
        set((state) => {
          const item = state.items.find((i) => i.id === id)
          if (!item) return state
          if (item.quantity > 1) {
            return {
              items: state.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity - 1 } : i
              ),
            }
          }
          return { items: state.items.filter((i) => i.id !== id) }
        })
      },
      updateQuantity: (id, qty) => {
        if (qty < 1 || !Number.isInteger(qty)) return
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
        }))
      },
      updateCustomization: (id, customization) => {
        set((state) => ({
          items: state.items.map((i) => 
            i.id === id ? { ...i, customization } : i
          )
        }))
      },
      splitItem: (id) => {
        set((state) => {
          const item = state.items.find((i) => i.id === id)
          if (!item || item.quantity <= 1) return state
          
          const updatedItems = state.items.map((i) => 
            i.id === id ? { ...i, quantity: i.quantity - 1 } : i
          )
          
          const newItem = { 
            ...item, 
            quantity: 1, 
            id: `${item.dishId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            customization: '' 
          }
          
          return { items: [...updatedItems, newItem] }
        })
      },
       clear: () => set({ items: [] }),
      total: () => {
        return Number(
          get()
            .items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
            .toFixed(2)
        )
      },
    }),
    { name: 'restaurant-cart' }
  )
)
