import React from 'react';
import { WHATSAPP_LINK } from '../constants';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  isLink?: boolean;
  href?: string; // Added href prop
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  isLink = false,
  href // Destructure href
}) => {
  
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-300 shadow-sm focus:outline-none rounded-md";
  
  const variants = {
    // Matches the reference "Agendar agora" button (Terracotta/Copper)
    primary: "border-transparent text-white bg-brand-button hover:bg-brand-button-hover shadow-md",
    
    // Matches the "Conhecer experiências" button (Similar tone or outlined)
    secondary: "border border-brand-button text-brand-button bg-transparent hover:bg-brand-button hover:text-white",
    
    // White outline for dark backgrounds
    outline: "border border-white text-white bg-white/10 hover:bg-white hover:text-chocolate-800 backdrop-blur-sm"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (isLink) {
    return (
      <a 
        href={href || WHATSAPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={combinedClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      className={combinedClasses}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;