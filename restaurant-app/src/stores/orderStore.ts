import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { z } from 'zod'
import type { Order, CartItem, OrderStatus } from '../types/domain'
import { ordersService } from '../services/orders'

// Schema más flexible para evitar filtrado agresivo
const orderSchema = z.object({
  id: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      dishId: z.string(),
      name: z.string(),
      unitPrice: z.number().catch(0),
      quantity: z.number().int().catch(1),
      extrasSelected: z.array(
        z.object({ 
          id: z.string(), 
          name: z.string(), 
          priceDelta: z.number().catch(0) 
        })
      ).catch([]),
      customization: z.string().optional().catch(''),
    })
  ).catch([]),
  totalAmount: z.number().catch(0),
  tableNumber: z.number().nullable().optional().transform(v => v ?? 0),
  status: z.string().transform(v => v as OrderStatus),
  createdAt: z.string().catch(() => new Date().toISOString()),
})

type OrderState = {
  orders: Order[]
  submitOrder: (items: CartItem[], tableNumber?: number) => Promise<Order | null>
  advanceStatus: (id: string) => void
  loadToday: () => Promise<void>
  subscribeRealtime: () => Promise<() => void>
  setStatus: (id: string, status: OrderStatus) => void
  newBadgeCount: number
  clearNewBadge: () => void
}

const nextStatus: Record<OrderStatus, OrderStatus> = {
  pending: 'preparing',
  preparing: 'ready',
  ready: 'delivered',
  delivered: 'delivered',
  cancelled: 'cancelled',
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      newBadgeCount: 0,
      submitOrder: async (items, tableNumber = 0) => {
        if (!items || items.length === 0) return null
        
        // Crear el objeto de la orden localmente primero para asegurar consistencia
        const tempOrder: Order = {
          id: `o-${Date.now()}`,
          items,
          totalAmount: Number(items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0).toFixed(2)),
          status: 'pending',
          tableNumber,
          createdAt: new Date().toISOString(),
        }

        const result = await ordersService.createOrder(items, tableNumber)
        if (!result) return null

        // Usar la orden retornada por el servicio (que tiene el ID real de DB si aplica)
        const finalOrder = result.order || tempOrder
        
        set((state) => ({ 
          orders: [finalOrder, ...state.orders.filter(o => o.id !== finalOrder.id)] 
        }))
        return finalOrder
      },
      advanceStatus: async (id) => {
        const state = get()
        const order = state.orders.find((o) => o.id === id)
        if (!order) return
        const next = nextStatus[order.status]
        const ok = await ordersService.updateStatus(id, next)
        if (ok) {
          set((state) => ({
            orders: state.orders.map((o) =>
              o.id === id ? { ...o, status: next } : o
            ),
          }))
        }
      },
      loadToday: async () => {
        try {
          const list = await ordersService.getOrdersToday()
          if (!list) return

          const valid = list.map((o) => {
            const parsed = orderSchema.safeParse(o)
            if (!parsed.success) {
              console.warn('Validación parcial de pedido:', parsed.error, o)
              return o as Order // Fallback al objeto original si falla safeParse pero queremos mantenerlo
            }
            return parsed.data as Order
          })
          
          set({ orders: valid })
        } catch (err) {
          console.error('Error cargando pedidos:', err)
        }
      },
      subscribeRealtime: async () => {
        const { supabase, isSupabaseConfigured } = await import('../lib/supabase')
        if (!isSupabaseConfigured) return () => {}
        
        const channel = supabase
          .channel('orders_changes')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'orders' }, async (payload: any) => {
            const one = await ordersService.getOrderById(payload.new.id)
            if (one) {
              set((state) => {
                if (state.orders.some(o => o.id === one.id)) return state
                return { 
                  orders: [one, ...state.orders], 
                  newBadgeCount: state.newBadgeCount + 1 
                }
              })
            }
          })
          .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders' }, async (payload: any) => {
            const id = payload.new.id
            const status = payload.new.status as OrderStatus
            set((state) => ({
              orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
            }))
          })
          .subscribe()
          
        return () => {
          supabase.removeChannel(channel)
        }
      },
      setStatus: async (id, status) => {
        const ok = await ordersService.updateStatus(id, status)
        if (ok) {
          set((state) => ({
            orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
          }))
        }
      },
      clearNewBadge: () => set({ newBadgeCount: 0 }),
    }),
    {
      name: 'vinapp-orders-storage',
      // Solo persistimos el array de órdenes para evitar pérdida entre navegaciones
      partialize: (state) => ({ orders: state.orders }),
    }
  )
)

