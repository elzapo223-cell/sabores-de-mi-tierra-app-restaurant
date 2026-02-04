import React, { useState } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, MapPin, Phone, User } from 'lucide-react';
import { usePublicCartStore } from '../stores/publicCartStore';
import { publicGateway } from '../services/gateway';
import toast from 'react-hot-toast';
import type { CartItem } from '../../types/domain';

interface PublicCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PublicCart({ isOpen, onClose }: PublicCartProps) {
  const { items, updateQuantity, removeItem, updateCustomization, getTotal, clearCart } = usePublicCartStore();
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [loading, setLoading] = useState(false);
  
  const [deliveryInfo, setDeliveryInfo] = useState({
    contactName: '',
    contactPhone: '',
    address: '',
    reference: ''
  });

  const handleCheckout = async () => {
    if (!deliveryInfo.contactName || !deliveryInfo.contactPhone || !deliveryInfo.address) {
      toast.error('Por favor completa los campos obligatorios');
      return;
    }

    setLoading(true);
    try {
      const result = await publicGateway.createOrder({
        items,
        totalAmount: getTotal(),
        deliveryDetails: deliveryInfo
      });
      
      if (result.orderId) {
        setStep('success');
        clearCart();
        toast.success('¡Pedido realizado con éxito!');
      }
    } catch (error) {
      toast.error('Hubo un error al procesar tu pedido');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Overlay con Blur estilo Spline */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500"
        onClick={onClose}
      />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className={`w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Header */}
          <div className="px-6 py-6 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-600/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Tu Pedido</h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{items.length} productos</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-6">
            {step === 'cart' && (
              <div className="space-y-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-4 py-20">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                      <ShoppingBag className="w-10 h-10" />
                    </div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Tu pedido está vacío</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100 group transition-all hover:bg-white hover:shadow-xl">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{item.name}</h3>
                          <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-lg font-black text-slate-900">${(item.unitPrice * item.quantity).toLocaleString()}</p>
                        
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex-1 mr-4">
                            <input 
                              type="text"
                              placeholder="Personalización (ej: sin cebolla...)"
                              value={item.customization}
                              onChange={(e) => updateCustomization(item.id, e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-[10px] font-bold text-slate-600 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-all placeholder:text-slate-300"
                            />
                          </div>
                          <div className="flex items-center gap-4 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                            <button onClick={() => updateQuantity(item.id, -1)} className="text-slate-400 hover:text-orange-600">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-black text-slate-900 w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="text-slate-400 hover:text-orange-600">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {step === 'checkout' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Datos de Entrega</h3>
                  
                  <div className="space-y-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input 
                        type="text" 
                        placeholder="Nombre Completo"
                        value={deliveryInfo.contactName}
                        onChange={e => setDeliveryInfo({...deliveryInfo, contactName: e.target.value})}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-orange-500 transition-all"
                      />
                    </div>
                    
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input 
                        type="tel" 
                        placeholder="Teléfono de Contacto"
                        value={deliveryInfo.contactPhone}
                        onChange={e => setDeliveryInfo({...deliveryInfo, contactPhone: e.target.value})}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-orange-500 transition-all"
                      />
                    </div>
                    
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-slate-300" />
                      <textarea 
                        placeholder="Dirección Exacta"
                        value={deliveryInfo.address}
                        onChange={e => setDeliveryInfo({...deliveryInfo, address: e.target.value})}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-orange-500 transition-all min-h-[100px]"
                      />
                    </div>

                    <input 
                      type="text" 
                      placeholder="Referencia (opcional)"
                      value={deliveryInfo.reference}
                      onChange={e => setDeliveryInfo({...deliveryInfo, reference: e.target.value})}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 px-4 text-sm font-bold focus:ring-2 focus:ring-orange-500 transition-all"
                    />
                  </div>
                </div>

                <div className="p-6 bg-orange-50 rounded-[2rem] border border-orange-100">
                  <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-2 text-center">Resumen de Pago</p>
                  <div className="flex justify-between items-end">
                    <span className="text-slate-500 text-xs font-bold">Total a pagar:</span>
                    <span className="text-3xl font-black text-slate-900">${getTotal().toLocaleString()}</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-4 text-center italic">Pago contra entrega disponible únicamente por ahora.</p>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 rounded-[2rem] flex items-center justify-center text-green-600 shadow-xl shadow-green-100/50">
                  <ArrowRight className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">¡Pedido Recibido!</h3>
                  <p className="text-sm text-slate-500 font-medium px-10">Tu pedido ha sido enviado directamente a nuestra cocina. Prepárate para disfrutar.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl shadow-slate-900/20 uppercase tracking-widest text-xs"
                >
                  Seguir Comprando
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {step !== 'success' && items.length > 0 && (
            <div className="p-6 bg-white border-t border-slate-100 space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-400 font-black text-xs uppercase tracking-widest">Total Estimado</span>
                <span className="text-2xl font-black text-slate-900">${getTotal().toLocaleString()}</span>
              </div>
              
              {step === 'cart' ? (
                <button 
                  onClick={() => setStep('checkout')}
                  className="w-full bg-orange-600 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-orange-600/20 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs"
                >
                  CONTINUAR AL CHECKOUT
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <div className="flex gap-3">
                  <button 
                    onClick={() => setStep('cart')}
                    className="flex-1 bg-slate-100 text-slate-600 font-black py-5 rounded-[2rem] uppercase tracking-widest text-xs"
                  >
                    VOLVER
                  </button>
                  <button 
                    onClick={handleCheckout}
                    disabled={loading}
                    className="flex-[2] bg-orange-600 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-orange-600/20 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs disabled:opacity-50"
                  >
                    {loading ? 'PROCESANDO...' : 'CONFIRMAR PEDIDO'}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
