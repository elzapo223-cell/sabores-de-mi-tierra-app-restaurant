import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'
import type { User } from '@supabase/supabase-js'

type UserRow = Database['public']['Tables']['users']['Row']

export const usersService = {
  async get(current: User | null): Promise<UserRow | null> {
    if (!isSupabaseConfigured || !current) return null
    const { data } = await supabase.from('users').select('*').eq('id', current.id).single()
    return (data as any) ?? null
  },
  async ensure(current: User | null): Promise<UserRow | null> {
    if (!isSupabaseConfigured || !current) return null
    const existing = await this.get(current)
    if (existing) return existing
    const payload = { id: current.id, email: current.email ?? '', role: 'admin', name: current.user_metadata?.name ?? current.email ?? '' }
    const { data, error } = await supabase.from('users').insert(payload).select().single()
    if (error || !data) return null
    return data as any
  },
  async setRole(current: User | null, role: 'admin' | 'waiter' | 'customer'): Promise<boolean> {
    if (!isSupabaseConfigured || !current) return false
    const { error } = await supabase.from('users').update({ role }).eq('id', current.id)
    return !error
  },
}
