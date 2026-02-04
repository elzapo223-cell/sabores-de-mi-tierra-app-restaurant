import type { Category, Dish } from '../types/domain'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { menuService } from './menu'

const mapRowToDish = (r: {
  id: string
  name: string
  description?: string
  price: number
  category_id: string
  image_url?: string
  is_active: boolean
}): Dish => ({
  id: r.id,
  name: r.name,
  description: r.description ?? undefined,
  price: r.price,
  categoryId: r.category_id,
  imageUrl: r.image_url ?? undefined,
  available: r.is_active,
})

export const productsService = {
  async getDishes(): Promise<Dish[]> {
    if (!isSupabaseConfigured) return menuService.getDishes()
    const { data, error } = await supabase.from('products').select('*').eq('is_active', true)
    if (error || !data) return menuService.getDishes()
    return data.map(mapRowToDish)
  },
  async getCategories(): Promise<Category[]> {
    if (!isSupabaseConfigured) return menuService.getCategories()
    const { data, error } = await supabase.from('products').select('category_id').eq('is_active', true)
    if (error || !data) return menuService.getCategories()
    const ids = Array.from(new Set(data.map((d: any) => d.category_id))).filter(Boolean)
    return ids.map((id: string) => ({ id, name: id }))
  },
  async getDishesByCategory(categoryId: string): Promise<Dish[]> {
    if (!isSupabaseConfigured) return menuService.getDishesByCategory(categoryId)
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category_id', categoryId)
      .eq('is_active', true)
    if (error || !data) return menuService.getDishesByCategory(categoryId)
    return data.map(mapRowToDish)
  },
}
