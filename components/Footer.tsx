import React from 'react';
import { SALON_INFO, WHATSAPP_NUMBER } from '../constants';
import { Instagram, MapPin, Clock, Phone, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#5D4037] text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 border-b border-white/10 pb-12">
          
          {/* Left: Contact Info */}
          <div className="md:w-1/3 text-center md:text-left">
            <h3 className="text-xl font-serif uppercase tracking-widest mb-6 border-l-4 border-brand-button pl-4">Contato</h3>
            <ul className="space-y-4">
              <li>
                 <a 
                   href={`https://wa.me/${WHATSAPP_NUMBER}`}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center justify-center md:justify-start gap-3 group hover:opacity-90 transition-opacity"
                 >
                   <div className="bg-white/10 p-2 rounded-full group-hover:bg-[#25D366] transition-colors">
                     {/* WhatsApp Icon */}
                     <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                       <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                     </svg>
                   </div>
                   <span className="text-lg hover:text-brand-button transition-colors">(71) 99135-0761</span>
                 </a>
              </li>
              <li>
                 <a 
                   href={`https://instagram.com/${SALON_INFO.instagram.replace('@', '')}`}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center justify-center md:justify-start gap-3 group hover:opacity-90 transition-opacity"
                 >
                   <div className="bg-white/10 p-2 rounded-full group-hover:bg-brand-button transition-colors">
                     <Instagram className="w-5 h-5" />
                   </div>
                   <span className="text-lg hover:text-brand-button transition-colors">@lais.rastely</span>
                 </a>
              </li>
            </ul>
          </div>

          {/* Center: Testimonials/Images (Simulated) */}
          <div className="md:w-1/3 flex flex-col items-center">
             <p className="text-sm uppercase tracking-widest mb-4 opacity-70">Nossas Clientes</p>
             <div className="flex -space-x-4">
               <img className="w-12 h-12 rounded-full border-2 border-[#5D4037]" src="https://i.pravatar.cc/100?img=1" alt="Client" />
               <img className="w-12 h-12 rounded-full border-2 border-[#5D4037]" src="https://i.pravatar.cc/100?img=5" alt="Client" />
               <img className="w-12 h-12 rounded-full border-2 border-[#5D4037]" src="https://i.pravatar.cc/100?img=9" alt="Client" />
               <div className="w-12 h-12 rounded-full border-2 border-[#5D4037] bg-brand-button flex items-center justify-center text-xs font-bold">+500</div>
             </div>
             <p className="mt-4 text-xs italic text-center max-w-xs opacity-80">"Super recomendo! Profissionais excelentes."</p>
          </div>

          {/* Right: Address & Hours */}
          <div className="md:w-1/3 text-center md:text-right">
             <div className="inline-block text-left">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-brand-button mt-1" />
                  <div>
                    <p className="font-bold">Localizada em Salvador</p>
                    <p className="text-sm text-white/70">R. Direta da Teresinha, 829 - Alto da Terezinha</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-button mt-1" />
                  <div>
                     <p className="font-bold">Horário de Funcionamento</p>
                     <p className="text-sm text-white/70">{SALON_INFO.hours}</p>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="py-8 border-b border-white/10">
          <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
             <MapPin className="w-5 h-5 text-brand-button" />
             <h4 className="text-lg font-serif uppercase tracking-widest">Nossa Localização</h4>
          </div>
          <div className="w-full h-48 md:h-64 rounded-lg overflow-hidden border border-white/10 shadow-lg bg-[#48322d]">
            <iframe 
              src="https://maps.google.com/maps?q=R.+Direta+da+Teresinha,+829+-+Alto+da+Terezinha,+Salvador+-+BA&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Salão Lais Rastely"
              className="filter grayscale-[0.2] hover:grayscale-0 transition-all duration-500 opacity-90 hover:opacity-100"
            ></iframe>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
              <Phone className="w-4 h-4 fill-current" />
            </div>
            <span>Atendimento personalizado e experiência de beleza.</span>
          </div>

          <div className="flex gap-4">
             <a href={`https://instagram.com/${SALON_INFO.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
               <Instagram className="w-5 h-5 hover:text-white cursor-pointer" />
             </a>
             <Twitter className="w-5 h-5 hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;