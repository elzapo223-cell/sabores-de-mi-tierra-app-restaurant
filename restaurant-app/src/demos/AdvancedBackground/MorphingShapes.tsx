import React from 'react';
import { motion } from 'framer-motion';

interface MorphingShapesProps {
  colors: string[];
  speed: number;
}

export default function MorphingShapes({ colors, speed }: MorphingShapesProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60">
      {/* Filtro SVG para efecto 'Gooey' */}
      <svg className="hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0 filter url(#goo)">
        {/* Forma 1 */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{ backgroundColor: colors[0] }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 100, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 10 / speed,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
        
        {/* Forma 2 */}
        <motion.div
          className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{ backgroundColor: colors[1] || colors[0] }}
          animate={{
            x: [0, -70, 40, 0],
            y: [0, 80, -60, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 12 / speed,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />

        {/* Forma 3 */}
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{ backgroundColor: colors[2] || colors[0] }}
          animate={{
            x: [0, 50, -80, 0],
            y: [0, -40, 60, 0],
            scale: [1, 1.3, 0.7, 1],
          }}
          transition={{
            duration: 15 / speed,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
}
