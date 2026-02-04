import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Info } from 'lucide-react';

const ingredients = [
  { id: 1, name: 'Pan Brioche Artesanal', desc: 'Horneado diariamente, suave y dorado.', color: 'bg-yellow-100 text-yellow-700' },
  { id: 2, name: 'Doble Carne Angus', desc: '150g de carne premium, jugosa y en su punto.', color: 'bg-red-100 text-red-700' },
  { id: 3, name: 'Queso Cheddar Fundido', desc: 'Doble capa de queso madurado 6 meses.', color: 'bg-orange-100 text-orange-700' },
  { id: 4, name: 'Vegetales Frescos', desc: 'Lechuga crespa, tomate milano y cebolla morada.', color: 'bg-green-100 text-green-700' },
  { id: 5, name: 'Salsa de la Casa', desc: 'Nuestra receta secreta con un toque ahumado.', color: 'bg-orange-50 text-orange-600' }
];

export default function Demo24Ingredients() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 font-sans">
      <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 max-w-4xl w-full flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
        
        {/* Background Blob */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full blur-[100px] -z-0 pointer-events-none" />

        {/* Product Image Area */}
        <div className="flex-1 relative z-10 flex flex-col items-center">
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
            >
                <img 
                    src="/assets/3d-floating/burger.png" 
                    alt="Burger" 
                    className="w-80 h-80 object-contain drop-shadow-2xl"
                />
                
                {/* Interactive Dots */}
                {ingredients.map((ing, i) => {
                    // Positioning dots roughly around the burger (simulated)
                    const positions = [
                        { top: '10%', left: '50%' }, // Pan
                        { top: '40%', left: '20%' }, // Carne
                        { top: '50%', right: '20%' }, // Queso
                        { bottom: '20%', left: '30%' }, // Vegetales
                        { bottom: '10%', right: '40%' } // Salsa
                    ];
                    const pos = positions[i] || { top: '50%', left: '50%' };

                    return (
                        <motion.button
                            key={ing.id}
                            style={pos}
                            className={`absolute w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-orange-500 z-20 ${activeId === ing.id ? 'scale-125 ring-4 ring-orange-200' : ''}`}
                            whileHover={{ scale: 1.1 }}
                            onClick={() => setActiveId(activeId === ing.id ? null : ing.id)}
                        >
                            <div className={`w-3 h-3 rounded-full bg-orange-500 ${activeId === ing.id ? 'animate-pulse' : ''}`} />
                        </motion.button>
                    );
                })}
            </motion.div>
        </div>

        {/* Info Area */}
        <div className="flex-1 z-10 w-full">
            <h2 className="text-3xl font-black text-slate-900 mb-2">La "Master" Burger</h2>
            <p className="text-slate-500 mb-8">Descubre qué la hace tan especial.</p>

            <div className="space-y-3">
                {ingredients.map((ing) => (
                    <motion.div
                        key={ing.id}
                        layout
                        onClick={() => setActiveId(activeId === ing.id ? null : ing.id)}
                        className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                            activeId === ing.id 
                                ? 'bg-white border-orange-200 shadow-lg' 
                                : 'bg-slate-50 border-transparent hover:bg-slate-100'
                        }`}
                    >
                        <div className="flex justify-between items-center">
                            <h3 className={`font-bold ${activeId === ing.id ? 'text-orange-600' : 'text-slate-700'}`}>
                                {ing.name}
                            </h3>
                            {activeId === ing.id ? (
                                <ChevronDown className="w-5 h-5 text-orange-500 rotate-180 transition-transform" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400" />
                            )}
                        </div>
                        <AnimatePresence>
                            {activeId === ing.id && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="text-sm text-slate-500 mt-2 pt-2 border-t border-slate-100">
                                        {ing.desc}
                                    </p>
                                    <div className={`mt-3 inline-block px-3 py-1 rounded-full text-xs font-bold ${ing.color}`}>
                                        Ingrediente Premium
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}
