import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Clock, Check } from 'lucide-react';

const tables = [
  { id: 1, type: '2', status: 'available', x: 20, y: 20 },
  { id: 2, type: '2', status: 'occupied', x: 20, y: 50 },
  { id: 3, type: '4', status: 'available', x: 50, y: 20 },
  { id: 4, type: '4', status: 'available', x: 50, y: 50 },
  { id: 5, type: '6', status: 'reserved', x: 80, y: 35 },
];

export default function Demo25Reservation() {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8 font-sans">
      <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-4xl shadow-2xl flex flex-col md:flex-row gap-8 overflow-hidden">
        
        {/* Map Area */}
        <div className="flex-1 bg-slate-100 rounded-3xl p-8 relative min-h-[400px] border border-slate-200">
          <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-slate-500 shadow-sm">
            Terraza Principal
          </div>
          
          {/* Tables */}
          {tables.map((table) => (
            <motion.button
              key={table.id}
              onClick={() => table.status === 'available' && setSelectedTable(table.id)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={table.status === 'available' ? { scale: 1.1 } : {}}
              className={`absolute w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all border-4 ${
                selectedTable === table.id 
                  ? 'bg-orange-500 border-orange-200 text-white z-20' 
                  : table.status === 'available' 
                    ? 'bg-white border-white text-slate-900 cursor-pointer hover:border-orange-200' 
                    : 'bg-slate-300 border-slate-300 text-slate-400 cursor-not-allowed opacity-70'
              }`}
              style={{ left: `${table.x}%`, top: `${table.y}%` }}
            >
              <span className="font-black">{table.id}</span>
              {selectedTable === table.id && (
                <motion.div 
                  layoutId="check"
                  className="absolute -top-2 -right-2 bg-green-500 text-white p-1 rounded-full shadow-sm"
                >
                  <Check className="w-3 h-3" />
                </motion.div>
              )}
            </motion.button>
          ))}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 flex gap-4 text-xs font-bold text-slate-500">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-white border border-slate-200" /> Disponible</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-300" /> Ocupado</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500" /> Selección</div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="w-full md:w-80 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Reserva tu Mesa</h2>
            <p className="text-slate-500 mb-8">Selecciona una mesa disponible en el mapa.</p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Calendar className="w-6 h-6 text-orange-500" />
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Fecha</div>
                  <div className="font-bold text-slate-900">Hoy, 24 Oct</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Clock className="w-6 h-6 text-orange-500" />
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Hora</div>
                  <div className="font-bold text-slate-900">08:00 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Users className="w-6 h-6 text-orange-500" />
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Personas</div>
                  <div className="font-bold text-slate-900">2 Adultos</div>
                </div>
              </div>
            </div>
          </div>

          <button 
            disabled={!selectedTable}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl mt-8"
          >
            Confirmar Mesa #{selectedTable || '-'}
          </button>
        </div>

      </div>
    </div>
  );
}
