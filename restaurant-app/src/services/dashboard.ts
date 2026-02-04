import { supabase, isSupabaseConfigured } from '../lib/supabase'

export type DashboardStats = {
  totalSales: number
  totalOrders: number
  activeTables: number
  pendingOrders: number
  lowStockItems: number
  todayReservations: number
}

const fallbackStats: DashboardStats = {
  totalSales: 1250.5,
  totalOrders: 15,
  activeTables: 8,
  pendingOrders: 3,
  lowStockItems: 2,
  todayReservations: 12,
}

const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString()
}

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    if (!isSupabaseConfigured) return fallbackStats
    try {
      const start = startOfToday()
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('id, total_amount, status, table_number, created_at')
        .gte('created_at', start)
      if (ordersError) return fallbackStats
      const totalSales = Number(
        (ordersData ?? []).reduce((sum: number, o: any) => sum + (o.total_amount ?? 0), 0).toFixed(2)
      )
      const totalOrders = (ordersData ?? []).length
      const activeTables = Array.from(
        new Set(
          (ordersData ?? [])
            .filter((o: any) => ['pending', 'preparing', 'ready'].includes(o.status))
            .map((o: any) => o.table_number)
        )
      ).filter((n) => typeof n === 'number' && n > 0).length
      const pendingOrders = (ordersData ?? []).filter((o: any) =>
        ['pending', 'preparing'].includes(o.status)
      ).length

      const { data: lowStockData, error: stockError } = await supabase
        .from('products')
        .select('id, current_stock, min_stock')
      const lowStockItems = stockError || !lowStockData
        ? fallbackStats.lowStockItems
        : (lowStockData as any[]).filter((p) => (p.current_stock ?? 0) <= (p.min_stock ?? 0)).length

      let todayReservations = fallbackStats.todayReservations
      const { data: reservationsData, error: reservationsError } = await supabase
        .from('reservations')
        .select('id, created_at')
        .gte('created_at', start)
      if (!reservationsError && reservationsData) {
        todayReservations = reservationsData.length
      }

      return {
        totalSales,
        totalOrders,
        activeTables,
        pendingOrders,
        lowStockItems,
        todayReservations,
      }
    } catch {
      return fallbackStats
    }
  },
  async getSalesSeries(days = 7): Promise<{ date: string; amount: number }[]> {
    const today = new Date()
    const start = new Date()
    start.setDate(today.getDate() - (days - 1))
    const dayKey = (d: Date) => d.toISOString().slice(0, 10)
    const seriesKeys = Array.from({ length: days }).map((_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return dayKey(d)
    })
    const base = Object.fromEntries(seriesKeys.map((k) => [k, 0]))
    if (!isSupabaseConfigured) {
      return seriesKeys.map((k, i) => ({ date: k, amount: Math.round(300 + Math.sin(i) * 100) }))
    }
    const { data, error } = await supabase
      .from('orders')
      .select('total_amount, created_at')
      .gte('created_at', start.toISOString())
    if (error || !data) {
      return seriesKeys.map((k, i) => ({ date: k, amount: Math.round(300 + Math.sin(i) * 100) }))
    }
    for (const o of data as any[]) {
      const k = String(o.created_at).slice(0, 10)
      if (k in base) base[k] += o.total_amount ?? 0
    }
    return seriesKeys.map((k) => ({ date: k, amount: Number(base[k].toFixed(2)) }))
  },
  async getOrdersCountSeries(from: string, to: string): Promise<{ date: string; count: number }[]> {
    const dayKey = (d: Date) => d.toISOString().slice(0, 10)
    const start = new Date(from)
    const end = new Date(to)
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (24 * 3600 * 1000)) + 1)
    const keys = Array.from({ length: days }).map((_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return dayKey(d)
    })
    const base = Object.fromEntries(keys.map((k) => [k, 0]))
    if (!isSupabaseConfigured) {
      return keys.map((k, i) => ({ date: k, count: Math.max(0, Math.round(10 + Math.cos(i) * 3)) }))
    }
    const { data, error } = await supabase
      .from('orders')
      .select('id, created_at')
      .gte('created_at', new Date(from).toISOString())
      .lte('created_at', new Date(to).toISOString())
    if (error || !data) {
      return keys.map((k, i) => ({ date: k, count: Math.max(0, Math.round(10 + Math.cos(i) * 3)) }))
    }
    for (const o of data as any[]) {
      const k = String(o.created_at).slice(0, 10)
      if (k in base) base[k] += 1
    }
    return keys.map((k) => ({ date: k, count: base[k] }))
  },
  async getReservationsCountSeries(from: string, to: string): Promise<{ date: string; count: number }[]> {
    const dayKey = (d: Date) => d.toISOString().slice(0, 10)
    const start = new Date(from)
    const end = new Date(to)
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (24 * 3600 * 1000)) + 1)
    const keys = Array.from({ length: days }).map((_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return dayKey(d)
    })
    const base = Object.fromEntries(keys.map((k) => [k, 0]))
    if (!isSupabaseConfigured) {
      return keys.map((k, i) => ({ date: k, count: Math.max(0, Math.round(8 + Math.sin(i) * 2)) }))
    }
    const { data, error } = await supabase
      .from('reservations')
      .select('id, created_at')
      .gte('created_at', new Date(from).toISOString())
      .lte('created_at', new Date(to).toISOString())
    if (error || !data) {
      return keys.map((k, i) => ({ date: k, count: Math.max(0, Math.round(8 + Math.sin(i) * 2)) }))
    }
    for (const r of data as any[]) {
      const k = String(r.created_at).slice(0, 10)
      if (k in base) base[k] += 1
    }
    return keys.map((k) => ({ date: k, count: base[k] }))
  },
}
