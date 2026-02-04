import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, ArrowUpRight, History } from 'lucide-react';

export default function Demo31Wallet() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 font-sans">
      <div className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden p-6">
        
        <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
          <Wallet className="w-6 h-6 text-orange-500" /> Mi Billetera
        </h2>

        {/* Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl shadow-slate-900/20 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Saldo Disponible</p>
            <h3 className="text-4xl font-black mb-8">$125.000</h3>
            <div className="flex justify-between items-end">
              <div className="flex gap-2">
                <div className="w-8 h-5 bg-white/20 rounded" />
                <div className="w-8 h-5 bg-white/20 rounded" />
              </div>
              <p className="font-mono text-sm opacity-80">•••• 4829</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-8">
          <button className="flex-1 py-3 bg-orange-50 text-orange-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-100 transition-colors">
            <ArrowUpRight className="w-4 h-4" /> Recargar
          </button>
          <button className="flex-1 py-3 bg-slate-50 text-slate-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors">
            <History className="w-4 h-4" /> Historial
          </button>
        </div>

        {/* Transactions */}
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Movimientos Recientes</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-xs">
                  🍔
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Compra en Local</p>
                  <p className="text-xs text-slate-400">Hoy, 12:30 PM</p>
                </div>
              </div>
              <span className="font-black text-slate-900 text-sm">-$24.500</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
