import React from 'react';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image with Dark Overlay as requested */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop"
          alt="Interior Salão de Beleza Luxuoso"
          className="w-full h-full object-cover"
        />
        {/* Overlay preto com 50% de transparência para legibilidade */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left: Text Content */}
          <div className="lg:w-1/2 text-left mb-8 lg:mb-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white mb-6 leading-tight animate-fade-in-up drop-shadow-lg">
              Transforme seu cabelo <br/>
              e eleve sua <span className="text-brand-button italic">autoestima</span>
            </h1>
            
            <p className="text-lg text-gray-100 mb-8 font-light leading-relaxed max-w-lg border-l-4 border-brand-button pl-6 drop-shadow-md">
              Especialista em cuidados capilares, penteados e tratamentos personalizados. 12 anos de experiência em realçar sua beleza natural.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button isLink variant="primary" className="gap-2 shadow-lg shadow-brand-button/20">
                {/* WhatsApp Icon */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Agendar agora pelo WhatsApp
              </Button>
              <Button variant="outline" onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth'})}>
                Conhecer experiências
              </Button>
            </div>
          </div>

          {/* Right: Hero Image (Model) */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end relative">
             {/* Decorative Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-button rounded-full blur-[120px] opacity-20"></div>
             
             <div className="relative z-10 p-2 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl">
               <img
                src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop"
                alt="Cliente com mechas loiras mel radiantes e saudáveis em salão de luxo"
                className="w-full max-w-md lg:max-w-lg rounded-xl shadow-inner object-cover h-[550px] object-center"
              />
              
              {/* Floating Badge for Authority */}
              <div className="absolute bottom-8 -left-6 bg-white p-4 rounded-lg shadow-xl border-l-4 border-brand-button animate-fade-in-up hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-brand-button flex items-center justify-center text-white text-xs font-bold border-2 border-white">12</div>
                  </div>
                  <div>
                    <p className="text-chocolate-900 font-bold text-sm">Anos de Experiência</p>
                    <p className="text-xs text-gray-500">Especialista em Mechas</p>
                  </div>
                </div>
              </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;