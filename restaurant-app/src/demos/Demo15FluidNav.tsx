import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Search, Heart, User, ShoppingBag } from 'lucide-react';

const tabs = [
  { id: 'home', icon: Home, label: 'Inicio' },
  { id: 'search', icon: Search, label: 'Buscar' },
  { id: 'cart', icon: ShoppingBag, label: 'Carrito' }, // Centro
  { id: 'likes', icon: Heart, label: 'Favoritos' },
  { id: 'profile', icon: User, label: 'Perfil' },
];

export default function Demo15FluidNav() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-slate-200 flex items-end justify-center pb-8 font-sans">
      <div className="bg-white px-6 py-4 rounded-[2.5rem] shadow-2xl shadow-slate-300 flex items-center gap-2 relative">
        
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative z-10 w-14 h-14 flex items-center justify-center rounded-full transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <tab.icon className={`w-6 h-6 ${isActive ? 'scale-110' : 'scale-100'} transition-transform duration-300`} />
              
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-slate-900 rounded-full -z-10 shadow-lg shadow-slate-900/30"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}

      </div>
    </div>
  );
}
