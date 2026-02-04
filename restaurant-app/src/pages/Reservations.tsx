import { useEffect, useState } from 'react'
import { reservationsService } from '../services/reservations'
import { tablesService } from '../services/tables'
import { isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'

type ReservationRow = Database['public']['Tables']['reservations']['Row']

import PageHeader from '../components/PageHeader'

export default function Reservations() {
  const [rows, setRows] = useState<ReservationRow[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    party_size: 2,
    date: '',
    time: '',
    table_number: 0,
  })
  const [availability, setAvailability] = useState<{ checked: boolean; available: boolean; suggestions: string[] }>({ checked: false, available: false, suggestions: [] })
  const [tables, setTables] = useState<Array<Database['public']['Tables']['tables']['Row']>>([])
  const [capacityOk, setCapacityOk] = useState<{ checked: boolean; ok: boolean; capacity?: number }>({ checked: false, ok: true })

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const list = await reservationsService.listToday()
      const ts = await tablesService.list()
      if (!mounted) return
      setRows(list)
      setTables(ts)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let mounted = true
    const check = async () => {
      if (!isSupabaseConfigured) return
      if (!form.date || !form.time || !form.table_number) {
        setAvailability({ checked: false, available: false, suggestions: [] })
        return
      }
      const ok = await reservationsService.checkAvailability({ date: form.date, time: form.time, table_number: form.table_number, party_size: form.party_size })
      const suggestions = ok.available ? [] : await reservationsService.suggestAlternatives({ date: form.date, time: form.time, table_number: form.table_number })
      if (!mounted) return
      setAvailability({ checked: true, available: ok.available, suggestions })
      setCapacityOk({ checked: true, ok: ok.capacityOk, capacity: ok.capacity })
    }
    check()
    return () => { mounted = false }
  }, [form.date, form.time, form.table_number])

  const submit = async () => {
    if (!isSupabaseConfigured) return
    const created = await reservationsService.create(form as any)
    if (created) {
      const list = await reservationsService.listToday()
      setRows(list)
      setForm({ customer_name: '', phone: '', party_size: 2, date: '', time: '', table_number: 0 })
      setAvailability({ checked: false, available: false, suggestions: [] })
    }
  }

  const setStatus = async (id: string, status: ReservationRow['status']) => {
    if (!isSupabaseConfigured) return
    const ok = await reservationsService.updateStatus(id, status)
    if (ok) {
      const list = await reservationsService.listToday()
      setRows(list)
    }
  }

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Gestión de Reservas" 
        subtitle="Administra el calendario de mesas y clientes"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-1 space-y-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-gray-900">Nueva Reserva</h3>
            <p className="text-sm text-gray-500 font-medium">Completa los datos del cliente y asigna una mesa</p>
          </div>

          <div className="card p-8 space-y-6">
            {!isSupabaseConfigured && (
              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-orange-700 uppercase tracking-wider">Modo demostración</p>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Nombre del Cliente</label>
                <input
                  placeholder="Ej: Juan Pérez"
                  value={form.customer_name}
                  onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))}
                  className="input"
                  disabled={!isSupabaseConfigured}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Teléfono</label>
                <input
                  placeholder="Ej: +54 9..."
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="input"
                  disabled={!isSupabaseConfigured}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Comensales</label>
                  <input
                    type="number"
                    min={1}
                    value={form.party_size}
                    onChange={(e) => setForm((f) => ({ ...f, party_size: Number(e.target.value) }))}
                    className="input"
                    disabled={!isSupabaseConfigured}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Mesa</label>
                  <select
                    value={form.table_number}
                    onChange={(e) => setForm((f) => ({ ...f, table_number: Number(e.target.value) }))}
                    className="select"
                    disabled={!isSupabaseConfigured}
                  >
                    <option value={0}>Seleccionar...</option>
                    {tables.map((t) => (
                      <option key={t.table_number} value={t.table_number}>Mesa {t.table_number} (Cap: {t.capacity})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Fecha</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="input"
                    disabled={!isSupabaseConfigured}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Hora</label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                    className="input"
                    disabled={!isSupabaseConfigured}
                  />
                </div>
              </div>
            </div>

            {availability.checked && (
              <div className={`p-4 rounded-xl flex flex-col gap-2 ${availability.available ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${availability.available ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-xs font-black uppercase tracking-widest">{availability.available ? 'Disponible' : 'Ocupada'}</span>
                </div>
                {!availability.available && availability.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {availability.suggestions.map((t) => (
                      <button
                        key={t}
                        className="px-2 py-1 bg-white rounded-lg text-[10px] font-black border border-red-100 hover:bg-red-100 transition-colors"
                        onClick={() => setForm((f) => ({ ...f, time: t }))}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              onClick={submit}
              className="w-full btn btn-primary py-4 shadow-lg font-black uppercase tracking-widest"
              disabled={!isSupabaseConfigured || (availability.checked && !availability.available) || (capacityOk.checked && !capacityOk.ok)}
            >
              Confirmar Reserva
            </button>
          </div>
        </div>

        <div className="xl:col-span-2 space-y-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-gray-900">Reservas de Hoy</h3>
            <p className="text-sm text-gray-500 font-medium">Seguimiento de llegadas y ocupación</p>
          </div>

          <div className="card overflow-hidden">
            {loading ? (
              <div className="p-8 space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-50 rounded-xl animate-pulse" />)}
              </div>
            ) : rows.length === 0 ? (
              <div className="text-center py-24 bg-gray-50/50">
                <p className="text-gray-400 font-bold">No hay reservas programadas para hoy.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {rows.map((r) => (
                  <div key={r.id} className="p-6 hover:bg-gray-50/50 transition-all group">
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex-1 flex items-center gap-6">
                        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex flex-col items-center justify-center border border-gray-200">
                          <span className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">Mesa</span>
                          <span className="text-2xl font-black text-gray-900 leading-none">{r.table_number ?? '-'}</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-lg font-black text-gray-900">{r.customer_name}</span>
                            <span className="badge brand !py-0.5">{r.party_size} pers.</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                            <span>📅 {r.date}</span>
                            <span>⏰ {r.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`badge ${r.status === 'confirmed' ? 'info' : 'gray'} font-black px-4`}>
                          {r.status.toUpperCase()}
                        </div>
                        <button
                          className="btn btn-secondary !py-2 !px-4 text-xs font-black uppercase tracking-widest"
                          onClick={() => setStatus(r.id, 'confirmed')}
                          disabled={!isSupabaseConfigured || r.status === 'confirmed'}
                        >
                          Confirmar
                        </button>
                        <button
                          className="btn btn-outline !py-2 !px-4 text-xs font-black uppercase tracking-widest text-red-600 hover:bg-red-50 hover:border-red-200"
                          onClick={() => setStatus(r.id, 'cancelled')}
                          disabled={!isSupabaseConfigured}
                        >
                          Anular
                        </button>
                      </div>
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
