import { useEffect, useMemo, useState, useRef } from 'react'
import { useOrderStore } from '../stores/orderStore'
import { useShallow } from 'zustand/react/shallow'
import PageHeader from '../components/PageHeader'
import { settingsService } from '../services/settings'
import { inventoryService } from '../services/inventory'
import toast from 'react-hot-toast'
import { Timer, AlertTriangle, MessageSquare, Play, Square, CheckCircle2, Globe, Home, User } from 'lucide-react'

export default function Kitchen() {
  const { orders, loadToday, subscribeRealtime, setStatus, newBadgeCount, clearNewBadge } = useOrderStore(
    useShallow((s) => ({
      orders: s.orders,
      loadToday: s.loadToday,
      subscribeRealtime: s.subscribeRealtime,
      setStatus: s.setStatus,
      newBadgeCount: s.newBadgeCount,
      clearNewBadge: s.clearNewBadge,
    }))
  )
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [tick, setTick] = useState(0)
  const [alerts, setAlerts] = useState<any[]>([])
  const [activeTimers, setActiveTimers] = useState<Record<string, number>>({}) // orderId -> seconds remaining
  const timerInterval = useRef<any>(null)

  useEffect(() => {
    let unsub: (() => void) | null = null
    const interval = setInterval(() => setTick((t) => t + 1), 30000)
    
    // Timer engine (1s precision)
    timerInterval.current = setInterval(() => {
      setActiveTimers(prev => {
        const next = { ...prev }
        let changed = false
        Object.keys(next).forEach(id => {
          if (next[id] > 0) {
            next[id] -= 1
            changed = true
          }
        })
        return changed ? next : prev
      })
    }, 1000)

    ;(async () => {
      const [s, stockAlerts] = await Promise.all([
        settingsService.getKitchenThresholds(),
        inventoryService.getStockAlerts()
      ])
      if (s) {
        localStorage.setItem('kitchen_pending_threshold', String(s.pending))
        localStorage.setItem('kitchen_preparing_threshold', String(s.preparing))
      }
      setAlerts(stockAlerts)
      await loadToday()
      unsub = await subscribeRealtime()
    })()

    return () => { 
      if (unsub) unsub()
      clearInterval(interval)
      if (timerInterval.current) clearInterval(timerInterval.current)
    }
  }, [])

  const pending = useMemo(() => orders.filter((o) => o.status === 'pending').sort((a, b) => a.createdAt.localeCompare(b.createdAt)), [orders])
  const preparing = useMemo(() => orders.filter((o) => o.status === 'preparing').sort((a, b) => a.createdAt.localeCompare(b.createdAt)), [orders])
  const ready = useMemo(() => orders.filter((o) => o.status === 'ready').sort((a, b) => a.createdAt.localeCompare(b.createdAt)), [orders])

  const startTimer = (orderId: string, mins: number) => {
    setActiveTimers(prev => ({ ...prev, [orderId]: mins * 60 }))
    toast.success(`Temporizador iniciado para pedido #${orderId.slice(-4)}`)
  }

  const toggle = (id: string) => setSelected((s) => ({ ...s, [id]: !s[id] }))
  
  const bulkSet = async (status: 'preparing' | 'ready' | 'delivered') => {
    const ids = Object.keys(selected).filter(id => selected[id])
    await Promise.all(ids.map(id => setStatus(id, status)))
    setSelected({})
    const statusText = status === 'ready' ? 'Listos' : status === 'delivered' ? 'Entregados' : 'En preparación'
    toast.success(`Pedidos actualizados a ${statusText}`)
  }

  const sections = {
    pending: {
      title: 'Pendientes',
      color: 'bg-yellow-500',
      orders: pending,
      action: 'Preparar',
      target: 'preparing' as const,
      btnColor: 'btn-primary'
    },
    preparing: {
      title: 'Cocinando',
      color: 'bg-blue-500',
      orders: preparing,
      action: 'Terminar',
      target: 'ready' as const,
      btnColor: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    ready: {
      title: 'Listos',
      color: 'bg-green-500',
      orders: ready,
      action: 'Entregar',
      target: 'delivered' as const,
      btnColor: 'bg-green-600 hover:bg-green-700 text-white'
    }
  }

  return (
    <div className="space-y-10 pb-20">
      <PageHeader 
        title="Monitor de Cocina Pro" 
        subtitle="Control avanzado de tiempos, recetas y stock crítico"
        right={
          <div className="flex items-center gap-4">
            {alerts.length > 0 && (
              <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200 text-amber-700 animate-pulse">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-xs font-black uppercase">{alerts.length} Insumos Críticos</span>
              </div>
            )}
            {newBadgeCount > 0 && (
              <div className="flex items-center gap-4 bg-red-50 p-2 pr-4 rounded-2xl border border-red-100">
                <span className="badge error !py-1.5 px-4 font-black text-xs tracking-widest">{newBadgeCount} NUEVOS</span>
                <button className="text-xs font-black uppercase text-red-600 hover:underline" onClick={clearNewBadge}>Limpiar</button>
              </div>
            )}
          </div>
        }
      />

      {/* Alertas de Stock - Implementación de la funcionalidad crítica */}
      {alerts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {alerts.map(a => (
            <div key={a.id} className="bg-white p-4 rounded-2xl border-l-4 border-amber-500 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Stock Crítico</p>
                <p className="text-sm font-black text-slate-900">{a.name}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-amber-600">{a.current_stock}</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Min: {a.min_stock}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {Object.entries(sections).map(([key, section]) => (
          <section key={key} className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${section.color} ${key === 'pending' ? 'animate-pulse' : ''}`} />
                <div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{section.title}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{section.orders.length} en etapa</p>
                </div>
              </div>
              <button 
                className={`btn !py-2 !px-4 shadow-lg disabled:opacity-30 font-black uppercase tracking-widest text-[10px] ${section.btnColor}`} 
                onClick={() => bulkSet(section.target)} 
                disabled={Object.keys(selected).filter(id => section.orders.some(o => o.id === id) && selected[id]).length === 0}
              >
                {section.action}
              </button>
            </div>
            <div className="card overflow-hidden !p-0 border-slate-200 shadow-xl">
              <OrderTable 
                rows={section.orders} 
                selected={selected} 
                onToggle={toggle} 
                tick={tick} 
                activeTimers={activeTimers}
                onStartTimer={startTimer}
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function getThresholds() {
  const p = Number(localStorage.getItem('kitchen_pending_threshold') ?? '15') || 15
  const r = Number(localStorage.getItem('kitchen_preparing_threshold') ?? '10') || 10
  return { p, r }
}

function OrderTable({ rows, selected, onToggle, tick, activeTimers, onStartTimer }: { 
  rows: any[]; 
  selected: Record<string, boolean>; 
  onToggle: (id: string) => void; 
  tick: number;
  activeTimers: Record<string, number>;
  onStartTimer: (id: string, mins: number) => void;
}) {
  if (rows.length === 0) return (
    <div className="p-12 text-center bg-slate-50/50 flex flex-col items-center gap-3">
      <CheckCircle2 className="w-8 h-8 text-slate-200" />
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Sin pedidos pendientes</p>
    </div>
  )
  
  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="overflow-x-auto">
      <table className="table w-full">
        <thead>
          <tr className="text-left border-b border-slate-100 bg-slate-50/50">
            <th className="py-4 px-4 w-10"></th>
            <th className="py-4 px-4 text-[10px] font-black uppercase text-slate-400">Orden</th>
            <th className="py-4 px-4 text-[10px] font-black uppercase text-slate-400">Detalle & Receta</th>
            <th className="py-4 px-4 text-[10px] font-black uppercase text-slate-400 text-right">Timer</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((o) => {
            const timeLeft = activeTimers[o.id]
            const isRunning = timeLeft !== undefined && timeLeft > 0
            const isFinished = timeLeft === 0
            
            return (
              <tr key={o.id} className={`transition-colors ${selected[o.id] ? 'bg-orange-50/50' : 'hover:bg-slate-50'}`}>
                <td className="py-4 px-4 align-top">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded-lg border-slate-300 text-orange-500 focus:ring-orange-500"
                    checked={Boolean(selected[o.id])} 
                    onChange={() => onToggle(o.id)} 
                  />
                </td>
                <td className="py-4 px-4 align-top">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-slate-900 uppercase">#{o.id.slice(-4)}</span>
                      {o.channel === 'web' && (
                        <span className="flex items-center gap-1 bg-blue-100 text-blue-700 text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-widest">
                          <Globe className="w-2.5 h-2.5" /> WEB
                        </span>
                      )}
                    </div>
                    
                    <div className="flex flex-col">
                      <span className={`text-[10px] font-black uppercase tracking-tight flex items-center gap-1.5 ${o.type === 'delivery' ? 'text-purple-600' : 'text-orange-600'}`}>
                        {o.type === 'delivery' ? (
                          <><Home className="w-3 h-3" /> Domicilio</>
                        ) : (
                          <>{o.tableNumber ? `Mesa ${o.tableNumber}` : 'Para llevar'}</>
                        )}
                      </span>
                      
                      {o.type === 'delivery' && o.deliveryDetails && (
                        <div className="mt-1.5 p-2 bg-purple-50 rounded-xl border border-purple-100 space-y-1">
                          <div className="flex items-center gap-1.5 text-[9px] font-black text-purple-700 uppercase">
                            <User className="w-2.5 h-2.5" /> {o.deliveryDetails.contactName}
                          </div>
                          <p className="text-[9px] font-bold text-slate-600 leading-tight">
                            {o.deliveryDetails.address}
                          </p>
                          <p className="text-[8px] font-black text-purple-400 uppercase">
                            📞 {o.deliveryDetails.contactPhone}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase">
                      <Timer className="w-3 h-3" />
                      {Math.max(0, Math.floor((Date.now() - new Date(o.createdAt).getTime()) / 60000))}m transcurridos
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 align-top">
                  <ul className="space-y-1.5">
                    {(() => {
                      // Agrupar ítems idénticos para visualización clara (mismo plato, extras y personalización)
                      const groupedItems = o.items.reduce((acc: any[], item: any) => {
                        const key = `${item.dishId}-${JSON.stringify(item.extrasSelected)}-${item.customization || ''}`
                        const existing = acc.find(x => x.key === key)
                        if (existing) {
                          existing.quantity += item.quantity
                        } else {
                          acc.push({ ...item, key })
                        }
                        return acc
                      }, [])

                      return groupedItems.map((i) => (
                        <li key={i.key} className="group relative">
                          <div className="flex items-center gap-2">
                            <span className="flex-shrink-0 w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600">{i.quantity}</span>
                            <span className="text-xs font-black text-slate-700 uppercase leading-tight">{i.name}</span>
                          </div>
                          {i.customization && (
                            <div className="mt-1 ml-7 inline-block bg-orange-50 border border-orange-100 text-orange-700 text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-tight">
                              ⚠️ {i.customization}
                            </div>
                          )}
                          {i.extrasSelected?.length > 0 && (
                            <div className="ml-7 text-[9px] font-bold text-slate-400 uppercase italic">
                              + {i.extrasSelected.map((e: any) => e.name).join(', ')}
                            </div>
                          )}
                        </li>
                      ))
                    })()}
                  </ul>
                  {o.chefNote && (
                    <div className="mt-3 flex items-start gap-2 bg-blue-50 p-2 rounded-xl border border-blue-100">
                      <MessageSquare className="w-3 h-3 text-blue-500 mt-0.5" />
                      <p className="text-[10px] font-bold text-blue-700 italic">{o.chefNote}</p>
                    </div>
                  )}
                </td>
                <td className="py-4 px-4 align-top text-right">
                  {isRunning ? (
                    <div className="inline-flex flex-col items-end gap-1">
                      <div className="text-lg font-black font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
                        {formatTimer(timeLeft)}
                      </div>
                      <span className="text-[8px] font-black uppercase text-blue-400 tracking-widest animate-pulse">En curso</span>
                    </div>
                  ) : isFinished ? (
                    <div className="inline-flex flex-col items-end gap-1">
                      <div className="text-lg font-black font-mono text-red-600 bg-red-50 px-3 py-1 rounded-xl border border-red-100 animate-bounce">
                        0:00
                      </div>
                      <span className="text-[8px] font-black uppercase text-red-500 tracking-widest">¡Listo!</span>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 items-end">
                      <button 
                        onClick={() => onStartTimer(o.id, 15)}
                        className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:bg-blue-500 hover:text-white transition-all group"
                        title="Iniciar timer 15m"
                      >
                        <Play className="w-4 h-4 group-active:scale-90" />
                      </button>
                      <span className="text-[9px] font-black text-slate-300 uppercase">15m</span>
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
