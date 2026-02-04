import { useEffect, useState } from 'react'
import { tablesService } from '../services/tables'
import { seedService } from '../services/seed'
import { usersService } from '../services/users'
import { getCurrentUser } from '../lib/supabase'
import { isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'
import { settingsService } from '../services/settings'

type TableRow = Database['public']['Tables']['tables']['Row']

import PageHeader from '../components/PageHeader'

export default function Settings() {
  const [tables, setTables] = useState<TableRow[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ table_number: 1, capacity: 2 })
  const [role, setRole] = useState<'admin' | 'waiter' | 'customer'>('admin')
  const [thresholds, setThresholds] = useState<{ pending: number; preparing: number }>({ pending: 15, preparing: 10 })
  const [audit, setAudit] = useState<Database['public']['Tables']['settings_audit']['Row'][]>([])

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const list = await tablesService.list()
      const current = await getCurrentUser()
      if (current) {
        const u = await usersService.ensure(current)
        if (u?.role) setRole(u.role as any)
      }
      const s = await settingsService.getKitchenThresholds()
      if (s) setThresholds({ pending: s.pending, preparing: s.preparing })
      else {
        const p = Number(localStorage.getItem('kitchen_pending_threshold') ?? '15') || 15
        const r = Number(localStorage.getItem('kitchen_preparing_threshold') ?? '10') || 10
        setThresholds({ pending: p, preparing: r })
      }
      if (!mounted) return
      setTables(list)
      const a = await settingsService.getAudit(20)
      setAudit(a)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  const save = async () => {
    if (!isSupabaseConfigured) return
    const ok = await tablesService.upsert(form.table_number, form.capacity)
    if (ok) {
      const list = await tablesService.list()
      setTables(list)
      setForm({ table_number: 1, capacity: 2 })
    }
  }

  const remove = async (table_number: number) => {
    if (!isSupabaseConfigured) return
    const ok = await tablesService.remove(table_number)
    if (ok) {
      const list = await tablesService.list()
      setTables(list)
    }
  }

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Configuración del Sistema" 
        subtitle="Administra los parámetros globales y la estructura física de tu local"
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-gray-900">Umbrales de Cocina</h3>
            <p className="text-sm text-gray-500 font-medium">Define el tiempo máximo para considerar una orden como retrasada</p>
          </div>

          <div className="card p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Tiempo Pendiente (min)</label>
                <input
                  type="number"
                  min={1}
                  value={thresholds.pending}
                  onChange={(e) => setThresholds((t) => ({ ...t, pending: Number(e.target.value) }))}
                  className="input !py-3 font-black text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Tiempo Preparación (min)</label>
                <input
                  type="number"
                  min={1}
                  value={thresholds.preparing}
                  onChange={(e) => setThresholds((t) => ({ ...t, preparing: Number(e.target.value) }))}
                  className="input !py-3 font-black text-lg"
                />
              </div>
            </div>
            
            <button
              className="w-full btn btn-primary py-4 shadow-lg font-black uppercase tracking-widest"
              onClick={async () => {
                localStorage.setItem('kitchen_pending_threshold', String(thresholds.pending))
                localStorage.setItem('kitchen_preparing_threshold', String(thresholds.preparing))
                await settingsService.saveKitchenThresholds(thresholds.pending, thresholds.preparing)
              }}
            >
              Guardar Umbrales
            </button>

            <div className="mt-12 space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-gray-400">Historial de Auditoría</h4>
              <div className="card overflow-hidden border-gray-100">
                <table className="table w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3">Fecha</th>
                      <th className="px-4 py-3 text-center">Pend.</th>
                      <th className="px-4 py-3 text-center">Prep.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {audit.map((r) => (
                      <tr key={r.id}>
                        <td className="px-4 py-3 text-xs font-bold text-gray-500">{new Date(r.updated_at).toLocaleString()}</td>
                        <td className="px-4 py-3 text-center font-black text-primary-orange">{r.new_pending_threshold_min}m</td>
                        <td className="px-4 py-3 text-center font-black text-blue-500">{r.new_preparing_threshold_min}m</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-black text-gray-900">Distribución de Mesas</h3>
              <p className="text-sm text-gray-500 font-medium">Gestiona la capacidad y el número de mesas</p>
            </div>
            <button
              className="btn btn-outline !py-2 !px-4 text-xs font-black uppercase tracking-widest"
              onClick={async () => {
                if (!isSupabaseConfigured) return
                const res = await seedService.runAll()
                if (res.ok) {
                  const list = await tablesService.list()
                  setTables(list)
                }
              }}
              disabled={!isSupabaseConfigured}
            >
              Cargar Demo
            </button>
          </div>

          <div className="card p-8">
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Número</label>
                <input
                  type="number"
                  min={1}
                  value={form.table_number}
                  onChange={(e) => setForm((f) => ({ ...f, table_number: Number(e.target.value) }))}
                  className="input !py-3 font-black text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Capacidad</label>
                <input
                  type="number"
                  min={1}
                  value={form.capacity}
                  onChange={(e) => setForm((f) => ({ ...f, capacity: Number(e.target.value) }))}
                  className="input !py-3 font-black text-lg"
                />
              </div>
            </div>
            <button
              className="w-full btn btn-secondary py-4 shadow-lg font-black uppercase tracking-widest"
              onClick={save}
              disabled={!isSupabaseConfigured}
            >
              Registrar Mesa
            </button>

            <div className="mt-12 space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-gray-400">Mesas Activas</h4>
              <ul className="divide-y divide-slate-100">
                {tables.map((t) => (
                  <li key={t.table_number} className="py-4 flex items-center justify-between hover:bg-slate-50 transition-colors px-4 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-black text-sm">
                        {t.table_number}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Mesa {t.table_number}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t.capacity} comensales</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => remove(t.table_number)}
                      className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:bg-red-50 px-4 py-2 rounded-lg transition-all"
                    >
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
