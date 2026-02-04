import React, { useState } from 'react';
// @ts-ignore
import UseAnimations from 'react-useanimations';
// @ts-ignore
import activity from 'react-useanimations/lib/activity';
// @ts-ignore
import checkbox from 'react-useanimations/lib/checkBox';
// @ts-ignore
import lock from 'react-useanimations/lib/lock';
import { CreditCard, ChevronRight } from 'lucide-react';

export default function Demo3Checkout() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center font-sans">
        <div className="text-center space-y-6 animate-scale-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <UseAnimations animation={checkbox} size={64} strokeColor="#16a34a" autoplay={true} />
          </div>
          <h2 className="text-3xl font-black text-slate-900">¡Pago Exitoso!</h2>
          <p className="text-slate-500 font-medium">Tu pedido está en cocina.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200 border border-slate-100 relative overflow-hidden">
        
        {/* Cabecera con Icono Animado */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Pago Seguro</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Tarjeta de Crédito</p>
          </div>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${focused ? 'bg-orange-100 scale-110' : 'bg-slate-50'}`}>
            <UseAnimations 
              animation={lock} 
              size={32} 
              strokeColor={focused ? '#ea580c' : '#94a3b8'} 
              autoplay={false}
            />
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-4">Número de Tarjeta</label>
            <div className={`flex items-center bg-slate-50 rounded-2xl px-4 py-4 border-2 transition-all ${focused ? 'border-orange-200 bg-white shadow-lg shadow-orange-100' : 'border-transparent'}`}>
              <CreditCard className={`w-5 h-5 mr-3 transition-colors ${focused ? 'text-orange-500' : 'text-slate-400'}`} />
              <input 
                type="text" 
                placeholder="0000 0000 0000 0000"
                className="bg-transparent w-full outline-none font-bold text-slate-700 placeholder:text-slate-300 tracking-wider"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-4">Expiración</label>
              <input 
                type="text" 
                placeholder="MM/YY"
                className="w-full bg-slate-50 rounded-2xl px-4 py-4 border-2 border-transparent focus:border-orange-200 focus:bg-white outline-none font-bold text-slate-700 text-center transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-4">CVC</label>
              <input 
                type="text" 
                placeholder="123"
                className="w-full bg-slate-50 rounded-2xl px-4 py-4 border-2 border-transparent focus:border-orange-200 focus:bg-white outline-none font-bold text-slate-700 text-center transition-all"
              />
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-slate-900 text-white h-16 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-orange-600 transition-colors shadow-xl shadow-slate-900/20 active:scale-95 disabled:opacity-80 disabled:cursor-not-allowed mt-4"
          >
            {loading ? (
              <UseAnimations animation={activity} size={32} strokeColor="#ffffff" />
            ) : (
              <>
                Pagar $54.000
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        {/* Decoración de fondo */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-50 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-slate-50 rounded-full blur-3xl -z-10" />
      </div>

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scale-in 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
