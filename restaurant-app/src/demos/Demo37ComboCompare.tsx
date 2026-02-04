import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Star, Zap, Crown } from 'lucide-react';

const combos = [
  { 
    id: 1, 
    name: 'Básico', 
    price: 25000, 
    features: [true, true, false, false, false], 
    color: 'bg-white',
    icon: Star,
    badge: null
  },
  { 
    id: 2, 
    name: 'Pareja', 
    price: 45000, 
    features: [true, true, true, false, true], 
    color: 'bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-500', 
    popular: true,
    icon: Zap,
    badge: 'Más Vendido'
  },
  { 
    id: 3, 
    name: 'Familiar', 
    price: 80000, 
    features: [true, true, true, true, true], 
    color: 'bg-slate-900 text-white', 
    popular: false,
    icon: Crown,
    badge: 'Premium'
  },
];

const featureNames = ['Hamburguesa Doble', 'Papas Grandes', 'Bebida 1.5L', 'Postre Casero', 'Salsas Ilimitadas'];

export default function Demo37ComboCompare() {
  const [selectedId, setSelectedId] = useState<number | null>(2);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl items-center justify-center">
        {combos.map((combo) => {
          const Icon = combo.icon;
          const isDark = combo.id === 3;
          const isSelected = selectedId === combo.id;

          return (
            <motion.div
              key={combo.id}
              layout
              onClick={() => setSelectedId(combo.id)}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: isSelected ? 1.05 : 1, 
                opacity: 1,
                y: isSelected ? -10 : 0
              }}
              whileHover={{ scale: isSelected ? 1.05 : 1.02 }}
              className={`flex-1 w-full rounded-[2rem] p-8 shadow-2xl relative cursor-pointer transition-all duration-300 ${combo.color} ${isSelected ? 'ring-4 ring-orange-500/20 z-10' : 'opacity-80 grayscale-[0.3] hover:grayscale-0'}`}
            >
              {combo.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2">
                  <Icon className="w-3 h-3" /> {combo.badge}
                </div>
              )}
              
              <div className="text-center mb-6 mt-2">
                <div className={`w-12 h-12 mx-auto rounded-2xl flex items-center justify-center mb-4 ${isDark ? 'bg-white/10 text-orange-400' : 'bg-orange-100 text-orange-600'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={`text-2xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{combo.name}</h3>
                <div className={`text-4xl font-black ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>
                  ${combo.price.toLocaleString()}
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                {featureNames.map((feat, i) => (
                  <div key={i} className={`flex items-center justify-between border-b pb-3 last:border-0 ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
                    <span className={`text-sm font-bold ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>{feat}</span>
                    {combo.features[i] ? (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white shadow-sm">
                        <Check className="w-3 h-3" />
                      </div>
                    ) : (
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isDark ? 'bg-white/5 text-slate-600' : 'bg-slate-100 text-slate-300'}`}>
                        <X className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${
                isDark 
                  ? 'bg-white text-slate-900 hover:bg-slate-200' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}>
                {isSelected ? 'Seleccionado' : 'Elegir Combo'}
                {isSelected && <Check className="w-4 h-4" />}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
