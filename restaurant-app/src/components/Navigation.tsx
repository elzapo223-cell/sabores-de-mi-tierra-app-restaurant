import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, ShoppingCart, Package, Calendar, CreditCard, BarChart3, Settings, LogOut } from 'lucide-react'
import { signOut, isSupabaseConfigured } from '../lib/supabase'
import { useOrderStore } from '../stores/orderStore'
import { useShallow } from 'zustand/react/shallow'

interface NavigationProps {
  userRole: 'admin' | 'waiter' | 'customer'
}

export default function Navigation({ userRole }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { newBadgeCount } = useOrderStore(useShallow((s) => ({ newBadgeCount: s.newBadgeCount })))

  const adminMenu = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Pedidos', href: '/orders', icon: ShoppingCart },
    { name: 'Cocina', href: '/kitchen', icon: ShoppingCart },
    { name: 'Inventario', href: '/inventory', icon: Package },
    { name: 'Reservas', href: '/reservations', icon: Calendar },
    { name: 'Pagos', href: '/payments', icon: CreditCard },
    { name: 'Reportes', href: '/reports', icon: BarChart3 },
    { name: 'Configuración', href: '/settings', icon: Settings },
  ]

  const waiterMenu = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Pedidos', href: '/orders', icon: ShoppingCart },
    { name: 'Cocina', href: '/kitchen', icon: ShoppingCart },
    { name: 'Reservas', href: '/reservations', icon: Calendar },
    { name: 'Pagos', href: '/payments', icon: CreditCard },
  ]

  const customerMenu = [
    { name: 'Menú', href: '/menu', icon: Home },
    { name: 'Mis Pedidos', href: '/orders', icon: ShoppingCart },
    { name: 'Reservas', href: '/reservations', icon: Calendar },
  ]

  const getMenuItems = () => {
    switch (userRole) {
      case 'admin':
        return adminMenu
      case 'waiter':
        return waiterMenu
      case 'customer':
        return customerMenu
      default:
        return adminMenu
    }
  }

  const menuItems = getMenuItems()

  const handleLogout = async () => {
    await signOut()
    if (isSupabaseConfigured) {
      window.location.reload()
    }
  }

  return (
    <div className="sticky top-0 z-40 bg-gray-900/90 backdrop-blur border-b border-gray-800 shadow-sm text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary-orange" />
                <h1 className="text-xl font-bold">Restaurante App</h1>
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`${isActive ? 'text-white' : 'text-gray-300 hover:text-white'} inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition`}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                    {(item.href === '/orders' || item.href === '/kitchen') && newBadgeCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-yellow-500 text-gray-900 text-xs">{newBadgeCount}</span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <button onClick={handleLogout} className="btn-primary">
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="sm:hidden bg-gray-900/95 backdrop-blur border-t border-gray-800 text-white">
          <div className="pt-2 pb-3 space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`${isActive ? 'bg-primary-orange text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'} block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                    {(item.href === '/orders' || item.href === '/kitchen') && newBadgeCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-yellow-500 text-gray-900 text-xs">{newBadgeCount}</span>
                    )}
                  </div>
                </Link>
              )
            })}
            <button
              onClick={handleLogout}
              className="w-full text-left text-gray-300 hover:bg-gray-800 hover:text-white block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
            >
              <div className="flex items-center">
                <LogOut className="h-5 w-5 mr-3" />
                Cerrar Sesión
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
