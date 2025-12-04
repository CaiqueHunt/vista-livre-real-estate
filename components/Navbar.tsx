import React, { useState } from 'react';
import { Menu, X, Building2 } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 text-white py-6">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
             {/* Logo Icon Mockup */}
             <div className="flex items-end gap-[2px]">
                <div className="w-1.5 h-4 bg-yellow-500 rounded-t-sm"></div>
                <div className="w-1.5 h-6 bg-blue-500 rounded-t-sm"></div>
                <div className="w-1.5 h-3 bg-gray-400 rounded-t-sm"></div>
             </div>
             <span className="text-xl font-bold tracking-tight text-blue-500">Vista <span className="text-brand-900">Livre</span></span>
          </div>
           <span className="text-[0.6rem] tracking-[0.2em] text-gray-400 ml-7 uppercase">Consultoria</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-white hover:text-gray-200 transition-colors shadow-sm"
              style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
            >
              {link.label}
            </a>
          ))}
          
          <button className="border border-white/40 hover:bg-white/10 px-6 py-2 rounded-full transition-all">
            Anuncie seu imóvel
          </button>
          
          <a href="#" className="font-semibold hover:underline">Entrar</a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-brand-900 p-6 flex flex-col gap-6 shadow-xl lg:hidden">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-white text-lg font-medium"
            >
              {link.label}
            </a>
          ))}
          <div className="h-px bg-white/10 my-2"></div>
          <button className="border border-white px-6 py-3 rounded-full text-white w-full">
            Anuncie seu imóvel
          </button>
          <button className="text-white font-bold text-center w-full">
            Entrar
          </button>
        </div>
      )}
    </nav>
  );
};