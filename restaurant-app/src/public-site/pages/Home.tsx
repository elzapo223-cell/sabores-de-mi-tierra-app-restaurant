import React, { useEffect, useState, useMemo } from 'react';
import { ShoppingBag, Star, Clock, ChevronRight, Menu as MenuIcon, X, Search, Heart, Phone, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { Dish } from '../../types/domain';
import { menuService } from '../../services/menu';
import { usePublicCartStore } from '../stores/publicCartStore';
import PublicHeader from '../components/PublicHeader';
import toast from 'react-hot-toast';

export default function PublicHome() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { addItem, items, getTotal } = usePublicCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    const data = await menuService.getDishes();
    setDishes(data);
  };

  const categories = ['todos', 'salchipapas', 'hamburguesas', 'perros', 'pizzas', 'bebidas'];

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      const matchesCategory = activeCategory === 'todos' || 
        dish.categoryId.toLowerCase().includes(activeCategory) ||
        dish.name.toLowerCase().includes(activeCategory); // Fallback si categoryId no es legible
      const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [dishes, activeCategory, searchQuery]);

  const handleAdd = (dish: Dish) => {
    addItem(dish);
    toast.success(`${dish.name} añadido a tu pedido`, {
      icon: '🍕',
      style: {
        borderRadius: '20px',
        background: '#333',
        color: '#fff',
        fontSize: '12px',
        fontWeight: 'bold'
      }
    });
  };

  return (
    <>
      {/* Isla Flotante del Carrito */}
      {items.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-3rem)] max-w-md animate-slide-up">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-public-cart'))}
            className="w-full bg-slate-900 text-white p-4 rounded-[2rem] shadow-2xl shadow-slate-900/40 flex items-center justify-between group active:scale-95 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-black animate-float">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tu Pedido</p>
                <p className="text-sm font-black uppercase tracking-tight">Ver mi pedido</p>
              </div>
            </div>
            <div className="text-right flex items-center gap-3">
              <div className="flex flex-col items-end">
                <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{items.length} items</p>
                <p className="text-lg font-black tracking-tighter">${getTotal().toLocaleString()}</p>
              </div>
              <ChevronRight className="w-6 h-6 text-orange-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      )}

      {/* Hero Section con Animación 3D Spline */}
      <section className="pt-32 pb-20 px-6 overflow-hidden relative min-h-[750px] flex items-center">
        {/* Contenedor de Spline - Animación de Fondo Interactiva (Vía Iframe para Estabilidad) */}
        <div className="absolute inset-0 z-0 opacity-80 pointer-events-none md:pointer-events-auto">
          <iframe 
            src="https://my.spline.design/food-6Wq1Q7YGyWf8Z9eR/" 
            frameBorder="0" 
            width="100%" 
            height="100%"
            className="w-full h-full scale-125 md:scale-100"
            title="Spline 3D Food"
          />
        </div>

        {/* Capa de degradado para mejorar legibilidad sobre el 3D */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#FDFCFB]/40 via-transparent to-[#FDFCFB]/90 pointer-events-none" />

        <div className="max-w-md mx-auto relative z-10">
          {/* Círculos de luz flotantes */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl animate-pulse-soft" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-slate-200/30 rounded-full blur-3xl animate-pulse-soft delay-1000" />
          
          <div className="relative space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-orange-100 shadow-sm shadow-orange-100/50">
              <Star className="w-4 h-4 text-orange-600 fill-orange-600 animate-pulse" />
              <span className="text-xs font-black text-orange-700 uppercase tracking-widest">Favorito en Valledupar</span>
            </div>
            
            <h1 className="text-6xl font-black text-slate-900 leading-[1] tracking-tight">
              Sabor que <br />
              <span className="text-orange-600 italic relative inline-block">
                Enamora
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-orange-200/60 -rotate-1 -z-10 rounded-full" />
              </span> <br />
              a domicilio.
            </h1>
            
            <p className="text-slate-600 font-bold leading-relaxed max-w-[320px]">
              Las mejores salchipapas y comidas rápidas de la ciudad, ahora directo a tu puerta con un solo click.
            </p>

            <div className="flex items-center gap-4 pt-6">
              <button className="flex-1 bg-slate-900 text-white font-black py-5 px-6 rounded-[2rem] shadow-2xl shadow-slate-900/40 active:scale-95 transition-all flex items-center justify-center gap-3 group">
                ORDENAR AHORA
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="p-5 bg-white/80 backdrop-blur-md border border-slate-200 rounded-[2rem] text-slate-600 hover:border-orange-600 hover:text-orange-600 transition-all shadow-lg shadow-slate-100">
                <Clock className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías Scrollable */}
      <section className="px-6 py-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar tu antojo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-11 pr-4 text-xs font-bold focus:ring-2 focus:ring-orange-500 transition-all"
          />
        </div>
        <div className="overflow-x-auto no-scrollbar flex items-center gap-3">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat.toLowerCase())}
              className={`flex-shrink-0 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all border animate-slide-up ${
                activeCategory === cat.toLowerCase()
                  ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20 scale-105'
                  : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-600'
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid de Productos - Mobile Optimized */}
      <section className="px-6 py-6 space-y-8 pb-32">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Nuestros Platos</h2>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{filteredDishes.length} Opciones</span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredDishes.map((dish, idx) => (
            <div 
              key={dish.id} 
              className="group relative bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-100 transition-all active:scale-[0.98] animate-slide-up"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="flex gap-4">
                {dish.imageUrl && (
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0 relative">
                    <img 
                      src={dish.imageUrl} 
                      alt={dish.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-1 right-1 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded-lg border border-slate-100 text-[8px] font-black text-orange-600">
                      NEW
                    </div>
                  </div>
                )}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight leading-tight">{dish.name}</h3>
                    <p className="text-[10px] text-slate-400 font-medium line-clamp-2 mt-1">{dish.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-black text-slate-900">${dish.price.toLocaleString()}</span>
                    <button 
                      onClick={() => handleAdd(dish)}
                      className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-900 font-black hover:bg-orange-600 hover:text-white transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contacto Rápido */}
      <footer className="bg-slate-900 text-white px-8 py-20 rounded-t-[3rem]">
        <div className="space-y-10 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">S</div>
            <h3 className="text-2xl font-black uppercase tracking-tighter">Sabores <span className="text-orange-600">de mi</span> Tierra</h3>
            <p className="text-slate-400 text-sm max-w-[200px]">Valledupar, Cesar. <br />Comida rápida con corazón costeño.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">Horario</p>
              <p className="text-sm font-bold">5:00 PM - 11:30 PM</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">WhatsApp</p>
              <p className="text-sm font-bold">300 000 0000</p>
            </div>
          </div>
          
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pt-10">© 2026 VinApp - Powered by Gemini</p>
        </div>
      </footer>
    </>
  );
}
