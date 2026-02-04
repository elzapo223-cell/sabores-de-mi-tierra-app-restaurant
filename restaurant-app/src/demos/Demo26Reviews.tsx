import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const reactions = [
  { value: 1, emoji: '😠', label: 'Terrible', color: 'bg-red-500' },
  { value: 2, emoji: '😞', label: 'Malo', color: 'bg-orange-500' },
  { value: 3, emoji: '😐', label: 'Regular', color: 'bg-yellow-500' },
  { value: 4, emoji: '😊', label: 'Bueno', color: 'bg-lime-500' },
  { value: 5, emoji: '🤩', label: '¡Excelente!', color: 'bg-green-500' },
];

export default function Demo26Reviews() {
  const [rating, setRating] = useState(3);
  const currentReaction = reactions.find(r => r.value === rating) || reactions[2];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8 font-sans">
      <div className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl text-center relative overflow-hidden">
        
        {/* Dynamic Background */}
        <motion.div 
          animate={{ backgroundColor: currentReaction.color }}
          className="absolute top-0 left-0 w-full h-2 bg-slate-200"
        />

        <h2 className="text-2xl font-black text-slate-900 mb-2">¿Qué tal tu comida?</h2>
        <p className="text-slate-500 mb-10">Tu opinión nos ayuda a mejorar.</p>

        {/* Emoji Display */}
        <div className="h-32 flex items-center justify-center mb-8">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={rating}
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-8xl drop-shadow-xl"
            >
              {currentReaction.emoji}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Label */}
        <motion.div 
          key={`label-${rating}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-xl font-black mb-8 uppercase tracking-widest ${currentReaction.color.replace('bg-', 'text-')}`}
        >
          {currentReaction.label}
        </motion.div>

        {/* Slider */}
        <div className="relative h-12 bg-slate-100 rounded-full mb-8 flex items-center px-2">
          {/* Track background */}
          <div className="absolute left-2 right-2 h-2 bg-slate-200 rounded-full z-0" />
          
          {/* Interactive Steps */}
          <div className="relative z-10 w-full flex justify-between px-2">
            {reactions.map((r) => (
              <button
                key={r.value}
                onClick={() => setRating(r.value)}
                className={`w-4 h-4 rounded-full transition-all ${
                  rating >= r.value ? currentReaction.color : 'bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Slider Thumb */}
          <input 
            type="range" 
            min="1" 
            max="5" 
            step="1"
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          />
        </div>

        <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg">
          Enviar Reseña
        </button>

      </div>
    </div>
  );
}
