import React from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SearchBar: React.FC = () => {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/buscar');
  };

  return (
    <div className="bg-white rounded-2xl md:rounded-full p-2 md:p-3 shadow-xl max-w-4xl w-full mx-auto flex flex-col md:flex-row gap-2 relative z-20">
      
      {/* Type Select */}
      <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
        <label className="text-xs text-gray-500 font-medium mb-1">Tipo de imóvel</label>
        <div className="flex items-center justify-between cursor-pointer group">
          <span className="text-gray-900 font-semibold">Todos</span>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-brand-900" />
        </div>
      </div>

      {/* Location Input */}
      <div className="flex-[2] px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center">
        <label className="text-xs text-gray-500 font-medium mb-1">Localização</label>
        <input 
          type="text" 
          defaultValue="São Paulo SP"
          className="w-full text-gray-900 font-semibold outline-none bg-transparent placeholder-gray-400"
        />
      </div>

      {/* Filters & Button Container */}
      <div className="flex items-center gap-3 p-1">
        <button className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors font-medium">
          <SlidersHorizontal size={18} />
          <span>Filtros</span>
          <div className="w-1.5 h-1.5 bg-brand-900 rounded-full mb-3 -ml-1"></div>
        </button>

        <button 
          onClick={handleSearch}
          className="bg-brand-900 hover:bg-brand-800 text-white rounded-xl md:rounded-full px-8 py-3 md:py-3 font-semibold transition-all flex items-center justify-center gap-2 w-full md:w-auto shadow-lg shadow-brand-900/20"
        >
          <span className="hidden md:inline">Buscar</span>
          <span className="md:hidden">Buscar Imóveis</span>
          <Search size={18} className="md:hidden" />
        </button>
      </div>
    </div>
  );
};