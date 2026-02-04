import React from 'react';
// @ts-ignore
import { motion } from 'framer-motion';
import { MapPin, Navigation, Bike, Star } from 'lucide-react';

export default function Demo27DeliveryMap() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 font-sans">
      <div className="w-full max-w-sm bg-white rounded-[3rem] shadow-2xl overflow-hidden relative h-[600px]">
        
        {/* Map Background (Simulated) */}
        <div className="absolute inset-0 bg-slate-200">
          {/* Roads */}
          <div className="absolute top-0 left-1/3 w-8 h-full bg-white border-x-4 border-slate-300" />
          <div className="absolute top-1/2 left-0 w-full h-8 bg-white border-y-4 border-slate-300" />
          <div className="absolute top-1/4 right-0 w-2/3 h-8 bg-white border-y-4 border-slate-300 rotate-12 origin-left" />
          
          {/* Buildings */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-slate-300 rounded-lg" />
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-slate-300 rounded-lg" />
          <div className="absolute top-40 right-20 w-16 h-16 bg-slate-300 rounded-lg" />
        </div>

        {/* Path & Biker */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path 
            id="route"
            d="M 130 0 V 300 H 280" 
            fill="none" 
            stroke="#f97316" 
            strokeWidth="4" 
            strokeDasharray="8 4"
            className="drop-shadow-md"
          />
        </svg>

        <motion.div
          className="absolute z-20"
          animate={{ 
            offsetDistance: ["0%", "100%"],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ 
            offsetPath: `path("M 130 -50 V 300 H 400")`,
          }}
        >
          <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-xl -ml-6 -mt-6">
            <Bike className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Pins */}
        <div className="absolute top-[280px] right-[50px] z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping absolute inset-0" />
            <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white relative z-10" />
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-md text-[10px] font-bold shadow-md whitespace-nowrap">
              Tu Ubicación
            </div>
          </div>
        </div>

        {/* Bottom Card */}
        <div className="absolute bottom-0 left-0 right-0 bg-white p-6 rounded-t-[2.5rem] shadow-lg z-30">
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6" />
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-orange-100 rounded-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Jorge Repartidor</h3>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Star className="w-3 h-3 text-yellow-400 fill-current" /> 4.9 • Placa ABC-123
              </div>
            </div>
            <div className="ml-auto flex flex-col items-end">
              <span className="text-xl font-black text-slate-900">5 min</span>
              <span className="text-xs text-slate-400 font-bold">Llegada</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm">Llamar</button>
            <button className="flex-1 py-3 bg-slate-100 text-slate-900 rounded-xl font-bold text-sm">Mensaje</button>
          </div>
        </div>

      </div>
    </div>
  );
}
