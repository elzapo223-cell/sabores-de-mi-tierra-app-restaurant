import type { CartItem, Order } from '../types/domain'
import { supabase, isSupabaseConfigured, getCurrentUser } from '../lib/supabase'
import { inventoryService } from './inventory'

const calcTotal = (items: CartItem[]) =>
  Number(items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0).toFixed(2))

const DEMO_ORDERS_KEY = 'vinapp_demo_orders'

const getDemoOrders = (): Order[] => {
  const stored = localStorage.getItem(DEMO_ORDERS_KEY)
  return stored ? JSON.parse(stored) : []
}

const saveDemoOrders = (orders: Order[]) => {
  localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(orders))
}

export const ordersService = {
  async saveOrder(order: Order): Promise<void> {
    const demoOrders = getDemoOrders();
    saveDemoOrders([order, ...demoOrders]);

    if (!isSupabaseConfigured) return;

    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          id: order.id,
          status: order.status,
          total_amount: order.totalAmount,
          table_number: order.tableNumber,
          channel: order.channel,
          type: order.type,
          delivery_details: order.deliveryDetails,
          created_at: order.createdAt
        })
        .select()
        .single();

      if (error) throw error;

      const rows = order.items.map((i) => ({
        order_id: data.id,
        product_id: i.dishId,
        name: i.name,
        unit_price: i.unitPrice,
        quantity: i.quantity,
        extras: {
          selected: i.extrasSelected,
          customization: i.customization
        }
      }));

      await supabase.from('order_items').insert(rows);
      
      // Descontar inventario
      await Promise.all(order.items.map((i) => inventoryService.decrementStockByRecipe(i.dishId, i.quantity)));
    } catch (e) {
      console.error('Error guardando pedido en Supabase:', e);
    }
  },

  async getOrders(): Promise<Order[]> {
    return this.getOrdersToday(); // Por ahora reusamos el de hoy
  },

  async createOrder(items: CartItem[], tableNumber = 0): Promise<{ persistedId?: string; order: Order } | null> {
    if (!items || items.length === 0) return null
    const totalAmount = calcTotal(items)
    const order: Order = {
      id: `o-${Date.now()}`,
      items,
      totalAmount,
      status: 'pending',
      tableNumber,
      channel: 'internal',
      type: 'dine_in',
      createdAt: new Date().toISOString(),
    }

    // Siempre guardamos en Demo (localStorage) como respaldo/cache
    const demoOrders = getDemoOrders()
    saveDemoOrders([order, ...demoOrders])

    if (!isSupabaseConfigured) {
      console.log('Modo Demo: Pedido guardado en localStorage')
      return { order }
    }

    try {
      const user = await getCurrentUser()
      const userId = user?.id ?? 'anonymous'
      
      const { data, error } = await supabase
        .from('orders')
        .insert({ 
          user_id: userId, 
          table_number: tableNumber, 
          status: 'pending', 
          total_amount: totalAmount 
        })
        .select()
        .single()
      
      if (error || !data) {
        console.error('Error Supabase (usando respaldo local):', error)
        return { order } // Retornamos la orden local aunque falle Supabase
      }
      
      // Insertar ítems
      const rows = items.map((i) => ({
        order_id: data.id,
        product_id: i.dishId,
        name: i.name,
        unit_price: i.unitPrice,
        quantity: i.quantity,
        extras: { 
          selected: i.extrasSelected, 
          customization: i.customization // Guardamos la personalización en el JSON de extras
        }
      }))
      
      const { error: itemsError } = await supabase.from('order_items').insert(rows)
      
      if (itemsError) {
        console.error('Error ítems Supabase:', itemsError)
        // No bloqueamos, ya está en localStorage
      }

      // Descontar inventario por receta
      try {
        await Promise.all(items.map((i) => inventoryService.decrementStockByRecipe(i.dishId, i.quantity)))
      } catch (stockErr) {
        console.warn('Error inventario:', stockErr)
      }
      
      return { persistedId: data.id, order: { ...order, id: data.id } }
    } catch (e) {
      console.error('Error crítico en createOrder (usando respaldo local):', e)
      return { order }
    }
  },
  async updateStatus(id: string, status: OrderStatus): Promise<boolean> {
    // Actualizar local siempre
    const orders = getDemoOrders()
    const updated = orders.map(o => o.id === id ? { ...o, status } : o)
    saveDemoOrders(updated)

    if (!isSupabaseConfigured) return true

    try {
      const { error } = await supabase
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
      return !error
    } catch {
      return true // Retornamos true porque ya se actualizó localmente
    }
  },
  async getOrdersToday(): Promise<Order[]> {
    const localOrders = getDemoOrders()
    
    if (!isSupabaseConfigured) {
      return localOrders
    }

    try {
      const start = new Date()
      start.setHours(0, 0, 0, 0)
      const { data, error } = await supabase
        .from('orders')
        .select('id,total_amount,status,table_number,created_at,order_items(id,product_id,name,unit_price,quantity,extras)')
        .gte('created_at', start.toISOString())
        .order('created_at', { ascending: false })
      
      if (error || !data) {
        console.warn('Usando pedidos locales por error en Supabase')
        return localOrders
      }

      const remoteOrders: Order[] = (data as any[]).map((o) => ({
        id: o.id,
        items: (o.order_items ?? []).map((it: any) => ({
        id: it.id,
        dishId: it.product_id,
        name: it.name,
        unitPrice: it.unit_price,
        quantity: it.quantity,
        extrasSelected: it.extras?.selected ?? (Array.isArray(it.extras) ? it.extras : []),
        customization: it.extras?.customization ?? ''
      })),
        totalAmount: o.total_amount ?? 0,
        status: o.status,
        tableNumber: o.table_number,
        channel: o.channel ?? 'internal',
        type: o.type ?? 'dine_in',
        deliveryDetails: o.delivery_details,
        createdAt: o.created_at,
      }))

      // Combinar evitando duplicados, priorizando remotos
      const combined = [...remoteOrders]
      localOrders.forEach(lo => {
        if (!combined.some(ro => ro.id === lo.id || ro.id.slice(-4) === lo.id.slice(-4))) {
          combined.push(lo)
        }
      })
      
      return combined
    } catch {
      return localOrders
    }
  },

  async getOrderById(id: string): Promise<Order | null> {
    if (!isSupabaseConfigured) {
      return getDemoOrders().find(o => o.id === id) || null
    }
    const { data, error } = await supabase
      .from('orders')
      .select('id,total_amount,status,table_number,created_at,order_items(id,product_id,name,unit_price,quantity,extras)')
      .eq('id', id)
      .single()
    if (error || !data) return null
    const o: any = data
    return {
      id: o.id,
      items: (o.order_items ?? []).map((it: any) => ({
        id: it.id,
        dishId: it.product_id,
        name: it.name,
        unitPrice: it.unit_price,
        quantity: it.quantity,
        extrasSelected: it.extras?.selected ?? (Array.isArray(it.extras) ? it.extras : []),
        customization: it.extras?.customization ?? ''
      })),
      totalAmount: o.total_amount ?? 0,
      status: o.status,
      tableNumber: o.table_number,
      channel: o.channel ?? 'internal',
      type: o.type ?? 'dine_in',
      deliveryDetails: o.delivery_details,
      createdAt: o.created_at,
    }
  },
  async cleanDeliveredOlderThan(hours = 24): Promise<{ deleted: number }> {
    if (!isSupabaseConfigured) {
      const orders = getDemoOrders()
      const cutoff = Date.now() - hours * 3600 * 1000
      const filtered = orders.filter(o => 
        o.status !== 'delivered' || new Date(o.createdAt).getTime() > cutoff
      )
      saveDemoOrders(filtered)
      return { deleted: orders.length - filtered.length }
    }
    const cutoff = new Date(Date.now() - hours * 3600 * 1000).toISOString()
    const { data, error } = await supabase
      .from('orders')
      .delete()
      .lt('created_at', cutoff)
      .eq('status', 'delivered')
      .select('id')
    if (error || !data) return { deleted: 0 }
    return { deleted: (data as any[]).length }
  },
}
