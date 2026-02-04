import React, { useState } from 'react';
import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement, 
  PointElement, 
  LineElement,
  RadialLinearScale,
  Filler
} from 'chart.js';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Star, 
  Calendar, 
  Download,
  ArrowRight,
  MoreHorizontal,
  Clock,
  Package,
  AlertTriangle,
  Target,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement, 
  PointElement, 
  LineElement,
  RadialLinearScale,
  Filler
);

// --- Mock Data ---
const revenueData = {
  labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  datasets: [
    {
      label: 'Esta Semana',
      data: [12500, 19200, 15800, 24500, 38000, 48500, 35000],
      backgroundColor: '#f97316',
      borderRadius: 6,
    },
    {
      label: 'Semana Pasada',
      data: [10000, 15000, 14000, 20000, 30000, 40000, 32000],
      backgroundColor: '#cbd5e1',
      borderRadius: 6,
      hidden: true,
    }
  ],
};

const radarData = {
  labels: ['Calidad Comida', 'Velocidad', 'Servicio', 'Ambiente', 'Precio'],
  datasets: [
    {
      label: 'Actual',
      data: [4.8, 4.2, 4.9, 4.5, 4.0],
      backgroundColor: 'rgba(249, 115, 22, 0.2)',
      borderColor: '#f97316',
      borderWidth: 2,
    },
    {
      label: 'Meta',
      data: [5.0, 4.8, 5.0, 4.8, 4.5],
      backgroundColor: 'rgba(15, 23, 42, 0.1)',
      borderColor: '#0f172a',
      borderWidth: 1,
      borderDash: [5, 5],
    }
  ],
};

const retentionData = {
  labels: ['Recurrentes', 'Nuevos'],
  datasets: [
    {
      data: [65, 35],
      backgroundColor: ['#0f172a', '#f97316'],
      borderWidth: 0,
    }
  ]
};

const productsData = [
  { id: 1, name: 'Hamburguesa Doble', sales: 145, revenue: '$3.6M', trend: '+12%' },
  { id: 2, name: 'Salchipapa Especial', sales: 120, revenue: '$2.8M', trend: '+5%' },
  { id: 3, name: 'Perro Caliente Suizo', sales: 98, revenue: '$1.9M', trend: '-2%' },
  { id: 4, name: 'Maicitos Gratinados', sales: 85, revenue: '$1.2M', trend: '+8%' },
];

const inventoryAlerts = [
  { id: 1, name: 'Pan Brioche', stock: 12, unit: 'unidades', status: 'critical' },
  { id: 2, name: 'Queso Cheddar', stock: 2.5, unit: 'kg', status: 'warning' },
  { id: 3, name: 'Salsa de la Casa', stock: 5, unit: 'lt', status: 'warning' },
];

const recentReviews = [
  { id: 1, user: 'Maria L.', rating: 5, text: '¡Excelente servicio y la comida deliciosa!', time: 'Hace 10 min' },
  { id: 2, user: 'Carlos R.', rating: 4, text: 'Muy bueno, pero tardaron un poco.', time: 'Hace 45 min' },
  { id: 3, user: 'Ana P.', rating: 5, text: 'El mejor lugar para comer en familia.', time: 'Hace 2 horas' },
];

const peakHoursData = {
  labels: ['12pm', '1pm', '2pm', '3pm', '6pm', '7pm', '8pm', '9pm'],
  datasets: [
    {
      label: 'Tráfico Promedio',
      data: [45, 80, 60, 30, 50, 85, 95, 70],
      borderColor: '#f97316',
      backgroundColor: 'rgba(249, 115, 22, 0.1)',
      fill: true,
      tension: 0.4,
    }
  ]
};

export default function Demo20Charts() {
  const [timeRange, setTimeRange] = useState('Semana');

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Business Intelligence</h2>
          <p className="text-slate-500 font-medium">Resumen de operaciones en tiempo real</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors shadow-sm">
            <Calendar className="w-4 h-4" />
            <span>Oct 24 - Oct 30</span>
          </button>
          <button className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-xl text-white font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
            <Download className="w-4 h-4" /> Exportar
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard 
          title="Ventas Totales" 
          value="$193.5M" 
          trend="+12.5%" 
          isPositive={true} 
          icon={DollarSign} 
          color="bg-orange-500"
        />
        <KPICard 
          title="Pedidos Completados" 
          value="1,248" 
          trend="+8.2%" 
          isPositive={true} 
          icon={ShoppingBag} 
          color="bg-blue-500"
        />
        <KPICard 
          title="Ticket Promedio" 
          value="$42.500" 
          trend="-2.4%" 
          isPositive={false} 
          icon={TrendingUp} 
          color="bg-purple-500"
        />
        <KPICard 
          title="Satisfacción Cliente" 
          value="4.8/5.0" 
          trend="+0.1" 
          isPositive={true} 
          icon={Star} 
          color="bg-yellow-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Main Chart Section - Revenue */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-800">Rendimiento de Ingresos</h3>
            <div className="bg-slate-100 p-1 rounded-lg flex text-xs font-bold">
              {['Día', 'Semana', 'Mes'].map((t) => (
                <button 
                  key={t}
                  onClick={() => setTimeRange(t)}
                  className={`px-4 py-1.5 rounded-md transition-all ${
                    timeRange === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[300px] w-full">
            <Bar 
              data={revenueData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                scales: {
                  y: { grid: { color: '#f1f5f9' }, ticks: { font: { weight: 'bold' } } },
                  x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } }
                },
                plugins: { legend: { display: false } }
              }} 
            />
          </div>
        </div>

        {/* Customer Retention Section */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
                <Users className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-2 w-full text-left relative z-10">Retención de Clientes</h3>
            <p className="text-slate-400 text-sm font-medium w-full text-left mb-6 relative z-10">Nuevos vs Recurrentes</p>
            
            <div className="w-48 h-48 relative z-10">
                <Doughnut 
                    data={retentionData} 
                    options={{ 
                        cutout: '75%', 
                        plugins: { legend: { display: false } } 
                    }} 
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-3xl font-black text-slate-900">65%</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">Recurrentes</span>
                </div>
            </div>
            
            <div className="flex justify-center gap-6 mt-6 w-full relative z-10">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-900" />
                    <span className="text-xs font-bold text-slate-600">Recurrentes</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    <span className="text-xs font-bold text-slate-600">Nuevos</span>
                </div>
            </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Peak Hours Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-800">Horas Pico</h3>
            <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">Mayor Tráfico: 8:00 PM</span>
          </div>
          <div className="h-[250px] w-full">
            <Line 
              data={peakHoursData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                scales: {
                  y: { display: false },
                  x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } }
                },
                plugins: { legend: { display: false } },
                elements: { point: { radius: 4, hoverRadius: 6 } }
              }} 
            />
          </div>
        </div>

        {/* Operational Efficiency */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
             <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-400" /> Eficiencia Operativa
             </h3>
             <div className="space-y-6">
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-slate-600">Tiempo de Preparación</span>
                        <span className="text-sm font-black text-green-600">12m (Meta: 15m)</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full w-[80%]" />
                    </div>
                </div>
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-slate-600">Tiempo de Entrega</span>
                        <span className="text-sm font-black text-red-500">35m (Meta: 30m)</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full w-[110%]" />
                    </div>
                </div>
                 <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-slate-600">Tasa de Cancelación</span>
                        <span className="text-sm font-black text-green-600">1.2% (Meta: &lt;2%)</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full w-[60%]" />
                    </div>
                </div>
             </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
         {/* Inventory Alerts */}
         <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
             <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <Package className="w-5 h-5 text-slate-400" /> Alertas de Inventario
             </h3>
             <div className="space-y-4">
                {inventoryAlerts.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                             <div className={`w-2 h-2 rounded-full ${item.status === 'critical' ? 'bg-red-500 animate-pulse' : 'bg-orange-400'}`} />
                             <div>
                                 <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                                 <p className="text-xs text-slate-400">{item.stock} {item.unit} restantes</p>
                             </div>
                        </div>
                        <button className="text-xs font-bold text-blue-600 hover:underline">Reabastecer</button>
                    </div>
                ))}
                <button className="w-full mt-2 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600">
                    Ver Inventario Completo
                </button>
             </div>
        </div>

        {/* Monthly Goal */}
         <div className="bg-slate-900 p-8 rounded-[2rem] shadow-2xl text-white flex flex-col items-center justify-center text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent pointer-events-none" />
             <Target className="w-12 h-12 text-orange-500 mb-4 relative z-10" />
             <h3 className="text-2xl font-black relative z-10">Meta Mensual</h3>
             <p className="text-slate-400 text-sm font-medium mb-6 relative z-10">Progreso de Ventas</p>
             
             <div className="relative w-full h-4 bg-white/10 rounded-full overflow-hidden mb-4 z-10">
                 <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: '78%' }} 
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-red-500" 
                 />
             </div>
             <div className="flex justify-between w-full text-xs font-bold text-slate-400 relative z-10">
                 <span>$0</span>
                 <span className="text-white">$193.5M / $250M</span>
                 <span>$250M</span>
             </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-slate-400" /> Reseñas Recientes
            </h3>
            <div className="space-y-4">
                {recentReviews.map((review) => (
                    <div key={review.id} className="border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-slate-800 text-sm">{review.user}</span>
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'text-slate-200'}`} />
                                ))}
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed italic">"{review.text}"</p>
                        <span className="text-[10px] text-slate-300 font-bold mt-1 block">{review.time}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Radar Chart Section */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center justify-center">
          <h3 className="text-xl font-black text-slate-800 mb-2 w-full text-left">Métricas de Calidad</h3>
          <p className="text-slate-400 text-sm font-medium w-full text-left mb-6">Comparativa vs Objetivos Mensuales</p>
          <div className="w-full h-[300px]">
            <Radar 
              data={radarData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                scales: {
                  r: {
                    angleLines: { color: '#f1f5f9' },
                    grid: { color: '#f1f5f9' },
                    pointLabels: { font: { size: 11, weight: 'bold' } },
                    ticks: { display: false }
                  }
                },
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6 } } }
              }} 
            />
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black text-slate-800">Productos Estrella</h3>
            <button className="text-orange-500 text-sm font-bold hover:underline">Ver reporte</button>
          </div>
          <div className="space-y-4">
            {productsData.map((product, i) => (
              <div key={product.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 text-xs">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{product.name}</h4>
                    <p className="text-xs text-slate-400 font-bold">{product.sales} Ventas</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-slate-900">{product.revenue}</div>
                  <div className={`text-xs font-bold ${product.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {product.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="text-xl font-black">Actividad Reciente</h3>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/10 px-3 py-1 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              En Vivo
            </div>
          </div>

          <div className="space-y-6 relative z-10">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex gap-4 items-start border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="font-bold text-sm">Nuevo pedido #392{i}</p>
                  <p className="text-xs text-slate-400 mt-1">Mesa 4 • Hace {i * 5 + 2} min</p>
                </div>
                <div className="ml-auto text-right">
                  <span className="text-orange-400 font-black text-sm">$85.000</span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-8 py-4 bg-white/5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
            Ver todas las transacciones
          </button>
        </div>

      </div>
    </div>
  );
}

function KPICard({ title, value, trend, isPositive, icon: Icon, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100 relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg shadow-orange-900/10`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-black px-2 py-1 rounded-lg ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <div className="space-y-1">
        <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</h4>
        <div className="text-3xl font-black text-slate-900 tracking-tight">{value}</div>
      </div>
    </motion.div>
  );
}
