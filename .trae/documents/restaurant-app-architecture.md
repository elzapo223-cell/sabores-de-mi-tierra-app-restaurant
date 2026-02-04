## 1. Architecture design

```mermaid
graph TD
    A[User Browser/Mobile] --> B[React Frontend Application]
    B --> C[Supabase Client SDK]
    C --> D[Supabase Auth Service]
    C --> E[Supabase Database]
    C --> F[Supabase Storage]
    B --> G[Payment Gateway API]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "Backend Layer (Supabase)"
        D
        E
        F
    end
    
    subgraph "External Services"
        G
        H[Email/SMS Service]
    end
```

## 2. Technology Description

- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (BaaS)
- Database: PostgreSQL (via Supabase)
- Authentication: Supabase Auth
- Storage: Supabase Storage (para imágenes de productos)
- Payment Integration: Stripe API
- Real-time: Supabase Realtime (para actualizaciones de pedidos)

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Dashboard principal con métricas del restaurante |
| /login | Página de autenticación para usuarios del sistema |
| /menu | Gestión del menú de productos y categorías |
| /orders | Gestión de pedidos y estados de preparación |
| /inventory | Control de inventario y stock de productos |
| /reservations | Sistema de reservas con calendario interactivo |
| /payments | Procesamiento de pagos y gestión de comprobantes |
| /reports | Reportes y análisis de ventas, productos y rendimiento |
| /settings | Configuración del restaurante y gestión de usuarios |

## 4. API definitions

### 4.1 Authentication API

```
POST /auth/v1/token
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| email | string | true | Correo electrónico del usuario |
| password | string | true | Contraseña del usuario |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| access_token | string | JWT token para autenticación |
| refresh_token | string | Token para renovar sesión |
| user | object | Datos del usuario autenticado |

### 4.2 Orders API

```
GET /rest/v1/orders
POST /rest/v1/orders
PATCH /rest/v1/orders?id=eq.{id}
```

Request (POST):
```json
{
  "table_number": 5,
  "items": [
    {
      "product_id": "uuid",
      "quantity": 2,
      "modifications": "Sin cebolla",
      "unit_price": 12.50
    }
  ],
  "total_amount": 25.00,
  "status": "pending"
}
```

### 4.3 Inventory API

```
GET /rest/v1/inventory
PATCH /rest/v1/inventory?id=eq.{id}
```

Request (PATCH - actualizar stock):
```json
{
  "current_stock": 45,
  "last_updated": "2024-01-26T10:30:00Z"
}
```

### 4.4 Reservations API

```
POST /rest/v1/reservations
```

Request:
```json
{
  "customer_name": "Juan Pérez",
  "customer_phone": "+1234567890",
  "reservation_date": "2024-01-27",
  "reservation_time": "19:30",
  "guests_count": 4,
  "table_number": 8,
  "special_requests": "Mesa junto a ventana"
}
```

## 5. Server architecture diagram

```mermaid
graph TD
    A[Client / Frontend] --> B[API Gateway]
    B --> C[Auth Service]
    B --> D[Order Service]
    B --> E[Inventory Service]
    B --> F[Reservation Service]
    B --> G[Payment Service]
    
    C --> H[(User Database)]
    D --> I[(Orders Database)]
    E --> J[(Inventory Database)]
    F --> K[(Reservations Database)]
    G --> L[External Payment Gateway]
    
    subgraph "Supabase Services"
        C
        H
        I
        J
        K
    end
    
    subgraph "Application Layer"
        D
        E
        F
        G
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    USERS ||--o{ ORDERS : creates
    USERS ||--o{ RESERVATIONS : books
    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
    PRODUCTS }o--|| CATEGORIES : belongs_to
    TABLES ||--o{ ORDERS : serves
    TABLES ||--o{ RESERVATIONS : reserved_for
    ORDERS ||--|| PAYMENTS : has
    
    USERS {
        uuid id PK
        string email UK
        string role
        string name
        string phone
        timestamp created_at
    }
    
    PRODUCTS {
        uuid id PK
        string name
        text description
        decimal price
        uuid category_id FK
        string unit
        int current_stock
        int min_stock
        string image_url
        boolean is_active
    }
    
    CATEGORIES {
        uuid id PK
        string name
        string description
        int display_order
    }
    
    ORDERS {
        uuid id PK
        uuid user_id FK
        int table_number FK
        string status
        decimal total_amount
        timestamp created_at
        timestamp updated_at
    }
    
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        int quantity
        decimal unit_price
        string modifications
    }
    
    TABLES {
        int number PK
        int capacity
        string status
        string location
    }
    
    RESERVATIONS {
        uuid id PK
        uuid user_id FK
        int table_number FK
        string customer_name
        string customer_phone
        date reservation_date
        time reservation_time
        int guests_count
        string status
        text special_requests
    }
    
    PAYMENTS {
        uuid id PK
        uuid order_id FK
        decimal amount
        string payment_method
        string status
        string transaction_id
        timestamp created_at
    }
```

### 6.2 Data Definition Language

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'waiter', 'customer')),
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    category_id UUID REFERENCES categories(id),
    unit VARCHAR(50) NOT NULL,
    current_stock INTEGER DEFAULT 0 CHECK (current_stock >= 0),
    min_stock INTEGER DEFAULT 0,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tables configuration
CREATE TABLE tables (
    number INTEGER PRIMARY KEY,
    capacity INTEGER NOT NULL CHECK (capacity > 0),
    status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved')),
    location VARCHAR(100),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    table_number INTEGER REFERENCES tables(number),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'ready', 'delivered', 'cancelled')),
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    modifications TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reservations
CREATE TABLE reservations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    table_number INTEGER REFERENCES tables(number),
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    guests_count INTEGER NOT NULL CHECK (guests_count > 0),
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
    special_requests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id),
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('cash', 'card', 'transfer', 'digital_wallet')),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
    transaction_id VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_table_number ON orders(table_number);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_reservations_date ON reservations(reservation_date);
CREATE INDEX idx_reservations_table_number ON reservations(table_number);
CREATE INDEX idx_payments_order_id ON payments(order_id);

-- Row Level Security (RLS) Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL ON users TO authenticated;
GRANT SELECT ON categories TO anon;
GRANT SELECT ON products TO anon;
GRANT ALL ON products TO authenticated;
GRANT SELECT ON tables TO anon;
GRANT ALL ON tables TO authenticated;
GRANT SELECT ON orders TO anon;
GRANT ALL ON orders TO authenticated;
GRANT SELECT ON order_items TO anon;
GRANT ALL ON order_items TO authenticated;
GRANT SELECT ON reservations TO anon;
GRANT ALL ON reservations TO authenticated;
GRANT SELECT ON payments TO anon;
GRANT ALL ON payments TO authenticated;

-- Insert sample data
INSERT INTO categories (name, description, display_order) VALUES
('Entradas', 'Aperitivos y entradas', 1),
('Platos Principales', 'Platos fuertes y principales', 2),
('Bebidas', 'Bebidas frías y calientes', 3),
('Postres', 'Postres y dulces', 4);

INSERT INTO tables (number, capacity, location) VALUES
(1, 2, 'Ventana'),
(2, 4, 'Centro'),
(3, 4, 'Centro'),
(4, 6, 'Ventana'),
(5, 2, 'Patio');
```

### 6.3 Supabase Row Level Security Policies

```sql
-- Users can only see their own data (except admins)
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id OR EXISTS (
        SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
    ));

-- Customers can create orders for their table
CREATE POLICY "Customers can create orders" ON orders
    FOR INSERT WITH CHECK (
        auth.uid() = user_id AND 
        EXISTS (
            SELECT 1 FROM users WHERE id = auth.uid() AND role = 'customer'
        )
    );

-- All authenticated users can view active products
CREATE POLICY "View active products" ON products
    FOR SELECT USING (is_active = true);

-- Admins can manage all products
CREATE POLICY "Admin manage products" ON products
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
        )
    );
```