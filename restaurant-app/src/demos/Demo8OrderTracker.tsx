import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Bike, CheckCircle, Clock } from 'lucide-react';

const steps = [
  { id: 1, label: 'Confirmado', icon: CheckCircle },
  { id: 2, label: 'Preparando', icon: ChefHat },
  { id: 3, label: 'En Camino', icon: Bike },
  { id: 4, label: 'Entregado', icon: Clock },
];

export default function Demo8OrderTracker() {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < 4 ? prev + 1 : 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8 font-sans">
      <div className="bg-slate-800 p-12 rounded-[3rem] shadow-2xl border border-slate-700 w-full max-w-lg">
        <h2 className="text-3xl font-black text-white mb-2">Pedido #2938</h2>
        <p className="text-slate-400 mb-10">Llegada estimada: 8:45 PM</p>

        <div className="relative">
          {/* Línea Base */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-700 rounded-full" />
          
          {/* Línea de Progreso Animada */}
          <motion.div 
            className="absolute left-8 top-0 w-1 bg-orange-500 rounded-full z-10"
            initial={{ height: '0%' }}
            animate={{ height: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />

          <div className="space-y-12 relative z-20">
            {steps.map((step, idx) => {
              const isActive = step.id <= currentStep;
              const isCurrent = step.id === currentStep;
              
              return (
                <div key={step.id} className="flex items-center gap-6">
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center border-4 transition-colors duration-500 ${
                      isActive 
                        ? 'bg-orange-500 border-orange-600 text-white shadow-lg shadow-orange-900/50' 
                        : 'bg-slate-800 border-slate-600 text-slate-500'
                    }`}
                    animate={{ scale: isCurrent ? 1.1 : 1 }}
                  >
                    <step.icon className="w-8 h-8" />
                  </motion.div>
                  
                  <div>
                    <h3 className={`text-xl font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-600'}`}>
                      {step.label}
                    </h3>
                    {isCurrent && (
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-orange-400 text-sm font-medium mt-1"
                      >
                        Procesando ahora...
                      </motion.p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
