import React from 'react';
import { Heart, Users, MapPin, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader';

export default function About() {
  return (
    <div className="max-w-md mx-auto space-y-12">
        <header className="space-y-4 text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
            <Heart className="w-4 h-4 text-orange-600 fill-orange-600" />
            <span className="text-xs font-black text-orange-700 uppercase tracking-widest">Nuestra Historia</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-tight">
            Sabores que <br />
            <span className="text-orange-600">nacen del corazón</span>
          </h1>
          <p className="text-slate-500 font-medium leading-relaxed">
            Sabores de mi Tierra no es solo un restaurante, es un homenaje a la tradición culinaria de nuestra región.
          </p>
        </header>

        <section className="space-y-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="aspect-video bg-slate-100 rounded-[2.5rem] overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1514328539438-2b24458554c9?w=800" 
              alt="Cocina Tradicional"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-xs font-black uppercase tracking-widest">Est. 2020</p>
              <h3 className="text-xl font-black text-white">Desde Valledupar para el mundo</h3>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
          {[
            { icon: Users, title: 'Comunidad', desc: 'Apoyamos a productores locales.' },
            { icon: Award, title: 'Calidad', desc: 'Ingredientes seleccionados cada día.' },
            { icon: MapPin, title: 'Tradición', desc: 'Recetas que pasan de generación.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 flex-shrink-0">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase tracking-tight text-sm">{item.title}</h4>
                <p className="text-xs text-slate-500 font-medium mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 text-center animate-slide-up" style={{ animationDelay: '600ms' }}>
          <Link to="/" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-900/20 active:scale-95 transition-all">
            VER EL MENÚ
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
  );
}
