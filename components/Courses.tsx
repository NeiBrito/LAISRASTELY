import React from 'react';
import { COURSES, WHATSAPP_NUMBER } from '../constants';
import Button from './Button';
import { BookOpen, GraduationCap } from 'lucide-react';

const Courses: React.FC = () => {
  return (
    <section id="cursos" className="py-24 bg-brand-beige/20 border-t border-chocolate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header da Seção */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-button uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-brand-button"></span>
            Educação Profissional
            <span className="w-8 h-[1px] bg-brand-button"></span>
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif text-chocolate-900 mb-6">Cursos Disponíveis</h3>
          <p className="max-w-2xl mx-auto text-chocolate-600 font-light">
            Evolua sua carreira com quem domina as técnicas mais avançadas do mercado de beleza.
          </p>
        </div>

        {/* Grid de Cursos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {COURSES.map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-chocolate-100 group"
            >
              {/* Imagem do Curso */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-brand-button text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                  {course.status}
                </div>
                {/* Overlay Suave */}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Conteúdo do Card */}
              <div className="p-8">
                <div className="flex items-center gap-2 text-brand-button mb-3">
                  <GraduationCap className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Especialização Técnica</span>
                </div>
                
                <h4 className="text-2xl font-serif text-chocolate-900 mb-4 group-hover:text-brand-button transition-colors">
                  {course.title}
                </h4>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-8 h-12 overflow-hidden">
                  {course.description}
                </p>

                <Button 
                  isLink 
                  variant="primary" 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de realizar minha inscrição no curso: ${encodeURIComponent(course.title)}`}
                  className="w-full justify-center group/btn"
                >
                  Inscrição
                  <BookOpen className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Banner de Mentoria */}
        <div className="mt-20 bg-white rounded-3xl p-8 md:p-12 border border-brand-button/20 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-serif text-chocolate-900 mb-2">Treinamento VIP Personalizado</h4>
            <p className="text-sm text-chocolate-600 font-light">Para profissionais que buscam aceleração rápida com mentoria individual.</p>
          </div>
          <Button 
            variant="outline" 
            isLink 
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Gostaria de saber mais sobre mentoria VIP`}
            className="!border-brand-button !text-brand-button hover:!bg-brand-button hover:!text-white whitespace-nowrap"
          >
            Saber Mais
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;