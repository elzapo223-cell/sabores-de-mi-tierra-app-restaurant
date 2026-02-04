import React, { useState } from 'react';
// @ts-ignore
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Star, Minus, Plus, ChevronUp } from 'lucide-react';

export default function Demo17BottomSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center font-sans p-4 relative overflow-hidden">
      
      {/* Botón Trigger */}
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 hover:scale-105 transition-transform"
      >
        <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100" className="w-16 h-16 rounded-xl object-cover" />
        <div className="text-left">
          <h3 className="font-bold text-slate-900">Hamburguesa Doble</h3>
          <p className="text-orange-600 font-black">$25.000</p>
        </div>
      </button>

      {/* Overlay & Bottom Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.y > 100) setIsOpen(false);
              }}
              className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-[2.5rem] p-8 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] max-h-[90vh] overflow-y-auto"
            >
              {/* Handle para arrastrar */}
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />

              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-black text-slate-900 leading-tight w-2/3">Hamburguesa Doble Carne</h2>
                <div className="flex flex-col items-end">
                  <span className="text-2xl font-black text-orange-600">$25.000</span>
                  <div className="flex items-center gap-1 text-slate-400 text-sm font-bold">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> 4.8
                  </div>
                </div>
              </div>

              <p className="text-slate-500 leading-relaxed mb-8">
                Doble carne 100% res seleccionada, queso cheddar fundido, tocineta crujiente, vegetales frescos y nuestra salsa secreta de la casa.
              </p>

              {/* Controles de Selección */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Adicionales</h3>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {['Queso Extra', 'Tocineta', 'Papas'].map(addon => (
                      <button key={addon} className="px-4 py-2 rounded-xl border-2 border-slate-100 text-slate-600 font-bold hover:border-orange-500 hover:text-orange-600 transition-colors whitespace-nowrap">
                        {addon}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-600 hover:text-orange-600">
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-xl font-black text-slate-900 w-4 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-600 hover:text-orange-600">
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  <button className="flex-1 bg-slate-900 text-white h-14 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-slate-900/20 active:scale-95 transition-transform">
                    <ShoppingBag className="w-5 h-5" />
                    Agregar
                  </button>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
