
import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { SALON_INFO } from '../constants';

const Facade: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-offwhite rounded-3xl overflow-hidden shadow-xl border border-chocolate-100">
          
          {/* Facade Image Container */}
          <div className="md:w-1/2 w-full h-[400px] md:h-[500px] relative group overflow-hidden">
            <img 
              src="https://i.postimg.cc/8z0r9YmX/Whats-App-Image-2026-02-01-at-10-23-44-AM.jpg" 
              alt="Fachada do Salão Lais Rastely - Casa com Toldo Vermelho" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-chocolate-900/5 group-hover:bg-transparent transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg border border-brand-button/30">
              <p className="text-[10px] uppercase font-black tracking-widest text-brand-button mb-1">Ponto de Referência</p>
              <p className="text-sm text-chocolate-900 font-serif font-bold">Casa com Toldo Vermelho</p>
            </div>
          </div>

          {/* Location Details */}
          <div className="md:w-1/2 p-8 md:p-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-button/10 text-brand-button text-xs font-bold uppercase tracking-widest mb-6">
              <MapPin className="w-4 h-4" />
              Nossa Localização
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif text-chocolate-900 mb-6 leading-tight">
              Um espaço preparado <br/>
              <span className="italic text-brand-button">especialmente para você</span>
            </h2>
            
            <p className="text-chocolate-800 mb-8 font-light leading-relaxed">
              Estamos situados em um local acolhedor e de fácil acesso. Para sua comodidade, identifique nossa entrada pela <strong>casa branca com o característico toldo vermelho</strong>. Preparamos cada detalhe para que sua experiência comece antes mesmo de entrar.
            </p>
            
            <div className="space-y-6 border-l-2 border-brand-button/30 pl-6">
              <div>
                <p className="text-xs uppercase font-bold text-chocolate-400 tracking-widest mb-1">Endereço</p>
                <p className="text-chocolate-900 font-medium">{SALON_INFO.address}</p>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SALON_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-brand-button text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-button-hover transition-all shadow-lg group"
                >
                  <Navigation className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Facade;
