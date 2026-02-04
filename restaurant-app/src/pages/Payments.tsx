import { useState, useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import { useOrderStore } from '../stores/orderStore'
import { CreditCard, DollarSign, Receipt, CheckCircle2 } from 'lucide-react'

export default function Payments() {
  const { orders, loadToday } = useOrderStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadToday().then(() => setLoading(false))
  }, [])

  const pendingPayments = orders.filter(o => o.status === 'ready' || o.status === 'delivered')

  const handleProcessPayment = async (id: string) => {
    // Simulamos el proceso de pago
    const ok = await useOrderStore.getState().setStatus(id, 'delivered')
    // En una app real aquí guardaríamos el registro en una tabla 'payments'
    toast.success('Pago procesado correctamente')
  }

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Gestión de Pagos" 
        subtitle="Procesa cobros y emite comprobantes de venta"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-gray-900">Órdenes por Cobrar</h3>
            <p className="text-sm text-gray-500 font-medium">Selecciona una orden para procesar el pago</p>
          </div>
          
          <div className="card overflow-hidden">
            {loading ? (
              <div className="p-8 space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-24 bg-gray-50 rounded-xl animate-pulse" />)}
              </div>
            ) : pendingPayments.length === 0 ? (
              <div className="text-center py-24 bg-gray-50/50">
                <p className="text-gray-400 font-bold">No hay órdenes pendientes de cobro.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {pendingPayments.map(o => (
                  <div key={o.id} className="p-8 hover:bg-gray-50/50 transition-all group">
                    <div className="flex items-center justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-black text-gray-900 uppercase tracking-tighter">Pedido #{o.id.slice(-6)}</span>
                          <span className={`badge ${o.status === 'ready' ? 'warn' : 'info'} font-black !py-0.5`}>
                            {o.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {o.items.length} productos • Registrado a las {new Date(o.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                      <div className="text-right flex items-center gap-10">
                        <div>
                          <div className="text-3xl font-black text-gray-900">${o.totalAmount.toFixed(2)}</div>
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Monto Total</div>
                        </div>
                        <button 
                          onClick={() => handleProcessPayment(o.id)}
                          className="btn btn-primary px-10 py-4 shadow-lg font-black uppercase tracking-widest"
                        >
                          Procesar Pago
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Estado de Caja</h3>
            <div className="card p-8 bg-white border-none shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden relative">
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary-orange/5 rounded-full blur-2xl group-hover:bg-primary-orange/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-10 relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-orange to-orange-600 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform duration-300">
                  <Receipt className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">Caja del Día</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Resumen de ingresos</p>
                </div>
              </div>
              
              <div className="space-y-6 relative">
                <div className="flex justify-between items-center group/item p-2 -mx-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm font-black text-gray-500 uppercase tracking-wider">Efectivo</span>
                  </div>
                  <span className="font-black text-xl text-gray-900">$0.00</span>
                </div>

                <div className="flex justify-between items-center group/item p-2 -mx-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm font-black text-gray-500 uppercase tracking-wider">Tarjeta</span>
                  </div>
                  <span className="font-black text-xl text-gray-900">$0.00</span>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary-orange block mb-1">Total Recaudado</span>
                      <span className="text-4xl font-black text-gray-900 tracking-tighter tabular-nums animate-pulse-slow">$0.00</span>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-primary-orange" />
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full mt-10 btn btn-primary py-5 shadow-lg shadow-orange-100 font-black uppercase tracking-widest text-sm hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group/btn">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-5 w-5" />
                  Realizar Cierre de Caja
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Métodos Disponibles</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-gray-100 bg-white hover:border-primary-orange hover:bg-orange-50 transition-all group">
                <DollarSign className="h-8 w-8 text-gray-300 group-hover:text-primary-orange mb-3" />
                <span className="text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-primary-orange">Efectivo</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-gray-100 bg-white hover:border-primary-orange hover:bg-orange-50 transition-all group">
                <CreditCard className="h-8 w-8 text-gray-300 group-hover:text-primary-orange mb-3" />
                <span className="text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-primary-orange">Tarjeta</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
