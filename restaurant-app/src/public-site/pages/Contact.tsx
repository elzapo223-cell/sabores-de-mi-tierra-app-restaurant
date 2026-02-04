import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';

export default function Contact() {
  return (
    <div className="max-w-md mx-auto space-y-12">
        <header className="space-y-4 text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
            <MessageCircle className="w-4 h-4 text-orange-600 fill-orange-600" />
            <span className="text-xs font-black text-orange-700 uppercase tracking-widest">Contáctanos</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-tight">
            Estamos <br />
            <span className="text-orange-600">para servirte</span>
          </h1>
          <p className="text-slate-500 font-medium leading-relaxed">
            ¿Tienes dudas o sugerencias? Escríbenos por cualquiera de nuestros canales oficiales.
          </p>
        </header>

        <section className="space-y-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <a href="https://wa.me/573000000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 bg-[#25D366] p-6 rounded-[2.5rem] text-white shadow-xl shadow-green-500/20 active:scale-95 transition-all">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">WhatsApp Directo</p>
              <p className="text-xl font-black">+57 300 000 0000</p>
            </div>
          </a>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: Instagram, title: 'Instagram', value: '@saboresdetierra', color: 'bg-pink-50 text-pink-600' },
              { icon: Mail, title: 'Email', value: 'hola@sabores.co', color: 'bg-blue-50 text-blue-600' },
              { icon: MapPin, title: 'Ubicación', value: 'Calle 12 #45-67, Valledupar', color: 'bg-slate-50 text-slate-600' },
              { icon: Clock, title: 'Horarios', value: 'Lun-Dom: 5PM - 11:30PM', color: 'bg-orange-50 text-orange-600' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight text-[10px] opacity-60">{item.title}</h4>
                  <p className="text-sm font-black text-slate-700 mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-center space-y-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="text-white font-black text-xl uppercase tracking-tight">¿Quieres ser parte?</h3>
          <p className="text-slate-400 text-xs font-medium">Estamos buscando repartidores y personal de cocina apasionado.</p>
          <button className="w-full bg-orange-600 text-white font-black py-4 rounded-2xl uppercase tracking-widest text-xs shadow-lg shadow-orange-600/20">
            ENVIAR HOJA DE VIDA
          </button>
        </div>
      </div>
  );
}
