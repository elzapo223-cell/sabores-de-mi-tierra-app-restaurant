import { useState, useEffect } from 'react'
import PageHeader from './PageHeader'
import { BarChart3, Users, Package, Clock, TrendingUp, DollarSign } from 'lucide-react'
import { dashboardService } from '../services/dashboard'
import { Link } from 'react-router-dom'

interface DashboardStats {
  totalSales: number
  totalOrders: number
  activeTables: number
  pendingOrders: number
  lowStockItems: number
  todayReservations: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalSales: 0,
    totalOrders: 0,
    activeTables: 0,
    pendingOrders: 0,
    lowStockItems: 0,
    todayReservations: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const s = await dashboardService.getStats()
      if (!mounted) return
      setStats(s)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])

  const StatCard = ({ title, value, icon: Icon }: {
    title: string
    value: string | number
    icon: any
  }) => (
    <div className="card card-hover flex items-center justify-between gap-4">
      <div className="flex-1">
        <p className="text-xs font-black tracking-widest uppercase text-gray-400 mb-1">{title}</p>
        <p className="text-2xl font-black text-gray-900">{value}</p>
      </div>
      <div className="icon-blob">
        <Icon className="h-6 w-6 text-primary-orange" strokeWidth={2.5} />
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-8">
          <div className="h-8 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="Panel de Control"
        subtitle="Bienvenido al sistema de gestión de restaurantes"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Ventas del Día"
          value={`$${stats.totalSales.toFixed(2)}`}
          icon={DollarSign}
        />
        <StatCard
          title="Órdenes del Día"
          value={stats.totalOrders}
          icon={BarChart3}
        />
        <StatCard
          title="Mesas Activas"
          value={stats.activeTables}
          icon={Users}
        />
        <StatCard
          title="Órdenes Pendientes"
          value={stats.pendingOrders}
          icon={Clock}
        />
        <StatCard
          title="Bajo Stock"
          value={stats.lowStockItems}
          icon={Package}
        />
        <StatCard
          title="Reservas Hoy"
          value={stats.todayReservations}
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 px-2">Alertas de Inventario</h3>
          <div className="card border-l-4 border-red-500">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 shadow-sm border border-red-100">
                <Package className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-black text-gray-900">Productos con bajo stock</p>
                <p className="text-sm font-medium text-gray-600">Hay {stats.lowStockItems} productos que requieren atención inmediata.</p>
                <Link to="/inventory?low=1" className="inline-block mt-3 text-sm font-black text-red-600 hover:underline uppercase tracking-wider">
                  Revisar Inventario →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 px-2">Órdenes Pendientes</h3>
          <div className="card border-l-4 border-blue-500">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm border border-blue-100">
                <Clock className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-black text-gray-900">Órdenes en preparación</p>
                <p className="text-sm font-medium text-gray-600">Hay {stats.pendingOrders} órdenes siendo procesadas actualmente.</p>
                <Link to="/orders" className="inline-block mt-3 text-sm font-black text-blue-600 hover:underline uppercase tracking-wider">
                  Ver Pedidos →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-6">
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 px-2">Resumen del Día</h3>
        <div className="card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="p-10 text-center">
              <p className="text-4xl font-black text-gray-900 mb-1">{stats.totalOrders}</p>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Órdenes Procesadas</p>
            </div>
            <div className="p-10 text-center">
              <p className="text-4xl font-black text-gray-900 mb-1">{stats.activeTables}</p>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Mesas Ocupadas</p>
            </div>
            <div className="p-10 text-center">
              <p className="text-4xl font-black text-gray-900 mb-1">{stats.todayReservations}</p>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Reservas Confirmadas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
