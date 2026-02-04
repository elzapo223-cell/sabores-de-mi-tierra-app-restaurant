export type Category = {
  id: string
  name: string
}

export type ExtraOption = {
  id: string
  name: string
  priceDelta: number
}

export type Dish = {
  id: string
  name: string
  description?: string
  price: number
  cost?: number // Costo de producción calculado
  categoryId: string
  imageUrl?: string
  available: boolean
  extras?: ExtraOption[]
  preparationTime?: number // Tiempo estimado en minutos
}

export type Ingredient = {
  id: string
  name: string
  unit: string
  currentStock: number
  minStock: number
  costPerUnit: number
  category?: string
}

export type RecipeItem = {
  ingredientId: string
  quantity: number
}

export type Recipe = {
  dishId: string
  items: RecipeItem[]
}

export interface CartItem {
  id: string
  dishId: string
  name: string
  unitPrice: number
  quantity: number
  extrasSelected: ExtraOption[]
  customization?: string // Campo de texto libre para personalizaciones
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled' | 'on_route'

export type DeliveryStatus = 'pending' | 'assigned' | 'on_route' | 'delivered' | 'failed' | 'returned'

export type DeliveryDetails = {
  address: string
  district?: string
  reference?: string
  contactName: string
  contactPhone: string
  deliveryWindow?: string
  eta?: string
}

export type Courier = {
  id: string
  name: string
  vehicle: string
  plate?: string
  phone: string
  active: boolean
}

export type DeliveryJob = {
  orderId: string
  courierId?: string
  status: DeliveryStatus
  assignedAt?: string
  startedAt?: string
  deliveredAt?: string
  failReason?: string
}

export type KitchenTimer = {
  id: string
  label: string
  startTime: string
  duration: number // en minutos
  status: 'running' | 'paused' | 'finished'
}

export interface Order {
  id: string
  items: CartItem[]
  totalAmount: number
  status: OrderStatus
  tableNumber?: number
  deliveryDetails?: DeliveryDetails
  channel: 'internal' | 'web'
  type: 'dine_in' | 'delivery'
  createdAt: string
  timers?: KitchenTimer[]
  chefNote?: string
}

export type AuditLog = {
  id: string
  userId: string
  action: string
  details: string
  timestamp: string
}

export type Batch = {
  id: string
  ingredientId: string
  lotNumber: string
  expiryDate: string
  receivedDate: string
  quantity: number
  supplier: string
}

export type WeeklyMenuPlan = {
  id: string
  weekNumber: number
  year: number
  dailySpecials: Record<number, string[]> // 0-6 (Sun-Sat) mapped to Dish IDs
}
