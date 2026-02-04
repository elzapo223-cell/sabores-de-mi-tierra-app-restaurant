import type { Category, Dish, ExtraOption } from '../types/domain'

const categories: Category[] = [
  { id: 'starters', name: 'Entrantes' },
  { id: 'mains', name: 'Principales' },
  { id: 'desserts', name: 'Postres' },
  { id: 'drinks', name: 'Bebidas' },
]

const extrasBase: ExtraOption[] = [
  { id: 'extra-cheese', name: 'Extra queso', priceDelta: 1.5 },
  { id: 'spicy', name: 'Picante', priceDelta: 0 },
  { id: 'gluten-free', name: 'Sin gluten', priceDelta: 0.5 },
]

const dishes: Dish[] = [
  {
    id: 'p-burger-special',
    name: 'Hamburguesa Especial',
    description: 'Carne premium, queso cheddar, tocino y papas',
    price: 120,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    available: true,
    extras: extrasBase,
  },
  {
    id: 'p-burger-double',
    name: 'Hamburguesa Doble Carne',
    description: 'Doble carne premium, doble queso cheddar y tocino',
    price: 165,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800',
    available: true,
    extras: extrasBase,
  },
  {
    id: 'p-salchipapa-family',
    name: 'Salchipapa Familiar',
    description: 'Megaporción para 4 personas con todas las carnes y extra queso',
    price: 280,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c17360?w=800',
    available: true,
    extras: extrasBase,
  },
  {
    id: 'p-tacos-pastor',
    name: 'Orden de Tacos al Pastor',
    description: '5 tacos con piña, cilantro y cebolla',
    price: 95,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=800',
    available: true,
  },
  {
    id: 'p-salchipapa-costena',
    name: 'Salchipapa La Costeña',
    description: 'Chorizo argentino, de ternera, pollo, maíz, doble queso costeño y tocineta (Punto y Coma, Valledupar)',
    price: 32,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1625938145744-e380515399b7?w=800',
    available: true,
    extras: extrasBase,
  },
  {
    id: 'p-salchipapa-salvaje',
    name: 'Salchipapa Salvaje - 48k (2P)',
    description: 'Para 2 personas: Chorizo de ternera, ranchera, long, pollo y maíz (Punto y Coma, Valledupar)',
    price: 48,
    categoryId: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800',
    available: true,
    extras: extrasBase,
  },
  {
    id: 'coke-330',
    name: 'Coca-Cola 330ml',
    price: 2.5,
    categoryId: 'drinks',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500',
    available: true,
  },
]

export const menuService = {
  getCategories(): Category[] {
    return categories
  },
  getDishes(): Dish[] {
    return dishes
  },
  getDishesByCategory(categoryId: string): Dish[] {
    return dishes.filter((d) => d.categoryId === categoryId)
  },
}
