import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'

type ReservationRow = Database['public']['Tables']['reservations']['Row']
type ReservationInsert = Database['public']['Tables']['reservations']['Insert']

const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString().slice(0, 10)
}

export const reservationsService = {
  async listToday(): Promise<ReservationRow[]> {
    if (!isSupabaseConfigured) return []
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .gte('date', startOfToday())
      .order('date', { ascending: true })
      .order('time', { ascending: true })
    if (error || !data) return []
    return data as any
  },
  async checkAvailability(params: { date: string; time: string; table_number: number; party_size?: number; durationMinutes?: number }): Promise<{ available: boolean; capacityOk: boolean; capacity?: number }> {
    if (!isSupabaseConfigured) return { available: true }
    const duration = params.durationMinutes ?? 90
    const startMinutes = Number(params.time.split(':')[0]) * 60 + Number(params.time.split(':')[1])
    const endMinutes = startMinutes + duration
    const { data, error } = await supabase
      .from('reservations')
      .select('time,status,table_number')
      .eq('date', params.date)
      .eq('table_number', params.table_number)
    const { data: tableData } = await supabase
      .from('tables')
      .select('capacity')
      .eq('table_number', params.table_number)
      .single()
    const capacity = (tableData as any)?.capacity ?? null
    if (error || !data) return { available: true, capacityOk: capacity ? (params.party_size ?? 0) <= capacity : true, capacity: capacity ?? undefined }
    const conflict = (data as any[]).some((r) => {
      if (r.status === 'cancelled' || r.status === 'no_show') return false
      const rStart = Number(String(r.time).slice(0, 2)) * 60 + Number(String(r.time).slice(3, 5))
      const rEnd = rStart + duration
      return startMinutes < rEnd && rStart < endMinutes
    })
    const capacityOk = capacity ? (params.party_size ?? 0) <= capacity : true
    return { available: !conflict, capacityOk, capacity: capacity ?? undefined }
  },
  async suggestAlternatives(params: { date: string; time: string; table_number: number; stepMinutes?: number; count?: number }): Promise<string[]> {
    if (!isSupabaseConfigured) return []
    const step = params.stepMinutes ?? 30
    const count = params.count ?? 3
    const baseMinutes = Number(params.time.split(':')[0]) * 60 + Number(params.time.split(':')[1])
    const suggestions: string[] = []
    let offset = step
    while (suggestions.length < count && offset <= step * count * 2) {
      const tryMinutes = baseMinutes + offset
      const hh = String(Math.floor(tryMinutes / 60)).padStart(2, '0')
      const mm = String(tryMinutes % 60).padStart(2, '0')
      const tryTime = `${hh}:${mm}`
      const ok = await this.checkAvailability({ date: params.date, time: tryTime, table_number: params.table_number })
      if (ok.available) suggestions.push(tryTime)
      offset += step
    }
    return suggestions
  },
  async create(payload: Omit<ReservationInsert, 'id' | 'created_at' | 'updated_at' | 'status'>): Promise<ReservationRow | null> {
    if (!isSupabaseConfigured) return null
    const { data, error } = await supabase
      .from('reservations')
      .insert({ ...payload, status: 'pending' })
      .select()
      .single()
    if (error || !data) return null
    return data as any
  },
  async updateStatus(id: string, status: ReservationRow['status']): Promise<boolean> {
    if (!isSupabaseConfigured) return false
    const { error } = await supabase
      .from('reservations')
      .update({ status })
      .eq('id', id)
    return !error
  },
}
