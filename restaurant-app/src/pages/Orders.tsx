import { useCartStore } from '../stores/cartStore'
import { useOrderStore } from '../stores/orderStore'
import { useShallow } from 'zustand/react/shallow'
import PageHeader from '../components/PageHeader'
import { useEffect, useState } from 'react'
import { ordersService } from '../services/orders'
import { tablesService } from '../services/tables'
import { productsService } from '../services/products'
import DishCard from '../components/DishCard'
import type { Database } from '../types/database'
import toast from 'react-hot-toast'
import { UtensilsCrossed, PlusCircle, Minus, Plus, Trash2 } from 'lucide-react'

type TableRow = Database['public']['Tables']['tables']['Row']

export default function Orders() {
  const { items, clear, total, addDish, decrementDish, removeItem, updateCustomization, splitItem } = useCartStore(
    useShallow((s) => ({ 
      items: s.items, 
      clear: s.clear, 
      total: s.total,
      addDish: s.addDish,
      decrementDish: s.decrementDish,
      removeItem: s.removeItem,
      updateCustomization: s.updateCustomization,
      splitItem: s.splitItem
    }))
  )
  const { orders, submitOrder, advanceStatus, loadToday, subscribeRealtime, newBadgeCount, clearNewBadge, setStatus } = useOrderStore(
    useShallow((s) => ({
      orders: s.orders,
      submitOrder: s.submitOrder,
      advanceStatus: s.advanceStatus,
      loadToday: s.loadToday,
      subscribeRealtime: s.subscribeRealtime,
      newBadgeCount: s.newBadgeCount,
      clearNewBadge: s.clearNewBadge,
      setStatus: s.setStatus,
    }))
  )

  const [tables, setTables] = useState<TableRow[]>([])
  const [selectedTable, setSelectedTable] = useState<number>(0)
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([])
  const [activeCat, setActiveCat] = useState<string>('')
  const [dishes, setDishes] = useState<Array<any>>([])
  const [loadingDishes, setLoadingDishes] = useState(false)

  const handleSubmit = async () => {
    if (selectedTable === 0) {
      toast.error('Por favor selecciona una mesa antes de enviar')
      return
    }
    const created = await submitOrder(items, selectedTable)
    if (created) {
      clear()
      setSelectedTable(0)
      toast.success('Pedido enviado a cocina')
    } else {
      toast.error('Error al enviar el pedido')
    }
  }

  useEffect(() => {
    let unsub: (() => void) | null = null
    ;(async () => {
      await loadToday()
      unsub = await subscribeRealtime()
      const [tList, cats] = await Promise.all([
        tablesService.list(),
        productsService.getCategories()
      ])
      setTables(tList)
      setCategories(cats)
      if (cats.length > 0) setActiveCat(cats[0].id)
    })()
    return () => {
      if (unsub) unsub()
    }
  }, [])

  useEffect(() => {
    if (!activeCat) return
    setLoadingDishes(true)
    productsService.getDishesByCategory(activeCat).then(list => {
      setDishes(list)
      setLoadingDishes(false)
    })
  }, [activeCat])

  const sections = {
    pending: orders.filter((o) => o.status === 'pending'),
    preparing: orders.filter((o) => o.status === 'preparing'),
    ready: orders.filter((o) => o.status === 'ready'),
    delivered: orders.filter((o) => o.status === 'delivered'),
  }

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Gestión de Pedidos" 
        subtitle="Flujo completo: Selecciona mesa, toma el pedido y coordina con cocina" 
        right={
          newBadgeCount > 0 && (
            <div className="flex items-center gap-4 bg-red-50 p-2 pr-4 rounded-2xl border border-red-100">
              <span className="badge error !py-1.5 px-4 font-black text-xs tracking-widest">{newBadgeCount} NUEVOS</span>
              <button className="text-xs font-black uppercase text-red-600 hover:underline" onClick={clearNewBadge}>Limpiar</button>
            </div>
          )
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-10">
        {/* COLUMNA IZQUIERDA: TOMA DE PEDIDO */}
        <div className="xl:col-span-2 space-y-6 lg:space-y-8">
          <div className="card p-4 md:p-8 bg-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 hidden md:block">
              <PlusCircle className="w-24 h-24" />
            </div>
            
            <div className="flex flex-col gap-6 mb-8">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                    <UtensilsCrossed className="h-5 w-5 text-orange-500" />
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 uppercase tracking-tight">1. Seleccionar Mesa</h3>
                </div>
                <div className="w-full sm:max-w-xs">
                  <select 
                    value={selectedTable} 
                    onChange={(e) => setSelectedTable(Number(e.target.value))}
                    className="select"
                  >
                    <option value={0}>Sin mesa / Para llevar</option>
                    {tables.map(t => (
                      <option key={t.table_number} value={t.table_number}>Mesa {t.table_number}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-8 border-t border-slate-100">
              <h3 className="text-lg md:text-xl font-black text-slate-900 uppercase tracking-tight">2. Agregar Platos</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveCat(c.id)}
                    className={`pill ${activeCat === c.id ? 'is-active' : ''} !text-[9px] md:!text-[10px] !px-3 md:!px-4`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loadingDishes ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-28 bg-slate-50 animate-pulse rounded-2xl" />
                  ))
                ) : dishes.map((d) => (
                  <DishCard key={d.id} dish={d} compact />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: CARRITO Y ENVÍO */}
        <div className="xl:col-span-1">
          <div className="xl:sticky xl:top-24 space-y-6">
            <div className="card p-6 md:p-8 bg-slate-900 text-white shadow-2xl border-none">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-black tracking-tight">3. Confirmar Pedido</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {selectedTable === 0 ? 'Para llevar' : `Mesa ${selectedTable}`}
                  </p>
                </div>
                <div className="bg-primary-orange/20 p-2 rounded-lg">
                  <UtensilsCrossed className="h-5 w-5 text-primary-orange" />
                </div>
              </div>

              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {items.length === 0 ? (
                  <div className="text-center py-12 opacity-30">
                    <p className="text-xs font-black uppercase tracking-[0.2em]">Carrito vacío</p>
                  </div>
                ) : (
                  items.map((i) => (
                    <div key={i.id} className="group/cart-item flex flex-col gap-2 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <p className="text-[13px] font-black text-white leading-tight">{i.name}</p>
                          {i.extrasSelected.length > 0 && (
                            <p className="text-[9px] text-primary-orange font-black uppercase tracking-tighter mt-1">
                              {i.extrasSelected.map(e => e.name).join(' • ')}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {i.quantity > 1 && (
                            <button 
                              onClick={() => {
                                splitItem(i.id)
                                toast.success('Plato separado para personalización individual')
                              }}
                              className="p-1.5 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all opacity-0 group-hover/cart-item:opacity-100"
                              title="Dividir para personalizar por separado"
                            >
                              <PlusCircle className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button 
                            onClick={() => {
                              removeItem(i.id)
                              toast.success('Eliminado')
                            }}
                            className="p-1.5 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover/cart-item:opacity-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Campo de personalización libre optimizado */}
                      <input 
                        type="text"
                        placeholder="Personalización (ej: sin cebolla...)"
                        value={i.customization || ''}
                        onChange={(e) => updateCustomization(i.id, e.target.value)}
                        className="w-full bg-black/30 border border-white/5 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder:text-gray-500 focus:border-primary-orange focus:outline-none transition-all"
                      />
                      
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/5">
                          <button 
                            onClick={() => {
                              decrementDish(i.id)
                              toast.success('Cantidad reducida', { duration: 1000 })
                            }}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-black text-white">{i.quantity}</span>
                          <button 
                            onClick={() => {
                              // We need to find the original dish to use addDish correctly
                              // but for now let's just assume we can increment
                              // Actually, addDish handles incrementing if ID matches
                              // We need to find the dish in the store or just update quantity
                              const qty = i.quantity + 1
                              useCartStore.getState().updateQuantity(i.id, qty)
                              toast.success('Cantidad aumentada', { duration: 1000 })
                            }}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-primary-orange transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-black text-white">${(i.unitPrice * i.quantity).toFixed(0)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-400">Total a Pagar</span>
                  <span className="text-3xl font-black text-white">${total().toFixed(2)}</span>
                </div>
                
                <button
                  onClick={handleSubmit}
                  disabled={items.length === 0}
                  className="w-full btn btn-primary py-5 font-black uppercase tracking-widest text-sm shadow-xl shadow-orange-900/20 disabled:opacity-50"
                >
                  Enviar a Cocina
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MONITOR DE PEDIDOS ACTIVOS */}
      <div className="pt-10 border-t border-gray-100">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Monitor de Pedidos Activos</h2>
            <p className="text-sm text-gray-500 font-medium">Seguimiento en tiempo real de la coordinación con cocina</p>
          </div>
          <button
            onClick={async () => {
              await ordersService.cleanDeliveredOlderThan(24)
              await loadToday()
            }}
            className="btn btn-outline text-xs font-black uppercase"
          >
            Limpiar Historial (+24h)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <section className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Pendientes</h3>
            </div>
            <OrderList 
              orders={sections.pending} 
              onAdvance={async (id) => {
                await advanceStatus(id)
                toast.success('Estado actualizado')
              }} 
              onCancel={async (id) => {
                await setStatus(id, 'cancelled')
                toast.success('Pedido cancelado')
              }} 
            />
          </section>
          
          <section className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">En preparación</h3>
            </div>
            <OrderList 
              orders={sections.preparing} 
              onAdvance={async (id) => {
                await advanceStatus(id)
                toast.success('Estado actualizado')
              }} 
              onCancel={async (id) => {
                await setStatus(id, 'cancelled')
                toast.success('Pedido cancelado')
              }} 
            />
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Listos</h3>
            </div>
            <OrderList 
              orders={sections.ready} 
              onAdvance={async (id) => {
                await advanceStatus(id)
                toast.success('Estado actualizado')
              }} 
              onCancel={async (id) => {
                await setStatus(id, 'cancelled')
                toast.success('Pedido cancelado')
              }} 
            />
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Entregados</h3>
            </div>
            <OrderList 
              orders={sections.delivered} 
              onAdvance={async (id) => {
                await advanceStatus(id)
                toast.success('Estado actualizado')
              }} 
              onCancel={async (id) => {
                await setStatus(id, 'cancelled')
                toast.success('Pedido cancelado')
              }} 
            />
          </section>
        </div>
      </div>
    </div>
  )
}

function OrderList({ 
  orders, 
  onAdvance, 
  onCancel 
}: { 
  orders: ReturnType<typeof useOrderStore>['orders']; 
  onAdvance: (id: string) => void;
  onCancel: (id: string) => void;
}) {
  if (orders.length === 0) return (
    <div className="text-center py-6 bg-gray-50/50 rounded-xl border border-gray-100">
      <p className="text-xs font-bold text-gray-400 italic">Sin pedidos</p>
    </div>
  )
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="card p-5 card-hover border-l-4 border-primary-orange">
          <div className="flex items-center justify-between mb-3">
            <div className="flex flex-col">
              <span className="text-xs font-black text-gray-900 uppercase">Pedido #{o.id.slice(-4)}</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                {o.tableNumber ? `Mesa ${o.tableNumber}` : 'Para llevar'}
              </span>
            </div>
            <span className="badge brand font-black">${o.totalAmount.toFixed(2)}</span>
          </div>
          <ul className="space-y-1 mb-4">
            {o.items.map((i) => (
              <li key={i.id} className="text-sm font-bold text-gray-600">
                <span className="text-primary-orange mr-1">{i.quantity}×</span> {i.name}
                {i.extrasSelected.length > 0 && (
                  <span className="text-[10px] text-gray-400 block ml-5">+ {i.extrasSelected.map(e => e.name).join(', ')}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button 
              onClick={() => onAdvance(o.id)} 
              className="flex-1 btn btn-outline py-2 text-xs font-black uppercase tracking-widest hover:bg-primary-orange hover:text-white hover:border-primary-orange transition-all"
            >
              Avanzar
            </button>
            <button 
              onClick={() => {
                if(confirm('¿Estás seguro de cancelar este pedido?')) onCancel(o.id)
              }} 
              className="btn btn-outline py-2 px-3 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 hover:border-red-200 transition-all"
              title="Cancelar Pedido"
            >
              ×
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
