import { useEffect, useMemo, useState } from 'react'
import { dashboardService } from '../services/dashboard'

import PageHeader from '../components/PageHeader'

export default function Reports() {
  const [sales, setSales] = useState<{ date: string; amount: number }[]>([])
  const [orders, setOrders] = useState<{ date: string; count: number }[]>([])
  const [reservations, setReservations] = useState<{ date: string; count: number }[]>([])
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState<{ from: string; to: string }>(() => {
    const end = new Date()
    const start = new Date()
    start.setDate(end.getDate() - 6)
    return { from: start.toISOString().slice(0, 10), to: end.toISOString().slice(0, 10) }
  })

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const s = await dashboardService.getSalesSeries(7)
      const oc = await dashboardService.getOrdersCountSeries(range.from, range.to)
      const rc = await dashboardService.getReservationsCountSeries(range.from, range.to)
      if (!mounted) return
      setSales(s)
      setOrders(oc)
      setReservations(rc)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [range.from, range.to])

  const salesMax = useMemo(() => Math.max(1, ...sales.map((s) => s.amount)), [sales])
  const salesTotal = useMemo(() => sales.reduce((sum, s) => sum + s.amount, 0), [sales])
  const salesAvg = useMemo(() => (sales.length ? salesTotal / sales.length : 0), [salesTotal, sales])

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Reportes y Analíticas" 
        subtitle="Visualiza el rendimiento de tu negocio en tiempo real"
      />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-black text-gray-900">Rendimiento General</h3>
          <p className="text-sm text-gray-500 font-medium">Filtra los datos por período para un análisis detallado</p>
        </div>
        <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3 px-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Desde</label>
            <input
              type="date"
              value={range.from}
              onChange={(e) => setRange((r) => ({ ...r, from: e.target.value }))}
              className="input !py-1 !px-2 border-none !bg-transparent font-black text-gray-700"
            />
          </div>
          <div className="w-px h-6 bg-gray-200" />
          <div className="flex items-center gap-3 px-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Hasta</label>
            <input
              type="date"
              value={range.to}
              onChange={(e) => setRange((r) => ({ ...r, to: e.target.value }))}
              className="input !py-1 !px-2 border-none !bg-transparent font-black text-gray-700"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black uppercase tracking-widest text-gray-400">Ventas Diarias</h4>
            <div className="text-right">
              <span className="text-2xl font-black text-primary-orange">${salesTotal.toFixed(2)}</span>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Total Periodo</p>
            </div>
          </div>
          
          <div className="card p-8">
            {loading ? (
              <div className="h-48 bg-gray-50 rounded-2xl animate-pulse" />
            ) : (
              <div className="flex items-end justify-between gap-3 h-48 px-2">
                {sales.map((s) => (
                  <div key={s.date} className="flex-1 flex flex-col items-center group relative">
                    <div 
                      className="absolute -top-10 bg-gray-900 text-white text-[10px] font-black px-2 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10"
                    >
                      ${s.amount.toFixed(2)}
                    </div>
                    <div
                      className="w-full max-w-[32px] bg-primary-orange rounded-t-md transition-all duration-500 hover:brightness-110 cursor-help"
                      style={{ height: `${Math.max(4, Math.round((s.amount / salesMax) * 100))}%` }}
                    />
                    <div className="text-[10px] font-black text-gray-400 mt-4 rotate-45 origin-left whitespace-nowrap">
                      {new Date(s.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black uppercase tracking-widest text-gray-400">Volumen de Órdenes</h4>
            <div className="text-right">
              <span className="text-2xl font-black text-gray-900">{orders.reduce((a, b) => a + b.count, 0)}</span>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Total Órdenes</p>
            </div>
          </div>
          
          <div className="card p-8">
            {loading ? (
              <div className="h-48 bg-gray-50 rounded-2xl animate-pulse" />
            ) : (
              <div className="flex items-end justify-between gap-3 h-48 px-2">
                {orders.map((o) => (
                  <div key={o.date} className="flex-1 flex flex-col items-center group relative">
                    <div className="absolute -top-10 bg-gray-900 text-white text-[10px] font-black px-2 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                      {o.count} pedidos
                    </div>
                    <div
                      className="w-full max-w-[32px] bg-gray-900 rounded-t-md transition-all duration-500 hover:brightness-110 cursor-help"
                      style={{ height: `${Math.max(4, Math.round((o.count / Math.max(1, ...orders.map(x => x.count))) * 100))}%` }}
                    />
                    <div className="text-[10px] font-black text-gray-400 mt-4 rotate-45 origin-left whitespace-nowrap">
                      {new Date(o.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
