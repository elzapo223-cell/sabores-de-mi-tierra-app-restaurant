import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const floatingItems = [
  { 
    id: 1, 
    src: '/assets/3d-floating/burger.png', 
    className: 'absolute -top-12 -left-12 w-24 h-24 drop-shadow-2xl',
    delay: 0 
  },
  { 
    id: 2, 
    src: '/assets/3d-floating/pizza.png', 
    className: 'absolute -top-16 -right-16 w-28 h-28 drop-shadow-2xl',
    delay: 1 
  },
  { 
    id: 3, 
    src: '/assets/3d-floating/hot-dog.png', 
    className: 'absolute -bottom-12 -left-16 w-24 h-24 drop-shadow-2xl',
    delay: 2 
  },
  { 
    id: 4, 
    src: '/assets/3d-floating/dr-pepper.png', 
    className: 'absolute -bottom-10 -right-12 w-20 h-20 drop-shadow-2xl',
    delay: 1.5 
  }
];

export default function Demo9EmptyStates() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8 font-sans overflow-hidden">
      <div className="text-center relative z-10">
        <div className="relative w-64 h-64 mx-auto mb-12">
          {/* Círculos de Fondo Animados */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute inset-0 bg-orange-100 rounded-full blur-3xl"
          />
          
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {/* SVG Animado Central */}
            <svg viewBox="0 0 200 200" className="w-48 h-48 text-orange-500 fill-current opacity-20">
              <circle cx="100" cy="100" r="80" />
            </svg>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute z-20"
            >
              <ShoppingCart className="w-24 h-24 text-slate-800" />
            </motion.div>

            {/* Objetos 3D Flotantes */}
            {floatingItems.map((item) => (
              <motion.img
                key={item.id}
                src={item.src}
                alt="3d-food"
                className={`object-contain ${item.className}`}
                initial={{ y: 0, rotateY: 0 }}
                animate={{ 
                  y: [0, -15, 0],
                  rotateY: [-10, 10, -10],
                  filter: ["drop-shadow(0 10px 10px rgba(0,0,0,0.1))", "drop-shadow(0 20px 20px rgba(0,0,0,0.2))", "drop-shadow(0 10px 10px rgba(0,0,0,0.1))"]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4, 
                  ease: "easeInOut",
                  delay: item.delay 
                }}
              />
            ))}
          </div>
        </div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-black text-slate-900 mb-4"
        >
          Tu carrito está vacío
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-slate-500 text-lg mb-8 max-w-sm mx-auto"
        >
          Parece que aún no has elegido tu antojo de hoy. ¡Nuestras salchipapas te esperan!
        </motion.p>

        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 0.4 }}
          className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-orange-200 hover:shadow-orange-300 transition-shadow"
        >
          Ver Menú
        </motion.button>
      </div>
    </div>
  );
}
