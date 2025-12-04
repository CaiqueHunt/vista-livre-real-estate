import React from 'react';
import { Search, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { Link } from 'react-router-dom';

export const SearchHeader: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1920px] mx-auto px-4 lg:px-6 h-20 flex items-center justify-between gap-8">
        
        {/* Logo and Search Container */}
        <div className="flex items-center gap-8 flex-1">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none shrink-0 cursor-pointer">
            <div className="flex items-center gap-1.5">
               <div className="flex items-end gap-[2px]">
                  <div className="w-1.5 h-4 bg-yellow-500 rounded-t-sm"></div>
                  <div className="w-1.5 h-6 bg-blue-500 rounded-t-sm"></div>
                  <div className="w-1.5 h-3 bg-gray-400 rounded-t-sm"></div>
               </div>
               <span className="text-xl font-bold tracking-tight text-blue-500">Vista <span className="text-brand-900">Livre</span></span>
            </div>
             <span className="text-[0.6rem] tracking-[0.2em] text-gray-400 ml-7 uppercase">Consultoria</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-2xl relative">
            <input 
              type="text" 
              placeholder="Digite sua busca"
              className="w-full bg-gray-100 border-none rounded-full py-3 px-6 pr-12 text-gray-700 focus:ring-2 focus:ring-brand-900 focus:bg-white transition-all outline-none"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-900 p-2 rounded-full text-white hover:bg-brand-800 transition-colors">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-6 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-gray-600 hover:text-brand-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
          
          <button className="border border-gray-300 hover:border-brand-900 text-gray-700 hover:text-brand-900 px-5 py-2.5 rounded-full transition-all font-semibold">
            Anuncie seu imóvel
          </button>
          
          <a href="#" className="font-bold text-brand-900 hover:underline">Entrar</a>
        </div>

        {/* Mobile Menu Icon */}
        <button className="xl:hidden text-gray-600">
          <Menu size={28} />
        </button>
      </div>
    </header>
  );
};