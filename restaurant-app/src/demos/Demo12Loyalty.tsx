import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Star } from 'lucide-react';

export default function Demo12Loyalty() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center font-sans p-8 perspective-1000">
      <div className="relative w-80 h-[480px] perspective-1000 group cursor-pointer" onClick={() => setFlipped(!flipped)}>
        <motion.div
          className="w-full h-full relative preserve-3d transition-all duration-700"
          animate={{ rotateY: flipped ? 180 : 0 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* FRENTE */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 text-white shadow-2xl backface-hidden flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div>
              <h3 className="text-2xl font-black uppercase tracking-widest mb-1">Sabores Club</h3>
              <p className="text-white/80 text-sm font-medium">Miembro Gold</p>
            </div>

            <div className="text-center">
              <div className="text-6xl font-black mb-2">1,250</div>
              <div className="text-sm font-bold uppercase tracking-widest text-white/60">Puntos Acumulados</div>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Titular</div>
                <div className="font-bold text-lg">Ivan Quiroz</div>
              </div>
              <Star className="w-8 h-8 text-yellow-300 fill-yellow-300" />
            </div>
          </div>

          {/* REVERSO */}
          <div 
            className="absolute inset-0 bg-white rounded-3xl p-6 text-slate-900 shadow-2xl backface-hidden flex flex-col items-center justify-center"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <h3 className="text-xl font-black uppercase tracking-widest mb-8">Escanea tu Código</h3>
            
            <div className="bg-slate-900 p-4 rounded-2xl mb-8">
              <QrCode className="w-32 h-32 text-white" />
            </div>

            <p className="text-center text-sm text-slate-500 font-medium px-4">
              Presenta este código en caja para acumular puntos en cada compra.
            </p>
          </div>
        </motion.div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
}
