import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { Database } from '../types/database'
import { auditService } from './audit'

const DEMO_PRODUCTS_KEY = 'vinapp_demo_products'
const DEMO_MOVEMENTS_KEY = 'vinapp_demo_movements'
const DEMO_RECIPES_KEY = 'vinapp_demo_recipes'
const DEMO_BATCHES_KEY = 'vinapp_demo_batches'

const INITIAL_RECIPES = [
  {
    dishId: 'p-burger-special',
    items: [
      { ingredientId: 'i-pan-brioche', quantity: 1 },
      { ingredientId: 'i-carne-res', quantity: 150 },
      { ingredientId: 'i-queso-cheddar', quantity: 2 },
      { ingredientId: 'i-tocino', quantity: 2 },
      { ingredientId: 'i-papa-francesa', quantity: 100 },
    ]
  },
  {
    dishId: 'p-salchipapa-costena',
    items: [
      { ingredientId: 'i-papa-francesa', quantity: 250 },
      { ingredientId: 'i-chorizo-argentino', quantity: 1 },
      { ingredientId: 'i-queso-costeno', quantity: 50 },
      { ingredientId: 'i-pollo-desmechado', quantity: 40 },
      { ingredientId: 'i-maiz-desgranado', quantity: 30 },
    ]
  }
]

const INITIAL_PRODUCTS = [
  { id: 'p-burger-special', name: 'Hamburguesa Especial', description: 'Carne premium, queso cheddar, tocino y papas', price: 120, category_id: 'Platos', unit: 'pieza', current_stock: 50, min_stock: 10, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', created_at: '', updated_at: '' },
  { id: 'p-burger-double', name: 'Hamburguesa Doble Carne', description: 'Doble carne premium, doble queso cheddar y tocino', price: 165, category_id: 'Platos', unit: 'pieza', current_stock: 30, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800', created_at: '', updated_at: '' },
  { id: 'p-tacos-pastor', name: 'Orden de Tacos al Pastor', description: '5 tacos con piña, cilantro y cebolla', price: 95, category_id: 'Platos', unit: 'orden', current_stock: 100, min_stock: 20, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800', created_at: '', updated_at: '' },
  { id: 'p-salchipapa-costena', name: 'Salchipapa La Costeña', description: 'Chorizo argentino, de ternera, pollo, maíz, doble queso costeño y tocineta (Punto y Coma, Valledupar)', price: 32, category_id: 'Platos', unit: 'pieza', current_stock: 40, min_stock: 10, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1625938145744-e380515399b7?w=800', created_at: '', updated_at: '' },
  { id: 'p-salchipapa-salvaje', name: 'Salchipapa Salvaje - 48k (2P)', description: 'Para 2 personas: Chorizo de ternera, ranchera, long, pollo y maíz (Punto y Coma, Valledupar)', price: 48, category_id: 'Platos', unit: 'pieza', current_stock: 30, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800', created_at: '', updated_at: '' },
  { id: 'p-salchipapa-family', name: 'Salchipapa Familiar', description: 'Megaporción para 4 personas con todas las carnes y extra queso', price: 280, category_id: 'Platos', unit: 'bandeja', current_stock: 20, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c17360?w=800', created_at: '', updated_at: '' },
  { id: 'i-pan-brioche', name: 'Pan Brioche', description: null, price: 15, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-carne-res', name: 'Carne de Res Ground', description: null, price: 45, category_id: 'Insumos', unit: 'gramo', current_stock: 10000, min_stock: 2000, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-queso-cheddar', name: 'Queso Cheddar', description: null, price: 12, category_id: 'Insumos', unit: 'rebanada', current_stock: 200, min_stock: 50, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-tocino', name: 'Tocino Ahumado', description: null, price: 25, category_id: 'Insumos', unit: 'tira', current_stock: 300, min_stock: 50, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-papa-francesa', name: 'Papa a la Francesa', description: null, price: 10, category_id: 'Insumos', unit: 'gramo', current_stock: 20000, min_stock: 5000, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-chorizo-argentino', name: 'Chorizo Argentino', description: null, price: 30, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-chorizo-ternera', name: 'Chorizo de Ternera', description: null, price: 28, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-salchicha-ranchera', name: 'Salchicha Ranchera', description: null, price: 15, category_id: 'Insumos', unit: 'pieza', current_stock: 200, min_stock: 40, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-salchicha-long', name: 'Salchicha Long', description: null, price: 18, category_id: 'Insumos', unit: 'pieza', current_stock: 150, min_stock: 30, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-queso-costeno', name: 'Queso Costeño', description: null, price: 15, category_id: 'Insumos', unit: 'gramo', current_stock: 5000, min_stock: 1000, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-maiz-desgranado', name: 'Maíz Desgranado', description: null, price: 8, category_id: 'Insumos', unit: 'gramo', current_stock: 3000, min_stock: 500, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-pollo-desmechado', name: 'Pollo Desmechado', description: null, price: 25, category_id: 'Insumos', unit: 'gramo', current_stock: 5000, min_stock: 1000, is_active: true, imageUrl: null, created_at: '', updated_at: '' },
  { id: 'i-lechuga', name: 'Lechuga Fresca', description: null, price: 5, category_id: 'Insumos', unit: 'gramo', current_stock: 2000, min_stock: 400, is_active: true, imageUrl: null, created_at: '', updated_at: '' }
]

const getDemoProducts = (): any[] => {
  const stored = localStorage.getItem(DEMO_PRODUCTS_KEY)
  if (!stored) {
    localStorage.setItem(DEMO_PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS))
    return INITIAL_PRODUCTS
  }
  return JSON.parse(stored)
}

const saveDemoProducts = (products: any[]) => {
  localStorage.setItem(DEMO_PRODUCTS_KEY, JSON.stringify(products))
}

const getDemoMovements = (): any[] => {
  const stored = localStorage.getItem(DEMO_MOVEMENTS_KEY)
  return stored ? JSON.parse(stored) : []
}

const saveDemoMovement = (m: any) => {
  const movements = getDemoMovements()
  localStorage.setItem(DEMO_MOVEMENTS_KEY, JSON.stringify([m, ...movements]))
}

export const inventoryService = {
  getRecipes(): any[] {
    const stored = localStorage.getItem(DEMO_RECIPES_KEY)
    if (!stored) {
      localStorage.setItem(DEMO_RECIPES_KEY, JSON.stringify(INITIAL_RECIPES))
      return INITIAL_RECIPES
    }
    return JSON.parse(stored)
  },

  async calculateDishCost(dishId: string): Promise<number> {
    const recipes = this.getRecipes()
    const recipe = recipes.find(r => r.dishId === dishId)
    if (!recipe) return 0

    const products = getDemoProducts()
    let totalCost = 0
    
    for (const item of recipe.items) {
      const ing = products.find(p => p.id === item.ingredientId)
      if (ing) {
        totalCost += (ing.price || 0) * item.quantity
      }
    }
    return totalCost
  },

  async decrementStockByRecipe(dishId: string, quantity: number) {
    const recipes = this.getRecipes()
    const recipe = recipes.find(r => r.dishId === dishId)
    
    if (!recipe) {
      // Si no hay receta, intentamos descontar el plato directamente (comportamiento anterior)
      return this.decrementStock(dishId, quantity)
    }

    for (const item of recipe.items) {
      await this.decrementStock(item.ingredientId, item.quantity * quantity)
    }
    return { ok: true }
  },

  async getStockAlerts(): Promise<any[]> {
    const products = getDemoProducts()
    return products.filter(p => (p.current_stock ?? 0) <= (p.min_stock ?? 0))
  },

  async recordMovement(productId: string, quantity: number, type: 'in' | 'out', reason?: string, lotNumber?: string) {
    const movement = {
      id: `m-${Date.now()}`,
      product_id: productId,
      quantity,
      type,
      reason,
      lot_number: lotNumber,
      created_at: new Date().toISOString()
    }

    if (!isSupabaseConfigured) {
      const movements = getDemoMovements()
      localStorage.setItem(DEMO_MOVEMENTS_KEY, JSON.stringify([movement, ...movements]))
      
      await auditService.log(
        'INVENTORY_MOVE', 
        `${type.toUpperCase()} de ${quantity} para ${productId} (${reason || 'N/A'}). Lote: ${lotNumber || 'N/A'}`
      )
      return { ok: true }
    }
    const { error } = await supabase
      .from('inventory_movements')
      .insert({ product_id: productId, quantity, type, reason, lot_number: lotNumber })
    if (error) return { ok: false, error }
    return { ok: true }
  },
  async decrementStock(productId: string, quantity: number, reason = 'sale') {
    if (!isSupabaseConfigured) {
      const products = getDemoProducts()
      const p = products.find(x => x.id === productId)
      const updated = products.map(p => {
        if (p.id === productId) {
          return { ...p, current_stock: Math.max(0, (p.current_stock ?? 0) - quantity) }
        }
        return p
      })
      saveDemoProducts(updated)
      
      // Alerta de stock mínimo automática
      if (p && ((p.current_stock ?? 0) - quantity) <= (p.min_stock ?? 0)) {
        await auditService.log('STOCK_ALERT', `Insumo ${p.name} alcanzó nivel crítico: ${(p.current_stock ?? 0) - quantity}`)
      }

      await this.recordMovement(productId, quantity, 'out', reason)
      return { ok: true }
    }
    const { data, error } = await supabase
      .from('products')
      .select('id, name, current_stock, min_stock')
      .eq('id', productId)
      .single()
    if (error || !data) return { ok: false, error: error ?? new Error('No product') }
    
    const next = Math.max(0, (data.current_stock ?? 0) - quantity)
    
    // Alerta de stock mínimo automática (Supabase)
    if (next <= (data.min_stock ?? 0)) {
      await auditService.log('STOCK_ALERT', `Insumo ${data.name} alcanzó nivel crítico: ${next}`)
    }

    const { error: updErr } = await supabase
      .from('products')
      .update({ current_stock: next })
      .eq('id', productId)
    if (updErr) return { ok: false, error: updErr }
    await this.recordMovement(productId, quantity, 'out', reason)
    return { ok: true }
  },
  async incrementStock(productId: string, quantity: number, reason?: string) {
    if (!isSupabaseConfigured) {
      const products = getDemoProducts()
      const updated = products.map(p => {
        if (p.id === productId) {
          return { ...p, current_stock: (p.current_stock ?? 0) + quantity }
        }
        return p
      })
      saveDemoProducts(updated)
      await this.recordMovement(productId, quantity, 'in', reason ?? 'restock')
      return { ok: true }
    }
    const { data, error } = await supabase
      .from('products')
      .select('current_stock')
      .eq('id', productId)
      .single()
    if (error || !data) return { ok: false, error: error ?? new Error('No product') }
    const next = (data.current_stock ?? 0) + quantity
    const { error: updErr } = await supabase
      .from('products')
      .update({ current_stock: next })
      .eq('id', productId)
    if (updErr) return { ok: false, error: updErr }
    await this.recordMovement(productId, quantity, 'in', reason ?? 'restock')
    return { ok: true }
  },
  async listProducts(): Promise<Database['public']['Tables']['products']['Row'][]> {
    if (!isSupabaseConfigured) {
      return getDemoProducts()
    }
    const { data, error } = await supabase
      .from('products')
      .select('id,name,unit,current_stock,min_stock,is_active,category_id')
      .order('name', { ascending: true })
    if (error || !data) return []
    return data as any
  },
  async listMovements(filters?: { product_id?: string; type?: 'in' | 'out'; from?: string; to?: string }): Promise<Database['public']['Tables']['inventory_movements']['Row'][]> {
    if (!isSupabaseConfigured) {
      let moves = getDemoMovements()
      if (filters?.product_id) moves = moves.filter(m => m.product_id === filters.product_id)
      if (filters?.type) moves = moves.filter(m => m.type === filters.type)
      return moves
    }
    let query = supabase.from('inventory_movements').select('id,product_id,type,quantity,reason,created_at').order('created_at', { ascending: false })
    if (filters?.product_id) query = query.eq('product_id', filters.product_id)
    if (filters?.type) query = query.eq('type', filters.type)
    if (filters?.from) query = query.gte('created_at', filters.from)
    if (filters?.to) query = query.lte('created_at', filters.to)
    const { data, error } = await query
    if (error || !data) return []
    return data as any
  },
}
