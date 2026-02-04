import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, AlertCircle, Info, Bell, MessageSquare, 
  ShieldAlert, RefreshCw, Calendar, User, Zap, X 
} from 'lucide-react';

type NotificationType = 
  | 'success' | 'error' | 'warning' | 'info' 
  | 'system' | 'reminder' | 'message' | 'profile' 
  | 'push' | 'security';

type Notification = {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  persistent?: boolean;
};

const notifConfig = {
  success: { icon: CheckCircle, color: 'bg-green-50 text-green-700 border-green-200', title: 'Éxito' },
  error: { icon: AlertCircle, color: 'bg-red-50 text-red-700 border-red-200', title: 'Error' },
  warning: { icon: AlertCircle, color: 'bg-yellow-50 text-yellow-700 border-yellow-200', title: 'Advertencia' },
  info: { icon: Info, color: 'bg-blue-50 text-blue-700 border-blue-200', title: 'Información' },
  system: { icon: RefreshCw, color: 'bg-slate-50 text-slate-700 border-slate-200', title: 'Sistema' },
  reminder: { icon: Calendar, color: 'bg-purple-50 text-purple-700 border-purple-200', title: 'Recordatorio' },
  message: { icon: MessageSquare, color: 'bg-pink-50 text-pink-700 border-pink-200', title: 'Nuevo Mensaje' },
  profile: { icon: User, color: 'bg-indigo-50 text-indigo-700 border-indigo-200', title: 'Perfil' },
  push: { icon: Zap, color: 'bg-orange-50 text-orange-700 border-orange-200', title: 'Notificación' },
  security: { icon: ShieldAlert, color: 'bg-rose-50 text-rose-700 border-rose-200', title: 'Seguridad' },
};

export default function Demo6Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [counter, setCounter] = useState(0);

  const addNotification = (type: NotificationType, persistent = false) => {
    const config = notifConfig[type];
    const newNotif: Notification = { 
      id: counter, 
      type, 
      title: config.title,
      message: `Ejemplo de notificación de ${config.title.toLowerCase()}.`,
      persistent 
    };
    
    setNotifications((prev) => [newNotif, ...prev].slice(0, 8));
    setCounter((prev) => prev + 1);
    
    if (!persistent) {
      setTimeout(() => removeNotification(newNotif.id), 5000);
    }
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 font-sans overflow-hidden">
      <div className="z-10 text-center space-y-8 max-w-4xl w-full">
        <h2 className="text-4xl font-black text-slate-900">Centro de Notificaciones</h2>
        <p className="text-slate-500 text-lg">Sistema robusto con 10 tipos de alertas y gestión de estados.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {(Object.keys(notifConfig) as NotificationType[]).map((type) => {
            const ConfigIcon = notifConfig[type].icon;
            return (
              <button 
                key={type}
                onClick={() => addNotification(type, type === 'security' || type === 'system')}
                className={`p-4 rounded-xl font-bold text-xs uppercase tracking-widest flex flex-col items-center gap-2 transition-transform hover:scale-105 border-2 ${notifConfig[type].color.replace('bg-', 'hover:bg-opacity-80 ')}`}
              >
                <ConfigIcon className="w-6 h-6" />
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenedor de Notificaciones */}
      <div className="fixed bottom-8 right-8 flex flex-col-reverse gap-3 z-50 pointer-events-none perspective-1000">
        <AnimatePresence mode='popLayout'>
          {notifications.map((n) => {
            const config = notifConfig[n.type];
            const Icon = config.icon;
            
            return (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, x: 100, scale: 0.9, rotateX: -15 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, x: 50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`pointer-events-auto w-96 p-4 rounded-2xl shadow-2xl border flex items-start gap-4 backdrop-blur-xl ${config.color}`}
              >
                <div className={`p-2 rounded-xl bg-white/50 shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 pt-0.5">
                  <h4 className="font-black text-sm mb-1">{n.title}</h4>
                  <p className="text-xs font-medium opacity-90 leading-relaxed">{n.message}</p>
                </div>
                <button 
                  onClick={() => removeNotification(n.id)} 
                  className="p-1.5 hover:bg-black/5 rounded-full -mr-2 -mt-2 transition-colors"
                >
                  <X className="w-4 h-4 opacity-50" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
