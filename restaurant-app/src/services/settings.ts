import { supabase, isSupabaseConfigured, getCurrentUser } from '../lib/supabase'
import type { Database } from '../types/database'

type SettingsRow = Database['public']['Tables']['settings']['Row']

export const settingsService = {
  async getKitchenThresholds(): Promise<{ pending: number; preparing: number } | null> {
    if (!isSupabaseConfigured) return null
    const { data, error } = await supabase
      .from('settings')
      .select('pending_threshold_min,preparing_threshold_min')
      .eq('key', 'kitchen')
      .single()
    if (error && error.code === 'PGRST116') {
      return { pending: 15, preparing: 10 }
    }
    if (error || !data) return null
    return {
      pending: (data as any).pending_threshold_min ?? 15,
      preparing: (data as any).preparing_threshold_min ?? 10,
    }
  },
  async saveKitchenThresholds(pending: number, preparing: number): Promise<boolean> {
    if (!isSupabaseConfigured) return false
    let old: { pending?: number; preparing?: number } = {}
    const { data: current } = await supabase
      .from('settings')
      .select('pending_threshold_min,preparing_threshold_min')
      .eq('key', 'kitchen')
      .single()
    if (current) {
      old.pending = (current as any).pending_threshold_min
      old.preparing = (current as any).preparing_threshold_min
    }
    const { error } = await supabase
      .from('settings')
      .upsert({ key: 'kitchen', pending_threshold_min: pending, preparing_threshold_min: preparing })
    if (error) return false
    const user = await getCurrentUser()
    await supabase
      .from('settings_audit')
      .insert({
        key: 'kitchen',
        user_id: user?.id ?? null,
        old_pending_threshold_min: old.pending ?? null,
        old_preparing_threshold_min: old.preparing ?? null,
        new_pending_threshold_min: pending,
        new_preparing_threshold_min: preparing,
      })
    return true
  },
  async getAudit(limit = 20): Promise<Database['public']['Tables']['settings_audit']['Row'][]> {
    if (!isSupabaseConfigured) return []
    const { data, error } = await supabase
      .from('settings_audit')
      .select('*')
      .eq('key', 'kitchen')
      .order('updated_at', { ascending: false })
      .limit(limit)
    if (error || !data) return []
    return data as any
  },
}
