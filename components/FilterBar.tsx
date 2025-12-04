import React from 'react';
import { ChevronDown, SlidersHorizontal, MapPin, Bell, Bookmark } from 'lucide-react';

export const FilterBar: React.FC = () => {
  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 sticky top-20 z-40 shadow-sm overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-3 min-w-max">
        
        {/* Location Pill */}
        <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold transition-colors">
          <MapPin size={16} className="text-gray-500" />
          <span>São Paulo, SP</span>
        </button>

        <div className="w-px h-8 bg-gray-200 mx-1"></div>

        {/* Active Filters */}
        <button className="flex items-center gap-2 bg-brand-100 text-brand-900 border border-brand-100 px-4 py-2 rounded-full text-sm font-semibold">
          <span>Comprar</span>
          <ChevronDown size={16} />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors group">
          <span>Valor do imóvel</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors group">
          <span>Condomínio</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </button>

        <button className="flex items-center gap-2 bg-brand-100 text-brand-900 border border-brand-100 px-4 py-2 rounded-full text-sm font-semibold">
          <span>Apartamento</span>
          <ChevronDown size={16} />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors group">
          <span>Quartos</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors group">
          <span>Vagas</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors group">
          <span>Área</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </button>

        <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-brand-900 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors ml-2">
          <SlidersHorizontal size={16} />
          <span>Mais filtros</span>
        </button>

        <div className="flex-1"></div>

        <button className="flex items-center gap-2 text-gray-600 hover:text-brand-900 px-3 py-2 text-sm font-medium">
          <Bookmark size={18} />
          <span>Buscas Salvas</span>
        </button>

        <button className="text-gray-600 hover:text-brand-900 p-2 rounded-full hover:bg-gray-100">
          <Bell size={20} />
        </button>

      </div>
    </div>
  );
};