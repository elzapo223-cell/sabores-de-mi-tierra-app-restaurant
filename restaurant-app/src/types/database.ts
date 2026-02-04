export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          role: 'admin' | 'waiter' | 'customer'
          name: string
          phone?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          role: 'admin' | 'waiter' | 'customer'
          name: string
          phone?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: 'admin' | 'waiter' | 'customer'
          name?: string
          phone?: string
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description?: string
          price: number
          category_id: string
          unit: string
          current_stock: number
          min_stock: number
          image_url?: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string
          price: number
          category_id: string
          unit: string
          current_stock?: number
          min_stock?: number
          image_url?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          price?: number
          category_id?: string
          unit?: string
          current_stock?: number
          min_stock?: number
          image_url?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string
          table_number: number
          status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          total_amount: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          table_number: number
          status?: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          total_amount?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          table_number?: number
          status?: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          total_amount?: number
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          name: string
          unit_price: number
          quantity: number
          extras: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          name: string
          unit_price: number
          quantity: number
          extras?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          name?: string
          unit_price?: number
          quantity?: number
          extras?: any
          created_at?: string
          updated_at?: string
        }
      }
      reservations: {
        Row: {
          id: string
          customer_name: string
          phone?: string
          party_size: number
          date: string
          time: string
          table_number?: number
          status: 'pending' | 'confirmed' | 'cancelled' | 'no_show'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          phone?: string
          party_size: number
          date: string
          time: string
          table_number?: number
          status?: 'pending' | 'confirmed' | 'cancelled' | 'no_show'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          customer_name?: string
          phone?: string
          party_size?: number
          date?: string
          time?: string
          table_number?: number
          status?: 'pending' | 'confirmed' | 'cancelled' | 'no_show'
          created_at?: string
          updated_at?: string
        }
      }
      inventory_movements: {
        Row: {
          id: string
          product_id: string
          type: 'in' | 'out'
          quantity: number
          reason?: string
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          type: 'in' | 'out'
          quantity: number
          reason?: string
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          type?: 'in' | 'out'
          quantity?: number
          reason?: string
          created_at?: string
        }
      }
      recipes: {
        Row: {
          id: string
          dish_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          dish_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          dish_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      recipe_items: {
        Row: {
          id: string
          recipe_id: string
          ingredient_id: string
          quantity: number
          unit: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          recipe_id: string
          ingredient_id: string
          quantity: number
          unit: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          recipe_id?: string
          ingredient_id?: string
          quantity?: number
          unit?: string
          created_at?: string
          updated_at?: string
        }
      }
      tables: {
        Row: {
          table_number: number
          capacity: number
          created_at: string
          updated_at: string
        }
        Insert: {
          table_number: number
          capacity: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          table_number?: number
          capacity?: number
          created_at?: string
          updated_at?: string
        }
      }
      settings: {
        Row: {
          key: string
          pending_threshold_min: number
          preparing_threshold_min: number
          updated_at: string
        }
        Insert: {
          key: string
          pending_threshold_min?: number
          preparing_threshold_min?: number
          updated_at?: string
        }
        Update: {
          key?: string
          pending_threshold_min?: number
          preparing_threshold_min?: number
          updated_at?: string
        }
      }
      settings_audit: {
        Row: {
          id: string
          key: string
          user_id?: string
          old_pending_threshold_min?: number
          old_preparing_threshold_min?: number
          new_pending_threshold_min: number
          new_preparing_threshold_min: number
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          user_id?: string
          old_pending_threshold_min?: number
          old_preparing_threshold_min?: number
          new_pending_threshold_min: number
          new_preparing_threshold_min: number
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          user_id?: string
          old_pending_threshold_min?: number
          old_preparing_threshold_min?: number
          new_pending_threshold_min?: number
          new_preparing_threshold_min?: number
          updated_at?: string
        }
      }
    }
  }
}
