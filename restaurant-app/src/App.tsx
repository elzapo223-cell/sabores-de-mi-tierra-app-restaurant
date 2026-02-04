import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { supabase, getCurrentUser, isSupabaseConfigured } from './lib/supabase'
import Dashboard from './components/Dashboard'
import AppShell from './components/AppShell'
import Orders from './pages/Orders'
import Inventory from './pages/Inventory'
import Reservations from './pages/Reservations'
import Payments from './pages/Payments'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Menu from './pages/Menu'
import InventoryMovements from './pages/InventoryMovements'
import Kitchen from './pages/Kitchen'
import PublicHome from './public-site/pages/Home'
import About from './public-site/pages/About'
import Contact from './public-site/pages/Contact'
import Tracking from './public-site/pages/Tracking'
import DemosPage from './pages/DemosPage'
import PublicLayout from './public-site/components/PublicLayout'
import type { User, Session, AuthChangeEvent } from '@supabase/supabase-js'
import { usersService } from './services/users'

function App() {
  const [, setUser] = useState<User | null>(null)
  const [userRole, setUserRole] = useState<'admin' | 'waiter' | 'customer'>('customer')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    checkUser()

    if (isSupabaseConfigured) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
        if (event === 'SIGNED_IN') {
          await loadUserData(session?.user ?? null)
        } else if (event === 'SIGNED_OUT') {
          setUser(null)
          setUserRole('customer')
        }
      })

      return () => {
        subscription.unsubscribe()
      }
    }

    return () => {}
  }, [])

  const checkUser = async () => {
    try {
      if (!isSupabaseConfigured) {
        setUser(null)
        setLoading(false)
        return
      }
      const currentUser = await getCurrentUser()
      await loadUserData(currentUser)
    } catch (error) {
      console.error('Error checking user:', error)
      setError('Error al verificar el usuario')
    } finally {
      setLoading(false)
    }
  }

  const loadUserData = async (currentUser: User | null) => {
    if (currentUser) {
      setUser(currentUser)
      const ensured = await usersService.ensure(currentUser)
      setUserRole((ensured?.role as any) ?? 'customer')
    } else {
      setUser(null)
      setUserRole('customer')
    }
  }


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-orange mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary-orange hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Recargar página
            </button>
          </div>
        </div>
      </div>
    )
  }


  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* SITIO PÚBLICO (Para Clientes) - TOTALMENTE AISLADO */}
        <Route path="/" element={<PublicLayout><PublicHome /></PublicLayout>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/demos" element={<DemosPage />} />

        {/* APP INTERNA (Para Personal Autorizado) */}
        <Route
          path="admin/*"
          element={
            userRole === 'customer' ? (
              <Navigate to="/" replace />
            ) : (
              <AppShell userRole={userRole}>
                <Routes>
                  <Route index element={<Dashboard />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="inventory" element={<Inventory />} />
                  <Route path="inventory/movements" element={<InventoryMovements />} />
                  <Route path="kitchen" element={<Kitchen />} />
                  <Route path="reservations" element={<Reservations />} />
                  <Route path="payments" element={<Payments />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="*" element={<Navigate to="/admin" replace />} />
                </Routes>
              </AppShell>
            )
          }
        />

        {/* Redirección global de seguridad */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
