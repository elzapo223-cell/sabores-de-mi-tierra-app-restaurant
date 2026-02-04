export interface User {
  id: string;
  email: string;
  role: 'admin' | 'waiter' | 'customer';
  name: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  category_id: string;
  unit: string;
  current_stock: number;
  min_stock: number;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  display_order: number;
  created_at: string;
}

export interface Table {
  number: number;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  location?: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  table_number: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  total_amount: number;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  modifications?: string;
  created_at: string;
}

export interface Reservation {
  id: string;
  user_id: string;
  table_number: number;
  customer_name: string;
  customer_phone: string;
  reservation_date: string;
  reservation_time: string;
  guests_count: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  special_requests?: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  payment_method: 'cash' | 'card' | 'transfer' | 'digital_wallet';
  status: 'pending' | 'completed' | 'failed';
  transaction_id?: string;
  created_at: string;
}