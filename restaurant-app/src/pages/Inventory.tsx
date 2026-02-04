import { useEffect, useState } from 'react'
import { inventoryService } from '../services/inventory'
import { isSupabaseConfigured } from '../lib/supabase'
import { Link, useSearchParams } from 'react-router-dom'
import type { Database } from '../types/database'

type ProductRow = Database['public']['Tables']['products']['Row']

import PageHeader from '../components/PageHeader'

export default function Inventory() {
  const [products, setProducts] = useState<ProductRow[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [delta, setDelta] = useState<Record<string, number>>({})
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [searchParams] = useSearchParams()
  const lowOnly = searchParams.get('low') === '1'

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const list = await inventoryService.listProducts()
      if (!mounted) return
      setProducts(list)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  const applyChange = async (p: ProductRow, type: 'in' | 'out') => {
    const amount = Math.max(0, Math.floor(delta[p.id] ?? 0))
    if (amount === 0) return
    if (type === 'in') {
      const res = await inventoryService.incrementStock(p.id, amount)
      if (!res.ok) return
    } else {
      const res = await inventoryService.decrementStock(p.id, amount)
      if (!res.ok) return
    }
    const refreshed = await inventoryService.listProducts()
    setProducts(refreshed)
    setDelta((d) => ({ ...d, [p.id]: 0 }))
  }

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Control de Inventario" 
        subtitle="Monitorea y ajusta los niveles de stock de tus productos"
        right={
          <Link to="/inventory/movements" className="btn btn-secondary shadow-lg">
            Ver movimientos historicos
          </Link>
        }
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight">Lista de Insumos</h3>
          {!isSupabaseConfigured && (
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Modo demo - Sin persistencia</p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 hidden md:block">Filtrar:</label>
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="select sm:min-w-[200px]"
          >
            <option value="all">Todas las categorías</option>
            {Array.from(new Set(products.map((p) => p.category_id))).filter(Boolean).map((c) => (
              <option key={c} value={String(c)}>{String(c)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 bg-gray-50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50">
            <p className="text-gray-400 font-bold">Sin productos registrados.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4">Producto</th>
                  <th className="px-6 py-4">Unidad</th>
                  <th className="px-6 py-4 text-center">Stock</th>
                  <th className="px-6 py-4 text-center">Mínimo</th>
                  <th className="px-6 py-4">Ajuste Manual</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(activeCategory === 'all' ? products : products.filter((p) => p.category_id === activeCategory))
                  .filter((p) => !lowOnly || (p.current_stock ?? 0) <= (p.min_stock ?? 0))
                  .map((p) => {
                  const low = (p.current_stock ?? 0) <= (p.min_stock ?? 0)
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-black text-gray-900">{p.name}</span>
                          {!p.is_active && <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">(Inactivo)</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-500 uppercase text-xs">{p.unit}</td>
                      <td className="px-6 py-4 text-center">
                        <div className={`inline-flex items-center justify-center min-w-[40px] px-2 py-1 rounded-lg font-black ${low ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
                          {p.current_stock}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-black text-gray-400">{p.min_stock}</td>
                      <td className="px-6 py-4">
                        <div className="max-w-[100px]">
                          <input
                            type="number"
                            min={0}
                            value={delta[p.id] ?? 0}
                            onChange={(e) => setDelta((d) => ({ ...d, [p.id]: Number(e.target.value) }))}
                            className="input !py-1 text-center font-black"
                            disabled={!isSupabaseConfigured}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            className="btn btn-outline !py-1.5 !px-3 text-xs font-black uppercase text-green-600 hover:bg-green-50 hover:border-green-200"
                            onClick={() => applyChange(p, 'in')}
                            disabled={!isSupabaseConfigured}
                          >
                            Entrada
                          </button>
                          <button
                            className="btn btn-outline !py-1.5 !px-3 text-xs font-black uppercase text-red-600 hover:bg-red-50 hover:border-red-200"
                            onClick={() => applyChange(p, 'out')}
                            disabled={!isSupabaseConfigured}
                          >
                            Salida
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
