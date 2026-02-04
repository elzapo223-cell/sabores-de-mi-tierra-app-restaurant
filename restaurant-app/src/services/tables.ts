import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'

type TableRow = Database['public']['Tables']['tables']['Row']

export const tablesService = {
  async list(): Promise<TableRow[]> {
    if (!isSupabaseConfigured) {
      return Array.from({ length: 8 }, (_, i) => ({
        table_number: i + 1,
        capacity: i % 2 === 0 ? 4 : 2,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }))
    }
    const { data, error } = await supabase
      .from('tables')
      .select('*')
      .order('table_number', { ascending: true })
    if (error || !data) return []
    return data as any
  },
  async getCapacity(table_number: number): Promise<number | null> {
    if (!isSupabaseConfigured) return table_number % 2 === 0 ? 2 : 4
    const { data, error } = await supabase
      .from('tables')
      .select('capacity')
      .eq('table_number', table_number)
      .single()
    if (error || !data) return null
    return (data as any).capacity ?? null
  },
  async upsert(table_number: number, capacity: number): Promise<boolean> {
    if (!isSupabaseConfigured) return false
    const { error } = await supabase
      .from('tables')
      .upsert({ table_number, capacity })
    return !error
  },
  async remove(table_number: number): Promise<boolean> {
    if (!isSupabaseConfigured) return false
    const { error } = await supabase
      .from('tables')
      .delete()
      .eq('table_number', table_number)
    return !error
  },
}
