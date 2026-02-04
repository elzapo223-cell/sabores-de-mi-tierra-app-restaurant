import React, { useState } from 'react';
import { motion } from 'framer-motion';

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'burgers', label: 'Hamburguesas' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'drinks', label: 'Bebidas' },
  { id: 'desserts', label: 'Postres' },
];

export default function Demo28MenuFilter() {
  const [active, setActive] = useState('all');

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8 font-sans">
      <div className="bg-white p-4 rounded-full shadow-2xl flex gap-2 relative">
        
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={`relative z-10 px-6 py-3 rounded-full text-sm font-bold transition-colors duration-300 ${
              active === cat.id ? 'text-white' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {cat.label}
            
            {active === cat.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-orange-500 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}

      </div>
    </div>
  );
}
