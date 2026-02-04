import React, { useEffect, useRef } from 'react';
// @ts-ignore
import Typed from 'typed.js';
import { ChevronRight, Clock } from 'lucide-react';

export default function Demo1Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (typedRef.current) {
        const typed = new Typed(typedRef.current, {
        strings: ['Enamora', 'Sorprende', 'Deleita', 'Antoja'],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 2000,
        loop: true,
        showCursor: false
        });

        return () => {
        typed.destroy();
        };
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center relative overflow-hidden font-sans">
      {/* Fondo de ondas CSS puro (Animatiss concept) */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-200/40 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-200/40 rounded-full blur-[80px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge animado */}
        <div className="inline-flex items-center gap-2 bg-orange-50 px-6 py-2 rounded-full border border-orange-100 mb-8 animate-bounce" style={{ animationDuration: '3s' }}>
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
          <span className="text-xs font-black text-orange-700 uppercase tracking-widest">Sabores de mi Tierra</span>
        </div>

        {/* Titular con Typed.js */}
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-tight tracking-tight mb-6">
          Sabor que <br />
          <span className="text-orange-600 relative">
            <span ref={typedRef}></span>
            <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
            </svg>
          </span>
        </h1>

        <p className="text-xl text-slate-500 font-medium max-w-xl mx-auto mb-10 leading-relaxed">
          La auténtica sazón costeña, ahora con la tecnología más rápida de la ciudad. Pide en segundos, disfruta en minutos.
        </p>

        {/* Botones con Hover.css effects */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group relative bg-slate-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/20">
            <span className="relative z-10 flex items-center gap-3">
              Ordenar Ahora
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
          </button>
          
          <button className="flex items-center gap-3 px-8 py-4 rounded-full border-2 border-slate-200 text-slate-600 font-bold uppercase tracking-widest hover:border-orange-200 hover:text-orange-600 hover:bg-orange-50 transition-all">
            <Clock className="w-5 h-5" />
            Ver Menú
          </button>
        </div>
      </div>
    </div>
  );
}
