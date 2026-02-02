
import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Função para rolagem suave com compensação do menu fixo
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 80; // Altura aproximada do menu
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsOpen(false); // Fecha o menu mobile se estiver aberto
  };

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Cursos', href: '#cursos' },
    { name: 'Ofertas', href: '#ofertas' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={(e) => scrollToSection(e as any, '#home')}>
            <span className={`font-serif text-2xl tracking-widest uppercase font-bold flex items-center gap-2 ${isScrolled ? 'text-chocolate-800' : 'text-chocolate-900 lg:text-white'}`}>
              <Scissors className="h-5 w-5 text-gold-500" />
              Lais Rastely
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`text-sm font-bold uppercase tracking-widest hover:text-gold-500 transition-colors cursor-pointer ${isScrolled ? 'text-chocolate-800' : 'text-white shadow-black drop-shadow-md'}`}
              >
                {link.name}
              </a>
            ))}
            {/* O botão Agendar leva diretamente para o WhatsApp via Button component (isLink=true) */}
            <Button isLink variant={isScrolled ? 'primary' : 'outline'} className="py-2.5 px-6 text-xs">
              Agendar
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-chocolate-800' : 'text-white'} hover:text-gold-500 focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full top-full left-0 border-t border-gray-100 animate-fade-in-up">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block px-3 py-3 text-base font-bold uppercase text-chocolate-800 hover:text-gold-500 hover:bg-gray-50 rounded-md cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
                <Button isLink className="w-full text-center justify-center">Agendar WhatsApp</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
