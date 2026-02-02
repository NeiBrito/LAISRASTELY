import React from 'react';
import { SALON_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-brand-beige/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8 items-center">
          
          {/* Card Style Photo (Left) - Professional Portrait */}
          <div className="md:w-1/3 w-full">
            <div className="bg-white p-4 rounded-lg shadow-xl border border-chocolate-100 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
               <div className="aspect-w-3 aspect-h-4 w-full overflow-hidden rounded-md mb-4">
                 <img 
                  src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop" 
                  alt="Lais Rastely - Especialista" 
                  className="w-full h-96 object-cover object-center"
                />
               </div>
               <div className="text-center">
                 <h3 className="font-serif text-xl font-bold text-chocolate-900">{SALON_INFO.name}</h3>
                 <p className="text-xs text-brand-button uppercase tracking-widest mt-1 font-bold">Hair Specialist</p>
               </div>
            </div>
          </div>

          {/* Content (Right) */}
          <div className="md:w-2/3 pt-4 md:pl-8 text-left">
            <h2 className="text-sm font-bold text-brand-button uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-brand-button"></span>
              Sobre Lais & O Salão
            </h2>
            <h3 className="text-3xl md:text-4xl font-serif text-chocolate-900 mb-6 leading-tight">
              A arte de ouvir para <br/>
              <span className="italic text-chocolate-600">criar visuais únicos</span>
            </h3>
            
            <p className="text-chocolate-800 text-lg mb-6 leading-relaxed font-medium">
              "Acredito que a verdadeira transformação começa na confiança. Minha paixão é ouvir atentamente as necessidades e a rotina de cada cliente para criar cortes e cores que respeitem sua identidade única, e não apenas sigam tendências passageiras."
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed text-sm font-light">
              Com 12 anos de experiência, uni a técnica avançada de visagismo ao acolhimento. Aqui, dedicamos tempo para entender o que você realmente deseja, garantindo resultados que elevam sua autoestima e preservam a saúde dos seus fios.
            </p>
            
            {/* Stats */}
            <div className="flex gap-12 border-t border-chocolate-200 pt-8">
               <div className="text-center md:text-left">
                 <span className="block text-4xl font-serif font-bold text-chocolate-900">12+</span>
                 <span className="text-xs uppercase tracking-wide text-brand-button font-bold">Anos de História</span>
               </div>
               <div className="text-center md:text-left">
                 <span className="block text-4xl font-serif font-bold text-chocolate-900">5k+</span>
                 <span className="text-xs uppercase tracking-wide text-brand-button font-bold">Transformações</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;