## 1. Product Overview
Sistema de gestión de pedidos para restaurantes que conecta una página pública de pedidos web con la cocina mediante API. Los pedidos web ingresan directamente a cocina sin intermediarios.

- **Problema a resolver**: Optimizar la comunicación entre clientes web y cocina, eliminando cuellos de botella en la toma de pedidos.
- **Usuarios**: Clientes web (página pública), personal de cocina, administradores del restaurante.
- **Valor**: Reducir tiempos de preparación y errores de comunicación en pedidos.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Cliente Web | Sin registro (pedido anónimo) | Realizar pedidos desde página pública |
| Personal Cocina | Asignado por administrador | Ver y gestionar pedidos entrantes, marcar estado |
| Administrador | Creación manual | Gestionar menú, usuarios, ver reportes |
| Mesero | Asignado por administrador | Ver pedidos (solo lectura), no puede crear usuarios |

### 2.2 Feature Module
Nuestro sistema de gestión de pedidos consiste en las siguientes páginas principales:
1. **Página Pública de Pedidos**: menú interactivo, carrito de compras, formulario de pedido.
2. **Panel de Cocina**: dashboard de pedidos activos, gestión de estados, vista de detalles.
3. **Administración**: gestión de menú, usuarios, reportes de pedidos.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Página Pública de Pedidos | Menú Interactivo | Mostrar categorías de platos, imágenes, precios y descripciones. Actualización en tiempo real de disponibilidad. |
| Página Pública de Pedidos | Carrito de Compras | Agregar/eliminar items, modificar cantidades, calcular total, aplicar descuentos si existen. |
| Página Pública de Pedidos | Formulario de Pedido | Capturar nombre del cliente, teléfono, método de entrega (mesa/domicilio), notas especiales. Enviar pedido directamente a cocina. |
| Panel de Cocina | Dashboard Principal | Mostrar pedidos pendientes ordenados por tiempo, con indicadores visuales de urgencia. Actualización automática cada 30 segundos. |
| Panel de Cocina | Gestión de Estados | Marcar pedidos como: recibido, en preparación, listo, entregado. Incluir timestamp de cada cambio. |
| Panel de Cocina | Vista de Detalles | Ver items del pedido, cantidades, notas especiales, información del cliente. |
| Administración | Gestión de Menú | CRUD de platos, categorías, precios, disponibilidad. Subir imágenes de platos. |
| Administración | Gestión de Usuarios | Crear/editar usuarios (cocina/meseros), asignar roles, resetear contraseñas. |
| Administración | Reportes de Pedidos | Ver histórico de pedidos, filtrar por fecha/estado, exportar a CSV. |

## 3. Core Process

### Flujo de Cliente Web
El cliente accede a la página pública, navega por el menú, agrega items al carrito, completa el formulario de pedido y envía. El pedido se transmite instantáneamente a la cocina mediante API.

### Flujo de Personal de Cocina
El personal de cocina ve los pedidos nuevos automáticamente en el dashboard, puede abrir detalles, cambiar estados de preparación y marcar cuando está listo.

### Flujo de Administrador
El administrador gestiona el menú, crea usuarios del sistema, revisa reportes y puede intervenir en pedidos si es necesario.

```mermaid
graph TD
    A[Página Pública] -->|Realizar Pedido| B[API Gateway]
    B --> C[Base de Datos]
    B --> D[Panel de Cocina]
    D --> E[Gestión Estados]
    F[Administración] --> C
    F --> G[Gestión Menú]
    F --> H[Gestión Usuarios]
```

## 4. User Interface Design

### 4.1 Design Style
- **Colores primarios**: Rojo (#DC2626) y blanco, evocando ambiente restaurante
- **Colores secundarios**: Gris oscuro (#374151) para textos, verde (#10B981) para estados exitosos
- **Estilo de botones**: Rounded corners, sombra sutil, hover effects
- **Tipografía**: Inter para títulos, Roboto para contenido, tamaños 14-18px
- **Layout**: Card-based para items del menú, sidebar para panel de cocina
- **Iconos**: Material Design Icons, emojis de comida para categorías

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Página Pública de Pedidos | Menú Interactivo | Grid de cards con imagen del plato, nombre, precio prominente. Badge de disponibilidad. Filtros por categoría en top. |
| Página Pública de Pedidos | Carrito de Compras | Sidebar flotante con lista scrollable, badge de cantidad, total destacado en rojo, botón de checkout prominente. |
| Panel de Cocina | Dashboard Principal | Layout de tabla con columnas: hora, cliente, estado, acciones. Colores de estado: naranja (nuevo), amarillo (preparando), verde (listo). |

### 4.3 Responsiveness
Desktop-first con adaptación mobile. Panel de cocina optimizado para tablets. Página pública full-responsive con menú hamburguesa en móvil.

### 4.4 3D Scene Guidance
No aplica para este proyecto.