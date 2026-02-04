## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Supabase SDK]
  C --> D[Supabase Auth Service]
  C --> E[Supabase Database]
  C --> F[Supabase Realtime]

  subgraph "Frontend Layer"
      B
  end

  subgraph "Service Layer (Provided by Supabase)"
      D
      E
      F
  end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (Auth + Database + Realtime)
- State Management: React Context + useReducer
- Form Validation: React Hook Form + Zod

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Página de inicio con hero y categorías |
| /menu | Lista completa del menú con filtros |
| /menu/:id | Detalle del plato específico |
| /cart | Carrito de compras con resumen |
| /checkout | Proceso de checkout y pago |
| /order/:id | Seguimiento del pedido en tiempo real |
| /profile | Perfil de usuario registrado (opcional) |
| /login | Página de login para usuarios registrados |

## 4. API definitions

### 4.1 Menú API
```
GET /api/menu
```

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| id        | string      | ID único del plato |
| name      | string      | Nombre del plato |
| description| string     | Descripción completa |
| price     | number      | Precio en la moneda local |
| category  | string      | Categoría del plato |
| image     | string      | URL de la imagen |
| available | boolean     | Disponibilidad actual |
| extras    | array       | Lista de extras disponibles |

### 4.2 Pedidos API
```
POST /api/orders
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| items     | array       | true        | Lista de items del pedido |
| customerInfo| object    | true        | Información del cliente |
| paymentMethod| string    | true        | Método de pago seleccionado |
| total     | number      | true        | Total del pedido |

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| orderId   | string      | ID único del pedido |
| status    | string      | Estado inicial del pedido |
| estimatedTime| number   | Tiempo estimado en minutos |

## 5. Server architecture diagram

```mermaid
graph TD
  A[Client / Frontend] --> B[Supabase Client SDK]
  B --> C[Supabase Auth]
  B --> D[Supabase Database]
  B --> E[Supabase Realtime]

  subgraph "Frontend Layer"
      A
  end

  subgraph "Supabase Services"
      C
      D
      E
  end
```

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
  DISH ||--o{ ORDER_ITEM : contains
  ORDER ||--o{ ORDER_ITEM : includes
  CUSTOMER ||--o{ ORDER : places

  DISH {
    string id PK
    string name
    string description
    number price
    string category
    string image_url
    boolean available
    json extras
    timestamp created_at
  }
  
  ORDER {
    string id PK
    string customer_id FK
    string status
    number total_amount
    json customer_info
    string payment_method
    timestamp created_at
    timestamp updated_at
  }
  
  ORDER_ITEM {
    string id PK
    string order_id FK
    string dish_id FK
    number quantity
    json extras
    number unit_price
  }
  
  CUSTOMER {
    string id PK
    string email UK
    string phone
    string name
    json addresses
    timestamp created_at
  }
```

### 6.2 Data Definition Language

Platos Table (dishes)
```sql
-- create table
CREATE TABLE dishes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url TEXT,
    available BOOLEAN DEFAULT true,
    extras JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_dishes_category ON dishes(category);
CREATE INDEX idx_dishes_available ON dishes(available);

-- grant permissions
GRANT SELECT ON dishes TO anon;
GRANT ALL PRIVILEGES ON dishes TO authenticated;
```

Pedidos Table (orders)
```sql
-- create table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES auth.users(id),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'ready', 'delivered', 'cancelled')),
    total_amount DECIMAL(10,2) NOT NULL,
    customer_info JSONB NOT NULL,
    payment_method VARCHAR(20) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create indexes
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

-- grant permissions
GRANT SELECT ON orders TO anon;
GRANT ALL PRIVILEGES ON orders TO authenticated;

-- RLS policies
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow guests to create orders
CREATE POLICY "Allow guest orders" ON orders FOR INSERT WITH CHECK (true);

-- Allow users to view their own orders
CREATE POLICY "Users can view own orders" ON orders FOR SELECT 
    USING (auth.uid() = customer_id OR customer_id IS NULL);
```

Items del Pedido Table (order_items)
```sql
-- create table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    dish_id UUID REFERENCES dishes(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    extras JSONB DEFAULT '[]',
    unit_price DECIMAL(10,2) NOT NULL
);

-- create indexes
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_dish ON order_items(dish_id);

-- grant permissions
GRANT SELECT ON order_items TO anon;
GRANT ALL PRIVILEGES ON order_items TO authenticated;
```

-- Datos iniciales de ejemplo
INSERT INTO dishes (name, description, price, category, image_url, available) VALUES
('Pizza Margherita', 'Pizza clásica con tomate, mozzarella y albahaca', 12.50, 'Principales', '/images/pizza-margherita.jpg', true),
('Ensalada César', 'Lechuga romana, pollo a la parrilla, crutones y aderezo César', 8.90, 'Entrantes', '/images/ensalada-cesar.jpg', true),
('Tiramisú', 'Postre italiano con café, mascarpone y cacao', 6.50, 'Postres', '/images/tiramisu.jpg', true),
('Coca-Cola', 'Bebida refrescante 330ml', 2.50, 'Bebidas', '/images/coca-cola.jpg', true);