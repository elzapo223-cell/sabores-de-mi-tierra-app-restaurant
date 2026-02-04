import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ScanLine, Smartphone } from 'lucide-react';

export default function Demo30QRMenu() {
  const [scanning, setScanning] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (scanning) {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setScanning(false);
            return 100;
          }
          return p + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [scanning]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center font-sans p-8">
      <div className="relative w-full max-w-sm h-[600px] bg-slate-900 rounded-[3rem] overflow-hidden border-8 border-slate-800 shadow-2xl">
        
        {scanning ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Camera Feed Simulation */}
            <div className="absolute inset-0 bg-slate-800 opacity-50" />
            <img 
              src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=500" 
              className="absolute inset-0 w-full h-full object-cover opacity-30" 
              alt="Table"
            />
            
            <div className="relative z-10 w-64 h-64 border-2 border-white/50 rounded-3xl flex items-center justify-center overflow-hidden">
              <motion.div 
                animate={{ y: [-100, 100, -100] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-full h-1 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.8)]"
              />
              <ScanLine className="absolute text-white/20 w-32 h-32" />
            </div>
            
            <p className="relative z-10 text-white font-bold mt-8 animate-pulse">Escaneando código QR...</p>
            <div className="relative z-10 w-48 h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-75"
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-white flex flex-col"
          >
            {/* Menu AR Overlay */}
            <div className="h-48 bg-orange-500 relative flex items-end p-6">
              <h2 className="text-3xl font-black text-white leading-tight">¡Bienvenido a<br/>La Mesa 4!</h2>
            </div>
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-16 h-16 bg-slate-200 rounded-xl" />
                  <div>
                    <div className="w-32 h-4 bg-slate-200 rounded mb-2" />
                    <div className="w-20 h-3 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => { setScanning(true); setProgress(0); }}
              className="m-6 py-4 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-widest"
            >
              Escanear Nuevo
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
}
