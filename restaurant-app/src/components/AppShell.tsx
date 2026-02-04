import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, ShoppingCart, Utensils, Package, Calendar, CreditCard, BarChart3, Settings, Menu, X } from 'lucide-react'
import { Navigate } from 'react-router-dom'

type Role = 'admin' | 'waiter' | 'customer'

export default function AppShell({ userRole, children }: { userRole: Role, children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Seguridad extra: Si es cliente, fuera del panel administrativo
  if (userRole === 'customer') {
    return <Navigate to="/" replace />
  }

  const adminMenu = [
    { name: 'Dashboard', href: '/admin', icon: Home },
    { name: 'Pedidos', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Cocina', href: '/admin/kitchen', icon: Utensils },
    { name: 'Inventario', href: '/admin/inventory', icon: Package },
    { name: 'Reservas', href: '/admin/reservations', icon: Calendar },
    { name: 'Pagos', href: '/admin/payments', icon: CreditCard },
    { name: 'Reportes', href: '/admin/reports', icon: BarChart3 },
    { name: 'Configuración', href: '/admin/settings', icon: Settings },
  ]

  const waiterMenu = [
    { name: 'Dashboard', href: '/admin', icon: Home },
    { name: 'Pedidos', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Cocina', href: '/admin/kitchen', icon: Utensils },
    { name: 'Reservas', href: '/admin/reservations', icon: Calendar },
    { name: 'Pagos', href: '/admin/payments', icon: CreditCard },
  ]

  const customerMenu = [
    { name: 'Menú', href: '/menu', icon: Home },
    { name: 'Mis Pedidos', href: '/orders', icon: ShoppingCart },
    { name: 'Reservas', href: '/reservations', icon: Calendar },
  ]

  const getMenu = () => (userRole === 'admin' ? adminMenu : userRole === 'waiter' ? waiterMenu : customerMenu)
  const menu = getMenu()

  return (
    <div className="shell">
      {/* Overlay para móviles */}
      {open && (
        <div className="sidebar-overlay" onClick={() => setOpen(false)} />
      )}

      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Sabores de mi Tierra</div>
        </div>
        <nav className="nav-links">
          {menu.map((item) => {
            const active = location.pathname === item.href
            const Icon = item.icon
            return (
              <Link key={item.name} to={item.href} className={`nav-link ${active ? 'is-active' : ''}`} onClick={() => setOpen(false)}>
                <Icon className="nav-icon" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Abrir menú">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="topbar-title">Panel del Restaurante</div>
        </header>
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  )
}
