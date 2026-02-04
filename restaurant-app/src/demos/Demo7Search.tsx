import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Clock, ArrowRight } from 'lucide-react';

export default function Demo7Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-8 font-sans">
      <motion.div 
        layout
        className={`bg-white rounded-[2rem] shadow-2xl shadow-orange-900/10 overflow-hidden relative ${isOpen ? 'w-full max-w-2xl h-[400px]' : 'w-16 h-16 cursor-pointer'}`}
        onClick={() => !isOpen && setIsOpen(true)}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <div className="absolute top-0 left-0 w-full p-4 flex items-center">
          <Search className={`w-8 h-8 text-orange-500 shrink-0 ml-0 transition-all duration-300 ${isOpen ? 'translate-x-4' : 'translate-x-0'}`} />
          
          <motion.input 
            layout
            type="text"
            placeholder="Buscar hamburguesa, bebida..."
            className={`w-full h-full bg-transparent outline-none text-xl font-bold text-slate-800 placeholder:text-slate-300 ml-8 ${!isOpen && 'cursor-pointer pointer-events-none'}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus={isOpen}
          />

          {isOpen && (
            <button 
              onClick={(e) => { e.stopPropagation(); setIsOpen(false); setQuery(''); }}
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors absolute right-4 top-4"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
          )}
        </div>

        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-20 px-8 pb-8 space-y-6"
          >
            <div className="space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Recientes</h3>
              <div className="flex flex-wrap gap-2">
                {['Salchipapa Costeña', 'Coca Cola Zero', 'Perro Suizo'].map(item => (
                  <button key={item} className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-orange-50 text-slate-600 hover:text-orange-600 rounded-xl text-sm font-bold transition-colors">
                    <Clock className="w-3 h-3" /> {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Sugerencias</h3>
              <div className="space-y-2">
                {[
                  { name: 'Hamburguesa Doble', price: '$25.000' },
                  { name: 'Maicitos Gratinados', price: '$18.000' }
                ].map(item => (
                  <div key={item.name} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl group cursor-pointer">
                    <span className="font-bold text-slate-700 group-hover:text-orange-600 transition-colors">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-400">{item.price}</span>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
