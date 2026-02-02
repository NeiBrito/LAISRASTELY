import React from 'react';
import { SERVICES, WHATSAPP_NUMBER } from '../constants';
import Button from './Button';
import { Scissors, Wind, Sparkles, Palette, Heart } from 'lucide-react';

// Helper to get icon based on ID/Name
const getIcon = (name: string) => {
  const iconProps = { className: "w-8 h-8 text-gold-600", strokeWidth: 1.5 };
  
  if (name.includes("Corte")) return <Scissors {...iconProps} />;
  if (name.includes("Penteado") || name.includes("Progressiva")) return <Wind {...iconProps} />;
  if (name.includes("Hidratação") || name.includes("Tratamento")) return <Sparkles {...iconProps} />;
  if (name.includes("Mechas") || name.includes("Coloração")) return <Palette {...iconProps} />;
  return <Heart {...iconProps} />;
};

// Helper to generate WhatsApp Link with specific conversion messages
const getServiceWhatsappLink = (serviceName: string) => {
  let message = "";
  const lowerName = serviceName.toLowerCase();
  
  if (lowerName.includes("mechas") || lowerName.includes("loiro")) {
    message = "Olá Lais! Gostaria de agendar o serviço de Mechas.";
  } else if (lowerName.includes("progressiva")) {
    message = "Olá Lais! Quero fazer minha Progressiva.";
  } else if (lowerName.includes("produção") || lowerName.includes("penteado") || lowerName.includes("maquiagem")) {
    message = "Olá Lais! Quero agendar Penteado e Maquiagem.";
  } else if (lowerName.includes("tratamentos") || lowerName.includes("capilares") || lowerName.includes("botox")) {
    message = "Olá Lais! Gostaria de fazer um Tratamento Capilar.";
  } else {
    // Fallback for Combos/Offers
    message = `Olá Lais! Gostaria de agendar o ${serviceName}.`;
  }
  
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// Helper to get Background Image
const getBackgroundImage = (id: string, name: string) => {
  // Unsplash images related to salon services
  if (id === 'promo1') return 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop'; // Profissional Salon Action
  if (id === 'promo2') return 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop'; // Cinematic Stylist
  
  const lowerName = name.toLowerCase();
  if (lowerName.includes("mechas")) return 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop'; // Action Shot
  if (lowerName.includes("progressiva")) return 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=600&auto=format&fit=crop'; // Smooth hair
  if (lowerName.includes("produção") || lowerName.includes("penteado")) return 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop'; // Styling
  if (lowerName.includes("tratamentos")) return 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=600&auto=format&fit=crop'; // Care

  return 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=600&auto=format&fit=crop'; // Generic Salon
};

const Services: React.FC = () => {
  const offers = SERVICES.filter(s => s.id.startsWith('promo'));
  const catalog = SERVICES.filter(s => !s.id.startsWith('promo'));

  return (
    <section id="servicos" className="py-20 bg-brand-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SERVICE CATALOG GRID */}
        <div className="mb-20">
          <div className="text-left mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-chocolate-900 uppercase tracking-widest">Serviços Exclusivos</h2>
            <div className="w-20 h-1 bg-brand-button mt-2"></div>
            <p className="mt-4 text-chocolate-600 font-light">Escolha o procedimento ideal e agende diretamente pelo WhatsApp.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalog.map((service) => (
              <a 
                key={service.id}
                href={getServiceWhatsappLink(service.name)}
                target="_blank"
                rel="noopener noreferrer" 
                className="relative overflow-hidden rounded-xl border border-gold-300 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1 block"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url(${getBackgroundImage(service.id, service.name)})` }}
                ></div>

                {/* Overlay (Branco com 90% de opacidade para legibilidade) */}
                <div className="absolute inset-0 bg-white/90 group-hover:bg-white/85 transition-colors duration-300"></div>

                {/* Content Container */}
                <div className="relative z-10 p-6 flex items-center gap-5">
                  <div className="relative bg-white p-3 rounded-full border border-gold-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {getIcon(service.name)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-chocolate-900 font-serif leading-tight group-hover:text-brand-button transition-colors">{service.name}</h3>
                    <p className="text-brand-button font-bold mt-1 text-sm uppercase tracking-wide">{service.price}</p>
                    <p className="text-xs text-chocolate-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4 whitespace-nowrap font-medium">Toque para agendar →</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* PROMO / OFFERS BANNER */}
        <div id="ofertas" className="rounded-3xl shadow-2xl overflow-hidden relative bg-[#946252]">
          
          {/* Background Image & Overlay for Section - Cinematic and Airy */}
          <div className="absolute inset-0 z-0">
            <img 
               src="https://images.unsplash.com/photo-1595476108010-b4d1f80d9189?q=80&w=2000&auto=format&fit=crop"
               alt=""
               className="w-full h-full object-cover opacity-60"
            />
             <div className="absolute inset-0 bg-gradient-to-r from-[#5D4037]/95 via-[#946252]/80 to-[#D4AF37]/20 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 px-6 py-12 md:p-16 text-center">
            
            <h2 className="text-2xl md:text-4xl font-serif text-white mb-4 leading-tight drop-shadow-md">
              Combos Promocionais
            </h2>
            <p className="text-white/95 mb-10 text-lg max-w-2xl mx-auto font-light drop-shadow-sm">
              Qualidade premium com condições especiais para manter sua beleza em dia com a melhor especialista de Salvador.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
               {offers.map((offer, index) => {
                 const isFirst = index === 0;
                 return (
                   <a 
                     key={offer.id} 
                     href={getServiceWhatsappLink(offer.name)}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="relative overflow-hidden rounded-xl shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center border border-gold-300 group cursor-pointer bg-white"
                   >
                      {/* Background Image for Card */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                        style={{ backgroundImage: `url(${getBackgroundImage(offer.id, offer.name)})` }}
                      ></div>
                      
                      {/* Overlay (Branco com 85% de opacidade) */}
                      <div className="absolute inset-0 bg-white/85 group-hover:bg-white/90 transition-colors duration-300"></div>

                      {/* Content */}
                      <div className="relative z-10 p-8 flex flex-col items-center w-full">
                        
                        {/* Decorative top border */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-300 to-gold-500"></div>

                        <div className="bg-white p-4 rounded-full mb-4 border border-gold-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                          {isFirst ? (
                            <Scissors className="w-8 h-8 text-gold-600" strokeWidth={1.5} />
                          ) : (
                            <Sparkles className="w-8 h-8 text-gold-600" strokeWidth={1.5} />
                          )}
                        </div>
                        
                        <h3 className="text-xl font-bold text-chocolate-900 font-serif mb-2 text-center">{offer.name.split(':')[0]}</h3>
                        <p className="text-chocolate-800 font-medium text-sm mb-6 flex-grow text-center">{offer.description}</p>
                        
                        <div className="w-full border-t border-dashed border-chocolate-300 my-4 opacity-50"></div>
                        
                        {/* Price Highlighted */}
                        <p className="text-4xl font-serif font-bold text-brand-button mb-6 tracking-tight drop-shadow-sm">
                          {offer.price}
                        </p>
                        
                        {/* Fake Button Visual used inside the A tag */}
                        <div className="w-full inline-flex items-center justify-center px-6 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-300 shadow-lg rounded-md border-transparent text-white bg-chocolate-800 group-hover:bg-brand-button border border-chocolate-700">
                          Agendar Esse Combo
                        </div>
                      </div>
                   </a>
                 );
               })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;