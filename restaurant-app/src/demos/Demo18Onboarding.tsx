import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';
// En un proyecto real, importaríamos archivos JSON locales. 
// Para esta demo usaremos SVGs animados simples como placeholder de Lottie.

const steps = [
  {
    id: 1,
    title: "Explora el Menú",
    desc: "Descubre nuestra variedad de platos auténticos y antojitos locales.",
    color: "bg-orange-500",
    icon: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-white">
        <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.2" />
        <path d="M30 50h40M50 30v40" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Personaliza tu Pedido",
    desc: "Añade ingredientes extra y adapta cada plato a tu gusto.",
    color: "bg-red-500",
    icon: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-white">
        <rect x="25" y="25" width="50" height="50" rx="10" fill="currentColor" opacity="0.2" />
        <circle cx="65" cy="35" r="10" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Entrega Rápida",
    desc: "Recibe tu comida caliente y fresca en la puerta de tu casa.",
    color: "bg-slate-900",
    icon: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-white">
        <path d="M20 50l20 20l40-40" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
      </svg>
    )
  }
];

export default function Demo18Onboarding() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent(c => Math.min(c + 1, steps.length - 1));
  
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-sm h-[600px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col">
        
        {/* Fondo Animado */}
        <motion.div 
          className={`absolute inset-0 z-0 transition-colors duration-500 ${steps[current].color}`}
          initial={false}
          animate={{ backgroundColor: steps[current].color === 'bg-orange-500' ? '#f97316' : steps[current].color === 'bg-red-500' ? '#ef4444' : '#0f172a' }}
        />

        {/* Contenido */}
        <div className="flex-1 relative z-10 flex flex-col items-center justify-center p-8 text-center text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="space-y-8"
            >
              <div className="animate-float">
                {steps[current].icon}
              </div>
              <div>
                <h2 className="text-3xl font-black mb-4 leading-tight">{steps[current].title}</h2>
                <p className="text-white/80 font-medium leading-relaxed">{steps[current].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controles Inferiores */}
        <div className="p-8 relative z-10 flex justify-between items-center bg-white rounded-t-[2.5rem]">
          
          {/* Indicadores */}
          <div className="flex gap-2">
            {steps.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-slate-900' : 'w-2 bg-slate-200'}`} 
              />
            ))}
          </div>

          {/* Botón Next */}
          <button 
            onClick={next}
            className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
          >
            {current === steps.length - 1 ? <Check className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
          </button>
        </div>

      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
