import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, Heart, Clock, Phone, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePublicCartStore } from '../stores/publicCartStore';
import PublicCart from './PublicCart';

export default function PublicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = usePublicCartStore();
  const navigate = useNavigate();

  // Exponer el estado para que otros componentes puedan abrir el carrito
  useEffect(() => {
    const handleOpenCart = () => setIsCartOpen(true);
    window.addEventListener('open-public-cart', handleOpenCart);
    return () => window.removeEventListener('open-public-cart', handleOpenCart);
  }, []);

  const navLinks = [
    { label: 'El Menú', icon: ShoppingBag, path: '/' },
    { label: 'Sigue tu pedido', icon: Clock, path: '/tracking' },
    { label: 'Nosotros', icon: Heart, path: '/about' },
    { label: 'Contacto', icon: Phone, path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-600 rounded-xl flex items-center justify-center text-white font-black text-xl">S</div>
          <span className="font-black text-xl tracking-tighter text-slate-900 uppercase">Sabores <span className="text-orange-600">de mi</span> Tierra</span>
        </Link>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-slate-600 hover:text-orange-600 transition-colors"
          >
            <ShoppingBag className="w-6 h-6" />
            {items.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-orange-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {items.length}
              </span>
            )}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
            {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <PublicCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Menú Overlay para Móvil */}
      <div className={`fixed inset-0 z-[100] bg-slate-900 transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="h-full flex flex-col p-8">
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded-xl flex items-center justify-center text-white font-black text-xl">S</div>
              <span className="font-black text-xl tracking-tighter text-white uppercase">Sabores</span>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 text-white/50 hover:text-white transition-colors">
              <X className="w-8 h-8" />
            </button>
          </div>

          <nav className="flex-1 space-y-8">
            {navLinks.map((link, idx) => (
              <Link 
                key={idx}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-6 group w-full text-left"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/30 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <link.icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black text-white/50 group-hover:text-white uppercase tracking-tight transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="pt-10 border-t border-white/5 text-center">
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-4">Síguenos</p>
            <div className="flex justify-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/30"><MapPin className="w-5 h-5" /></div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/30"><Phone className="w-5 h-5" /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
