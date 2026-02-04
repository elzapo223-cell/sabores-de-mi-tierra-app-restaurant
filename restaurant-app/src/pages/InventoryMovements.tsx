import { useEffect, useMemo, useState } from 'react'
import { inventoryService } from '../services/inventory'
import { isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'

type MovementRow = Database['public']['Tables']['inventory_movements']['Row']
type ProductRow = Database['public']['Tables']['products']['Row']

export default function InventoryMovements() {
  const [rows, setRows] = useState<MovementRow[]>([])
  const [products, setProducts] = useState<ProductRow[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<{ product_id?: string; type?: 'in' | 'out'; from?: string; to?: string }>({})

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const ps = await inventoryService.listProducts()
      const ms = await inventoryService.listMovements()
      if (!mounted) return
      setProducts(ps)
      setRows(ms)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  const applyFilters = async () => {
    const ms = await inventoryService.listMovements(filters)
    setRows(ms)
  }

  const csv = useMemo(() => {
    const header = ['Fecha', 'Producto', 'Tipo', 'Cantidad', 'Motivo']
    const mapName = new Map(products.map((p) => [p.id, p.name]))
    const lines = rows.map((r) => [
      r.created_at,
      mapName.get(r.product_id) ?? r.product_id,
      r.type,
      String(r.quantity),
      r.reason ?? '',
    ])
    const all = [header, ...lines]
    return all.map((line) => line.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  }, [rows, products])

  const downloadCsv = () => {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'movimientos_inventario.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Movimientos de Inventario</h2>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <select
            value={filters.product_id ?? ''}
            onChange={(e) => setFilters((f) => ({ ...f, product_id: e.target.value || undefined }))}
            className="px-2 py-1 border rounded"
            disabled={!isSupabaseConfigured}
          >
            <option value="">Producto</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <select
            value={filters.type ?? ''}
            onChange={(e) => setFilters((f) => ({ ...f, type: (e.target.value || undefined) as any }))}
            className="px-2 py-1 border rounded"
            disabled={!isSupabaseConfigured}
          >
            <option value="">Tipo</option>
            <option value="in">Entrada</option>
            <option value="out">Salida</option>
          </select>
          <input
            type="date"
            value={filters.from ?? ''}
            onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value ? new Date(e.target.value).toISOString() : undefined }))}
            className="px-2 py-1 border rounded"
            disabled={!isSupabaseConfigured}
          />
          <input
            type="date"
            value={filters.to ?? ''}
            onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value ? new Date(e.target.value).toISOString() : undefined }))}
            className="px-2 py-1 border rounded"
            disabled={!isSupabaseConfigured}
          />
          <div className="flex gap-2">
            <button
              className="btn-primary disabled:opacity-50"
              onClick={applyFilters}
              disabled={!isSupabaseConfigured}
            >
              Filtrar
            </button>
            <button
              className="px-3 py-1 rounded border"
              onClick={downloadCsv}
              disabled={rows.length === 0}
            >
              Exportar CSV
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <p className="text-gray-600">Sin movimientos.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2 pr-4">Fecha</th>
                  <th className="py-2 pr-4">Producto</th>
                  <th className="py-2 pr-4">Tipo</th>
                  <th className="py-2 pr-4">Cantidad</th>
                  <th className="py-2 pr-4">Motivo</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const p = products.find((x) => x.id === r.product_id)
                  return (
                    <tr key={r.id} className="border-b">
                      <td className="py-2 pr-4">{new Date(r.created_at).toLocaleString()}</td>
                      <td className="py-2 pr-4">{p?.name ?? r.product_id}</td>
                      <td className="py-2 pr-4">{r.type === 'in' ? 'Entrada' : 'Salida'}</td>
                      <td className="py-2 pr-4">{r.quantity}</td>
                      <td className="py-2 pr-4">{r.reason ?? ''}</td>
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
