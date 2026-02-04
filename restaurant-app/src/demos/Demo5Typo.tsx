import React, { useEffect } from 'react';
// @ts-ignore
import Splitting from 'splitting';
import 'splitting/dist/splitting.css';
import 'splitting/dist/splitting-cells.css';
import { Award, Users, Utensils } from 'lucide-react';

export default function Demo5Typo() {
  useEffect(() => {
    Splitting({ target: '[data-splitting]', by: 'chars' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center justify-center p-8 font-sans overflow-hidden">
      
      {/* Sección de Título Animado */}
      <div className="text-center mb-20 relative">
        <h2 
          data-splitting 
          className="text-6xl md:text-8xl font-black text-slate-900 uppercase tracking-tighter splitting-headline"
        >
          Nuestra Pasión
        </h2>
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-2 bg-orange-500 rounded-full" />
      </div>

      {/* Métricas Animadas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl w-full">
        <MetricCard 
          icon={Users} 
          value="10k+" 
          label="Clientes Felices" 
          delay={0}
        />
        <MetricCard 
          icon={Utensils} 
          value="50+" 
          label="Platos Únicos" 
          delay={200}
        />
        <MetricCard 
          icon={Award} 
          value="#1" 
          label="Sabor del Valle" 
          delay={400}
        />
      </div>

      <style>{`
        /* Animación personalizada para Splitting.js */
        .splitting-headline .char {
          animation: slide-up-char 0.8s cubic-bezier(0.5, 0, 0.5, 1) both;
          animation-delay: calc(30ms * var(--char-index));
          color: transparent;
          background: linear-gradient(to bottom, #0f172a 50%, #ea580c 50%);
          background-size: 100% 200%;
          background-position: 0 0;
          -webkit-background-clip: text;
          background-clip: text;
          transition: background-position 0.5s;
        }

        .splitting-headline:hover .char {
          background-position: 0 100%;
        }

        @keyframes slide-up-char {
          from {
            opacity: 0;
            transform: translateY(100%) rotateX(-90deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }

        /* Animación de Tarjetas */
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-card {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}

function MetricCard({ icon: Icon, value, label, delay }: { icon: any, value: string, label: string, delay: number }) {
  return (
    <div 
      className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-100 text-center border border-slate-50 hover:-translate-y-2 transition-transform duration-300 anim-card opacity-0"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-orange-600 animate-pulse-soft">
        <Icon className="w-8 h-8" />
      </div>
      <div className="text-4xl font-black text-slate-900 mb-2">{value}</div>
      <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</div>
    </div>
  );
}
