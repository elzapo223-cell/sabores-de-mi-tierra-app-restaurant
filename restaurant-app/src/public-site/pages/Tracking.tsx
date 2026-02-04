import React, { useState } from 'react';
import { Search, Package, Clock, Utensils, Home, CheckCircle2, AlertCircle } from 'lucide-react';
import { publicGateway } from '../services/gateway';
import type { Order } from '../../types/domain';
import PublicHeader from '../components/PublicHeader';

export default function Tracking() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    
    setLoading(true);
    setSearched(true);
    try {
      const data = await publicGateway.getOrderStatus(orderId.toUpperCase());
      setOrder(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const statusSteps = [
    { key: 'pending', label: 'Recibido', icon: Package, color: 'text-slate-400' },
    { key: 'preparing', label: 'En Cocina', icon: Utensils, color: 'text-orange-500' },
    { key: 'ready', label: 'Listo', icon: CheckCircle2, color: 'text-green-500' },
    { key: 'on_route', label: 'En Camino', icon: Home, color: 'text-blue-500' },
    { key: 'delivered', label: 'Entregado', icon: CheckCircle2, color: 'text-green-600' }
  ];

  const getCurrentStepIndex = () => {
    if (!order) return -1;
    return statusSteps.findIndex(s => s.key === order.status);
  };

  return (
    <div className="max-w-md mx-auto space-y-8">
        <header className="space-y-4 text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
            <Clock className="w-4 h-4 text-orange-600 fill-orange-600" />
            <span className="text-xs font-black text-orange-700 uppercase tracking-widest">Sigue tu Pedido</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-tight">
            ¿Dónde está <br />
            <span className="text-orange-600">mi comida?</span>
          </h1>
        </header>

        <form onSubmit={handleSearch} className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
          <input 
            type="text" 
            placeholder="Introduce tu ID de Pedido (ej: WEB-X...)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="w-full bg-white border-2 border-slate-100 rounded-[2rem] py-5 pl-12 pr-32 text-sm font-bold focus:border-orange-500 focus:outline-none transition-all shadow-sm uppercase placeholder:normal-case"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-slate-900 text-white px-6 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? '...' : 'BUSCAR'}
          </button>
        </form>

        {searched && !loading && !order && (
          <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100 text-center space-y-3 animate-in fade-in zoom-in duration-500">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
            <p className="text-sm font-black text-red-700 uppercase">Pedido no encontrado</p>
            <p className="text-xs text-red-500 font-medium">Verifica el código que recibiste al finalizar tu compra.</p>
          </div>
        )}

        {order && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-8">
              <div className="flex justify-between items-center border-b border-slate-50 pb-6">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Orden ID</p>
                  <p className="text-lg font-black text-slate-900">#{order.id.slice(-6)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</p>
                  <p className="text-lg font-black text-orange-600">${order.totalAmount.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-10">
                {statusSteps.map((step, idx) => {
                  const currentIdx = getCurrentStepIndex();
                  const isCompleted = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;
                  
                  return (
                    <div key={step.key} className="flex gap-6 relative">
                      {idx !== statusSteps.length - 1 && (
                        <div className={`absolute left-6 top-10 bottom-[-2.5rem] w-0.5 ${isCompleted ? 'bg-orange-500' : 'bg-slate-100'}`} />
                      )}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 z-10 transition-all duration-500 ${
                        isCurrent ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30 scale-110' : 
                        isCompleted ? 'bg-orange-100 text-orange-600' : 'bg-slate-50 text-slate-300'
                      }`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <div className="pt-2">
                        <h4 className={`text-sm font-black uppercase tracking-tight ${isCompleted ? 'text-slate-900' : 'text-slate-300'}`}>
                          {step.label}
                        </h4>
                        {isCurrent && (
                          <p className="text-[10px] font-bold text-orange-600 uppercase tracking-widest animate-pulse mt-1">En curso</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Detalles de Entrega</p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Home className="w-4 h-4 text-orange-600" />
                  <p className="text-xs font-medium text-slate-300">{order.deliveryDetails?.address}</p>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  <p className="text-xs font-medium text-slate-300">{order.items.length} productos preparados con amor.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}
