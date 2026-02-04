import { supabase, isSupabaseConfigured } from '../lib/supabase'

export const seedService = {
  async seedTables() {
    if (!isSupabaseConfigured) return { ok: false, error: new Error('Supabase no configurado') }
    const tables = [
      { table_number: 1, capacity: 2 },
      { table_number: 2, capacity: 4 },
      { table_number: 3, capacity: 6 },
      { table_number: 4, capacity: 4 },
      { table_number: 5, capacity: 2 },
      { table_number: 6, capacity: 4 },
      { table_number: 7, capacity: 8 },
      { table_number: 8, capacity: 4 },
    ]
    const { error } = await supabase.from('tables').upsert(tables)
    if (error) return { ok: false, error }
    return { ok: true }
  },
  async seedProducts() {
    if (!isSupabaseConfigured) return { ok: false, error: new Error('Supabase no configurado') }
    const products = [
      // Platos Terminados
      { id: 'p-burger-special', name: 'Hamburguesa Especial', description: 'Carne premium, queso cheddar, tocino y papas', price: 120, category_id: 'Platos', unit: 'pieza', current_stock: 50, min_stock: 10, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800' },
      { id: 'p-tacos-pastor', name: 'Orden de Tacos al Pastor', description: '5 tacos con piña, cilantro y cebolla', price: 95, category_id: 'Platos', unit: 'orden', current_stock: 100, min_stock: 20, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800' },
      { id: 'p-salchipapa-costena', name: 'Salchipapa La Costeña', description: 'Chorizo argentino, de ternera, pollo, maíz, doble queso costeño y tocineta (Punto y Coma, Valledupar)', price: 32, category_id: 'Platos', unit: 'pieza', current_stock: 40, min_stock: 10, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1625938145744-e380515399b7?w=800' },
      { id: 'p-salchipapa-salvaje', name: 'Salchipapa Salvaje - 48k (2P)', description: 'Para 2 personas: Chorizo de ternera, ranchera, long, pollo y maíz (Punto y Coma, Valledupar)', price: 48, category_id: 'Platos', unit: 'pieza', current_stock: 30, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800' },
      { id: 'p-burger-double', name: 'Hamburguesa Doble Carne', description: 'Doble carne premium, doble queso cheddar y tocino', price: 165, category_id: 'Platos', unit: 'pieza', current_stock: 30, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800' },
      { id: 'p-salchipapa-family', name: 'Salchipapa Familiar', description: 'Megaporción para 4 personas con todas las carnes y extra queso', price: 280, category_id: 'Platos', unit: 'bandeja', current_stock: 20, min_stock: 5, is_active: true, imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c17360?w=800' },
      
      // Insumos / Ingredientes
      { id: 'i-pan-brioche', name: 'Pan Brioche', price: 15, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true },
      { id: 'i-carne-res', name: 'Carne de Res Ground', price: 45, category_id: 'Insumos', unit: 'gramo', current_stock: 10000, min_stock: 2000, is_active: true },
      { id: 'i-queso-cheddar', name: 'Queso Cheddar', price: 12, category_id: 'Insumos', unit: 'rebanada', current_stock: 200, min_stock: 50, is_active: true },
      { id: 'i-tocino', name: 'Tocino Ahumado', price: 25, category_id: 'Insumos', unit: 'tira', current_stock: 300, min_stock: 50, is_active: true },
      { id: 'i-tortilla', name: 'Tortilla de Maíz', price: 1, category_id: 'Insumos', unit: 'pieza', current_stock: 1000, min_stock: 200, is_active: true },
      { id: 'i-carne-pastor', name: 'Carne al Pastor', price: 35, category_id: 'Insumos', unit: 'gramo', current_stock: 5000, min_stock: 1000, is_active: true },
      { id: 'i-papa-francesa', name: 'Papa a la Francesa', price: 10, category_id: 'Insumos', unit: 'gramo', current_stock: 20000, min_stock: 5000, is_active: true },
      { id: 'i-chorizo-argentino', name: 'Chorizo Argentino', price: 30, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true },
      { id: 'i-chorizo-ternera', name: 'Chorizo de Ternera', price: 28, category_id: 'Insumos', unit: 'pieza', current_stock: 100, min_stock: 20, is_active: true },
      { id: 'i-salchicha-ranchera', name: 'Salchicha Ranchera', price: 15, category_id: 'Insumos', unit: 'pieza', current_stock: 200, min_stock: 40, is_active: true },
      { id: 'i-salchicha-long', name: 'Salchicha Long', price: 18, category_id: 'Insumos', unit: 'pieza', current_stock: 150, min_stock: 30, is_active: true },
      { id: 'i-queso-costeno', name: 'Queso Costeño', price: 15, category_id: 'Insumos', unit: 'gramo', current_stock: 5000, min_stock: 1000, is_active: true },
      { id: 'i-maiz-desgranado', name: 'Maíz Desgranado', price: 8, category_id: 'Insumos', unit: 'gramo', current_stock: 3000, min_stock: 500, is_active: true },
      { id: 'i-pollo-desmechado', name: 'Pollo Desmechado', price: 25, category_id: 'Insumos', unit: 'gramo', current_stock: 5000, min_stock: 1000, is_active: true },
      { id: 'i-lechuga', name: 'Lechuga Fresca', price: 5, category_id: 'Insumos', unit: 'gramo', current_stock: 2000, min_stock: 400, is_active: true }
    ]
    const { error } = await supabase.from('products').upsert(products)
    if (error) return { ok: false, error }
    return { ok: true }
  },
  async seedRecipes() {
    if (!isSupabaseConfigured) return { ok: false, error: new Error('Supabase no configurado') }
    
    // Recetas
    const recipes = [
      { dish_id: 'p-burger-special' },
      { dish_id: 'p-tacos-pastor' },
      { dish_id: 'p-burger-double' },
      { dish_id: 'p-salchipapa-family' },
      { dish_id: 'p-salchipapa-costena' },
      { dish_id: 'p-salchipapa-salvaje' }
    ]
    
    const { data: insertedRecipes, error: rErr } = await supabase
      .from('recipes')
      .upsert(recipes)
      .select()
    
    if (rErr || !insertedRecipes) return { ok: false, error: rErr }

    const items = []
    
    // Items para Hamburguesa Especial
    const rBurger = insertedRecipes.find(r => r.dish_id === 'p-burger-special')
    if (rBurger) {
      items.push(
        { recipe_id: rBurger.id, ingredient_id: 'i-pan-brioche', quantity: 1, unit: 'pieza' },
        { recipe_id: rBurger.id, ingredient_id: 'i-carne-res', quantity: 180, unit: 'gramo' },
        { recipe_id: rBurger.id, ingredient_id: 'i-queso-cheddar', quantity: 2, unit: 'rebanada' },
        { recipe_id: rBurger.id, ingredient_id: 'i-tocino', quantity: 3, unit: 'tira' }
      )
    }

    // Items para Tacos al Pastor
    const rTacos = insertedRecipes.find(r => r.dish_id === 'p-tacos-pastor')
    if (rTacos) {
      items.push(
        { recipe_id: rTacos.id, ingredient_id: 'i-tortilla', quantity: 5, unit: 'pieza' },
        { recipe_id: rTacos.id, ingredient_id: 'i-carne-pastor', quantity: 150, unit: 'gramo' }
      )
    }

    // Items para Hamburguesa Doble Carne
    const rBurgerDouble = insertedRecipes.find(r => r.dish_id === 'p-burger-double')
    if (rBurgerDouble) {
      items.push(
        { recipe_id: rBurgerDouble.id, ingredient_id: 'i-pan-brioche', quantity: 1, unit: 'pieza' },
        { recipe_id: rBurgerDouble.id, ingredient_id: 'i-carne-res', quantity: 360, unit: 'gramo' }, // Doble carne
        { recipe_id: rBurgerDouble.id, ingredient_id: 'i-queso-cheddar', quantity: 4, unit: 'rebanada' }, // Doble queso
        { recipe_id: rBurgerDouble.id, ingredient_id: 'i-tocino', quantity: 4, unit: 'tira' }
      )
    }

    // Items para Salchipapa Familiar
    const rSalchiFamily = insertedRecipes.find(r => r.dish_id === 'p-salchipapa-family')
    if (rSalchiFamily) {
      items.push(
        { recipe_id: rSalchiFamily.id, ingredient_id: 'i-carne-res', quantity: 300, unit: 'gramo' },
        { recipe_id: rSalchiFamily.id, ingredient_id: 'i-carne-pastor', quantity: 300, unit: 'gramo' },
        { recipe_id: rSalchiFamily.id, ingredient_id: 'i-queso-cheddar', quantity: 10, unit: 'rebanada' }
      )
    }

    // Items para Salchipapa La Costeña
    const rSalchiCostena = insertedRecipes.find(r => r.dish_id === 'p-salchipapa-costena')
    if (rSalchiCostena) {
      items.push(
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-papa-francesa', quantity: 200, unit: 'gramo' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-chorizo-argentino', quantity: 1, unit: 'pieza' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-chorizo-ternera', quantity: 1, unit: 'pieza' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-pollo-desmechado', quantity: 100, unit: 'gramo' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-maiz-desgranado', quantity: 50, unit: 'gramo' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-queso-costeno', quantity: 60, unit: 'gramo' },
        { recipe_id: rSalchiCostena.id, ingredient_id: 'i-tocino', quantity: 3, unit: 'tira' }
      )
    }

    // Items para Salchipapa Salvaje
    const rSalchiSalvaje = insertedRecipes.find(r => r.dish_id === 'p-salchipapa-salvaje')
    if (rSalchiSalvaje) {
      items.push(
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-papa-francesa', quantity: 300, unit: 'gramo' },
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-chorizo-ternera', quantity: 1, unit: 'pieza' },
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-salchicha-ranchera', quantity: 2, unit: 'pieza' },
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-salchicha-long', quantity: 1, unit: 'pieza' },
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-pollo-desmechado', quantity: 150, unit: 'gramo' },
        { recipe_id: rSalchiSalvaje.id, ingredient_id: 'i-maiz-desgranado', quantity: 80, unit: 'gramo' }
      )
    }

    const { error: itemsErr } = await supabase.from('recipe_items').upsert(items)
    if (itemsErr) return { ok: false, error: itemsErr }
    
    return { ok: true }
  },
  async runAll() {
    const t = await this.seedTables()
    if (!t.ok) return t
    const p = await this.seedProducts()
    if (!p.ok) return p
    const r = await this.seedRecipes()
    if (!r.ok) return r
    return { ok: true }
  },
  async seedOrdersAndReservations() {
    if (!isSupabaseConfigured) return { ok: false, error: new Error('Supabase no configurado') }
    const orders = [
      { table_number: 1, status: 'delivered', created_at: new Date().toISOString() },
      { table_number: 2, status: 'preparing', created_at: new Date(Date.now() - 86400000).toISOString() },
      { table_number: 3, status: 'pending', created_at: new Date(Date.now() - 2 * 86400000).toISOString() },
    ]
    const { data: insertedOrders, error: oErr } = await supabase
      .from('orders')
      .insert(orders.map((o) => ({ ...o, total_amount: 0, user_id: 'seed' })))
      .select()
    if (oErr || !insertedOrders) return { ok: false, error: oErr }
    const itemsPayload: any[] = []
    for (const o of insertedOrders as any[]) {
      itemsPayload.push({ order_id: o.id, product_id: 'p-burger', name: 'Hamburguesa', unit_price: 60, quantity: 2 })
      itemsPayload.push({ order_id: o.id, product_id: 'p-pizza', name: 'Pizza Margarita', unit_price: 80, quantity: 1 })
    }
    const { data: items, error: iErr } = await supabase.from('order_items').insert(itemsPayload).select()
    if (iErr || !items) return { ok: false, error: iErr }
    for (const o of insertedOrders as any[]) {
      const its = (items as any[]).filter((it) => it.order_id === o.id)
      const total = its.reduce((sum, it) => sum + it.unit_price * it.quantity, 0)
      await supabase.from('orders').update({ total_amount: total }).eq('id', o.id)
    }
    const today = new Date()
    const reservations = [
      { customer_name: 'Ana', phone: '555', party_size: 2, date: today.toISOString().slice(0, 10), time: '13:00', table_number: 1, status: 'confirmed' },
      { customer_name: 'Luis', phone: '555', party_size: 4, date: new Date(Date.now() - 86400000).toISOString().slice(0, 10), time: '19:30', table_number: 2, status: 'confirmed' },
      { customer_name: 'Eva', phone: '555', party_size: 6, date: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10), time: '20:00', table_number: 3, status: 'cancelled' },
    ]
    const { error: rsvErr } = await supabase.from('reservations').insert(reservations)
    if (rsvErr) return { ok: false, error: rsvErr }
    return { ok: true }
  },
}
