## 1. Architecture design

```mermaid
graph TD
    A[User Browser - Página Pública] --> B[React Frontend]
    B --> C[API Gateway]
    C --> D[Supabase Database]
    
    E[User Browser - Panel Cocina] --> F[React Admin]
    F --> C
    
    G[User Browser - Administración] --> H[React Admin]
    H --> C
    
    subgraph "Frontend Layer"
        B
        F
        H
    end
    
    subgraph "API Layer"
        C
    end
    
    subgraph "Data Layer"
        D
    end
```

## 2. Technology Description

* Frontend: React\@18 + tailwindcss\@3 + vite

* Initialization Tool: vite-init

* Backend: Supabase (PostgreSQL + Auth + Storage)

* API: RESTful con Supabase client SDK

## 3. Route definitions

| Route          | Purpose                                     |
| -------------- | ------------------------------------------- |
| /              | Página pública de pedidos, menú interactivo |
| /cart          | Carrito de compras y checkout               |
| /kitchen       | Panel de cocina, dashboard de pedidos       |
| /admin         | Administración general del sistema          |
| /admin/menu    | Gestión de menú y platos                    |
| /admin/users   | Gestión de usuarios y roles                 |
| /admin/reports | Reportes y estadísticas                     |
| /login         | Autenticación de usuarios del sistema       |

## 4. API definitions

### 4.1 Core API

#### Crear Pedido

```
POST /api/orders
```

Request:

| Param Name       | Param Type | isRequired | Description                |
| ---------------- | ---------- | ---------- | -------------------------- |
| customer\_name   | string     | true       | Nombre del cliente         |
| customer\_phone  | string     | true       | Teléfono del cliente       |
| items            | array      | true       | Array de items del pedido  |
| delivery\_method | string     | true       | 'mesa' o 'domicilio'       |
| table\_number    | number     | false      | Número de mesa (si aplica) |
| notes            | string     | false      | Notas especiales           |

Response:

| Param Name      | Param Type | Description                |
| --------------- | ---------- | -------------------------- |
| order\_id       | string     | ID único del pedido        |
| status          | string     | Estado inicial: 'pending'  |
| estimated\_time | number     | Tiempo estimado en minutos |

#### Actualizar Estado de Pedido

```
PUT /api/orders/{id}/status
```

Request:

| Param Name | Param Type | isRequired | Description                                   |
| ---------- | ---------- | ---------- | --------------------------------------------- |
| status     | string     | true       | 'received', 'preparing', 'ready', 'delivered' |
| notes      | string     | false      | Notas adicionales del estado                  |

#### Obtener Pedidos Activos

```
GET /api/orders/active
```

Response:

| Param Name | Param Type | Description                                  |
| ---------- | ---------- | -------------------------------------------- |
| orders     | array      | Lista de pedidos activos ordenados por fecha |

## 5. Server architecture diagram

```mermaid
graph TD
    A[Client / Frontend] --> B[API Gateway]
    B --> C[Auth Middleware]
    C --> D[Business Logic]
    D --> E[Supabase Client]
    E --> F[(Supabase Database)]
    
    subgraph "Server Layer"
        B
        C
        D
        E
    end
    
    subgraph "Data Layer"
        F
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    USERS ||--o{ ORDERS : creates
    ORDERS ||--|{ ORDER_ITEMS : contains
    MENU_ITEMS ||--o{ ORDER_ITEMS : included_in
    CATEGORIES ||--o{ MENU_ITEMS : contains
    USERS ||--o{ USERS : managed_by
    
    USERS {
        uuid id PK
        string email UK
        string password_hash
        string name
        string role
        uuid created_by FK
        timestamp created_at
        timestamp updated_at
    }
    
    CATEGORIES {
        uuid id PK
        string name
        string description
        boolean is_active
        int display_order
    }
    
    MENU_ITEMS {
        uuid id PK
        uuid category_id FK
        string name
        string description
        decimal price
        string image_url
        boolean is_available
        int preparation_time
    }
    
    ORDERS {
        uuid id PK
        string customer_name
        string customer_phone
        string delivery_method
        int table_number
        string status
        text notes
        decimal total_amount
        timestamp created_at
        timestamp updated_at
    }
    
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid menu_item_id FK
        int quantity
        decimal unit_price
        text special_instructions
    }
```

### 6.2 Data Definition Language

#### Users Table

```sql
-- create table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('kitchen', 'waiter', 'admin')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

#### Categories Table

```sql
-- create table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_categories_active ON categories(is_active);

-- grant permissions
GRANT SELECT ON categories TO anon;
GRANT ALL PRIVILEGES ON categories TO authenticated;
```

#### Menu Items Table

```sql
-- create table
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price > 0),
    image_url VARCHAR(500),
    is_available BOOLEAN DEFAULT true,
    preparation_time INTEGER DEFAULT 15,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_available ON menu_items(is_available);

-- grant permissions
GRANT SELECT ON menu_items TO anon;
GRANT ALL PRIVILEGES ON menu_items TO authenticated;
```

#### Orders Table

```sql
-- create table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    delivery_method VARCHAR(20) NOT NULL CHECK (delivery_method IN ('mesa', 'domicilio')),
    table_number INTEGER,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'received', 'preparing', 'ready', 'delivered')),
    notes TEXT,
    total_amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_orders_active ON orders(status) WHERE status NOT IN ('delivered');

-- grant permissions
GRANT SELECT ON orders TO anon;
GRANT ALL PRIVILEGES ON orders TO authenticated;
```

#### Order Items Table

```sql
-- create table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID NOT NULL REFERENCES menu_items(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    special_instructions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_menu ON order_items(menu_item_id);

-- grant permissions
GRANT SELECT ON order_items TO anon;
GRANT ALL PRIVILEGES ON order_items TO authenticated;
```

#### Row Level Security Policies

```sql
-- Orders policies for anon role (public orders)
CREATE POLICY "Allow public to create orders" ON orders
    FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public to view their orders" ON orders
    FOR SELECT TO anon USING (created_at > NOW() - INTERVAL '24 hours');

-- Orders policies for authenticated users
CREATE POLICY "Allow authenticated to manage orders" ON orders
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Menu items read policy for anon
CREATE POLICY "Allow public to view menu" ON menu_items
    FOR SELECT TO anon USING (is_available = true);
```

