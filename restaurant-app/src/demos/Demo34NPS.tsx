import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faces = [
  { val: 1, emoji: '😡', color: 'bg-red-500' },
  { val: 2, emoji: '😕', color: 'bg-orange-500' },
  { val: 3, emoji: '😐', color: 'bg-yellow-500' },
  { val: 4, emoji: '🙂', color: 'bg-lime-500' },
  { val: 5, emoji: '😁', color: 'bg-green-500' },
];

export default function Demo34NPS() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 font-sans">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl text-center max-w-lg w-full">
        <h2 className="text-2xl font-black text-slate-900 mb-2">¿Recomendarías Sabores?</h2>
        <p className="text-slate-500 mb-10">Del 1 al 5, ¿qué tan probable es?</p>

        <div className="flex justify-between items-center mb-8 bg-slate-50 p-2 rounded-full">
          {faces.map((face) => (
            <motion.button
              key={face.val}
              onClick={() => setSelected(face.val)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all ${
                selected === face.val ? 'bg-white shadow-lg scale-125' : 'grayscale opacity-50 hover:grayscale-0 hover:opacity-100'
              }`}
            >
              {face.emoji}
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <textarea 
                placeholder="Cuéntanos más (opcional)..." 
                className="w-full bg-slate-100 rounded-2xl p-4 mb-4 outline-none focus:ring-2 focus:ring-orange-200 text-slate-700 font-medium resize-none h-32"
              />
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg">
                Enviar Feedback
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
