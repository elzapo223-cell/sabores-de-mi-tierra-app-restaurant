import React, { useState } from 'react';
import Demo1Hero from '../demos/Demo1Hero';
import Demo3Checkout from '../demos/Demo3Checkout';
import Demo5Typo from '../demos/Demo5Typo';
import Demo6Notifications from '../demos/Demo6Notifications';
import Demo7Search from '../demos/Demo7Search';
import Demo8OrderTracker from '../demos/Demo8OrderTracker';
import Demo9EmptyStates from '../demos/Demo9EmptyStates';
import Demo12Loyalty from '../demos/Demo12Loyalty';
import Demo15FluidNav from '../demos/Demo15FluidNav';
import Demo17BottomSheet from '../demos/Demo17BottomSheet';
import Demo18Onboarding from '../demos/Demo18Onboarding';
import Demo20Charts from '../demos/Demo20Charts';
import Demo24Ingredients from '../demos/Demo24Ingredients';
import Demo25Reservation from '../demos/Demo25Reservation';
import Demo26Reviews from '../demos/Demo26Reviews';
import Demo27DeliveryMap from '../demos/Demo27DeliveryMap';
import Demo28MenuFilter from '../demos/Demo28MenuFilter';
import Demo30QRMenu from '../demos/Demo30QRMenu';
import Demo31Wallet from '../demos/Demo31Wallet';
import Demo34NPS from '../demos/Demo34NPS';
import Demo37ComboCompare from '../demos/Demo37ComboCompare';
import { Layout, MonitorPlay, CreditCard, Type, Image, Box, ArrowLeft, Bell, Search, Clock, AlertCircle, Smartphone, UserCheck, PlusCircle, PartyPopper, Navigation, PlayCircle, Layers, BookOpen, Kanban, BarChart, FileText, Grid, MessageCircle, Utensils, Map, ThumbsUp, Bike, Filter, ChefHat, Wallet, QrCode, Droplet, Smile, Heart, Gift, ShoppingBag, Tablet } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DemosPage() {
  const [activeDemo, setActiveDemo] = useState(1);

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-slate-900 text-white p-6 flex flex-col shrink-0 shadow-2xl z-50 h-screen">
        <div className="mb-8 shrink-0">
            <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white text-xs font-bold uppercase tracking-widest mb-4 transition-colors">
                <ArrowLeft className="w-3 h-3 mr-1" /> Volver al Sitio
            </Link>
            <h1 className="text-xl font-black uppercase tracking-widest text-orange-500">
            Galería UX
            </h1>
        </div>
        
        <nav className="space-y-2 flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <DemoButton 
            id={1} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Layout} 
            label="Hero Vivo" 
            desc="Typed.js + CSS Waves"
          />
          <DemoButton 
            id={3} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={CreditCard} 
            label="Checkout" 
            desc="Micro-interacciones"
          />
          <DemoButton 
            id={5} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Type} 
            label="Tipografía" 
            desc="Splitting.js + Métricas"
          />
          
          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Nuevas Propuestas</div>
          
          <DemoButton 
            id={6} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Bell} 
            label="Notificaciones" 
            desc="Toast Stacking"
          />
          <DemoButton 
            id={7} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Search} 
            label="Búsqueda" 
            desc="Morphing Bar"
          />
          <DemoButton 
            id={8} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Clock} 
            label="Tracking" 
            desc="Order Timeline"
          />
          <DemoButton 
            id={9} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={AlertCircle} 
            label="Estados Vacíos" 
            desc="SVG Animations"
          />

          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Interacciones Mobile</div>

          <DemoButton 
            id={12} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={UserCheck} 
            label="Tarjeta Lealtad" 
            desc="3D Flip"
          />
          <DemoButton 
            id={15} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Navigation} 
            label="Fluid Nav" 
            desc="Shared Layout"
          />

          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Nuevas Experiencias</div>

          <DemoButton 
            id={17} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Layers} 
            label="Detalle Producto" 
            desc="Bottom Sheet"
          />
          <DemoButton 
            id={18} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={BookOpen} 
            label="Onboarding" 
            desc="Tour Interactivo"
          />

          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Apps Avanzadas</div>

          <DemoButton 
            id={20} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={BarChart} 
            label="Dashboard" 
            desc="Chart.js"
          />

          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Funcionalidades Clave</div>

          <DemoButton 
            id={24} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Utensils} 
            label="Ingredientes" 
            desc="Capas Interactivas"
          />
          <DemoButton 
            id={25} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Map} 
            label="Reserva Mesas" 
            desc="Mapa Interactivo"
          />
          <DemoButton 
            id={26} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={ThumbsUp} 
            label="Reseñas" 
            desc="Slider Reacciones"
          />
          <DemoButton 
            id={27} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Bike} 
            label="Delivery" 
            desc="Rastreo en Vivo"
          />
          <DemoButton 
            id={28} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Filter} 
            label="Filtro Menú" 
            desc="Animación Gooey"
          />

          <div className="pt-4 pb-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pl-3">Gamificación & Social</div>

          <DemoButton 
            id={30} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={QrCode} 
            label="QR Menu" 
            desc="Simulación Escáner"
          />
          <DemoButton 
            id={31} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Wallet} 
            label="Wallet Digital" 
            desc="Saldo & Recargas"
          />
          <DemoButton 
            id={34} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={Smile} 
            label="Encuesta NPS" 
            desc="Feedback Animado"
          />
          <DemoButton 
            id={37} 
            active={activeDemo} 
            onClick={setActiveDemo} 
            icon={ShoppingBag} 
            label="Comparador" 
            desc="Tabla de Combos"
          />
        </nav>

        <div className="text-xs text-slate-500 font-medium shrink-0 pt-4 border-t border-slate-800 mt-4">
          Sabores de mi Tierra<br/>Design System v2.0
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto relative bg-slate-50">
        {activeDemo === 1 && <Demo1Hero />}
        {activeDemo === 3 && <Demo3Checkout />}
        {activeDemo === 5 && <Demo5Typo />}
        {activeDemo === 6 && <Demo6Notifications />}
        {activeDemo === 7 && <Demo7Search />}
        {activeDemo === 8 && <Demo8OrderTracker />}
        {activeDemo === 9 && <Demo9EmptyStates />}
        {activeDemo === 12 && <Demo12Loyalty />}
        {activeDemo === 15 && <Demo15FluidNav />}
        {activeDemo === 17 && <Demo17BottomSheet />}
        {activeDemo === 18 && <Demo18Onboarding />}
        {activeDemo === 20 && <Demo20Charts />}
        {activeDemo === 24 && <Demo24Ingredients />}
        {activeDemo === 25 && <Demo25Reservation />}
        {activeDemo === 26 && <Demo26Reviews />}
        {activeDemo === 27 && <Demo27DeliveryMap />}
        {activeDemo === 28 && <Demo28MenuFilter />}
        {activeDemo === 30 && <Demo30QRMenu />}
        {activeDemo === 31 && <Demo31Wallet />}
        {activeDemo === 34 && <Demo34NPS />}
        {activeDemo === 37 && <Demo37ComboCompare />}
      </div>
    </div>
  );
}

function DemoButton({ id, active, onClick, icon: Icon, label, desc }: any) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`w-full text-left p-3 rounded-xl transition-all duration-300 group ${
        active === id 
          ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/50' 
          : 'hover:bg-slate-800 text-slate-400 hover:text-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 ${active === id ? 'text-white' : 'text-slate-500 group-hover:text-orange-400'}`} />
        <div>
          <div className="font-bold text-sm leading-tight">{label}</div>
          <div className={`text-[10px] mt-0.5 ${active === id ? 'text-orange-200' : 'text-slate-600'}`}>{desc}</div>
        </div>
      </div>
    </button>
  );
}
