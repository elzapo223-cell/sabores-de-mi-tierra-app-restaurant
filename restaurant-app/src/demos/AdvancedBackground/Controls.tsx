import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Activity, Layers, Palette, Zap } from 'lucide-react';

interface ControlsProps {
  config: any;
  setConfig: (config: any) => void;
  fps: number;
}

export default function Controls({ config, setConfig, fps }: ControlsProps) {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <motion.div 
      className="absolute top-4 right-4 z-50 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white p-4 rounded-2xl shadow-2xl w-80 font-sans"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold flex items-center gap-2">
          <Settings className="w-4 h-4 text-orange-500" />
          Configuración
        </h3>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs bg-slate-800 px-2 py-1 rounded hover:bg-slate-700 transition-colors"
        >
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>

      {isOpen && (
        <div className="space-y-6">
          {/* Monitor de Rendimiento */}
          <div className="bg-slate-800 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-400" />
              <span className="text-xs font-medium text-slate-400">Rendimiento</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-lg font-mono font-bold ${fps < 30 ? 'text-red-500' : fps < 50 ? 'text-yellow-500' : 'text-green-500'}`}>
                {fps} FPS
              </span>
            </div>
          </div>

          {/* Selector de Modo */}
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
              <Layers className="w-3 h-3" />
              Modo Visual
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['mesh', 'network', 'morph'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setConfig({ ...config, activeMode: mode })}
                  className={`text-xs py-2 rounded-lg border transition-all ${
                    config.activeMode === mode 
                      ? 'bg-orange-600 border-orange-500 text-white' 
                      : 'bg-slate-800 border-transparent text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Velocidad</span>
                <span>{config.speed}x</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={config.speed}
                onChange={(e) => setConfig({ ...config, speed: parseFloat(e.target.value) })}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Densidad</span>
                <span>{config.density * 100}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2"
                step="0.1"
                value={config.density}
                onChange={(e) => setConfig({ ...config, density: parseFloat(e.target.value) })}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
          </div>

          {/* Paleta de Colores */}
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
              <Palette className="w-3 h-3" />
              Paleta
            </label>
            <div className="flex gap-2">
              {config.colors.map((color: string, idx: number) => (
                <div 
                  key={idx}
                  className="w-6 h-6 rounded-full border-2 border-slate-600 shadow-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
              <button 
                onClick={() => setConfig({ 
                  ...config, 
                  colors: ['#ef4444', '#3b82f6', '#10b981'] // Random preset
                })}
                className="text-xs text-orange-500 hover:text-orange-400 ml-auto"
              >
                Random
              </button>
            </div>
          </div>

          {/* Modos Interactivos */}
          <div className="pt-4 border-t border-slate-800">
             <label className="flex items-center gap-2 cursor-pointer group">
               <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${config.interactive ? 'bg-green-500' : 'bg-slate-700'}`}>
                 <div className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform ${config.interactive ? 'translate-x-4' : 'translate-x-0'}`} />
               </div>
               <span className="text-xs text-slate-300 group-hover:text-white transition-colors flex items-center gap-1">
                 <Zap className="w-3 h-3" />
                 Reactivo al Cursor
               </span>
             </label>
          </div>

        </div>
      )}
    </motion.div>
  );
}
