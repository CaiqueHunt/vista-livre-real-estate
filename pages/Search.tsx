import React from 'react';
import { SearchHeader } from '../components/SearchHeader';
import { FilterBar } from '../components/FilterBar';
import { PropertyCard } from '../components/PropertyCard';
import { SEARCH_PROPERTIES } from '../constants';
import { MessageCircle, Plus, Minus, Layers, RotateCcw } from 'lucide-react';

export const Search: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden font-sans">
      <SearchHeader />
      <FilterBar />

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Left Column: Listings */}
        <div className="w-full lg:w-[55%] xl:w-[50%] h-full overflow-y-auto bg-white border-r border-gray-200">
          <div className="p-6 pb-20">
            
            {/* Breadcrumbs & Title */}
            <div className="mb-6">
              <div className="text-xs text-gray-500 mb-2 font-medium">
                Início <span className="mx-1">/</span> São Paulo, SP <span className="mx-1">/</span> Comprar
              </div>
              <h1 className="text-2xl font-medium text-gray-900 mb-1">
                3.206 Imóveis para comprar em São Paulo
              </h1>
              <p className="text-sm text-gray-400">
                Mostrando 1-20 de 3206
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SEARCH_PROPERTIES.map((property) => (
                 <PropertyCard key={property.id} property={property} />
              ))}
              {/* Repeat for visual volume */}
              {SEARCH_PROPERTIES.slice(0, 2).map((property, idx) => (
                 <PropertyCard key={`dup-${property.id}-${idx}`} property={property} />
              ))}
            </div>

          </div>
        </div>

        {/* Right Column: Map */}
        <div className="hidden lg:block w-[45%] xl:w-[50%] h-full relative bg-[#E5E3DF]">
           {/* Static Map Background Image */}
           <div 
             className="absolute inset-0 bg-cover bg-center opacity-100 grayscale-[0.2]"
             style={{ 
               backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000")',
             }}
           >
              {/* Overlay to fade the real photo into a map-like texture */}
              <div className="absolute inset-0 bg-[#E5E3DF]/80 mix-blend-hard-light"></div>
           </div>

           {/* Map UI Controls */}
           <button className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-brand-900 font-bold px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all z-10 text-sm flex items-center gap-2">
              <RotateCcw size={14} />
              Buscar nesta região
           </button>

           {/* Markers - replicating the screenshot look */}
           <div className="absolute top-[30%] left-[40%] transform hover:z-50 group">
              <div className="bg-brand-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md border-[2.5px] border-white cursor-pointer group-hover:scale-110 transition-transform whitespace-nowrap">
                 R$ 1.5M
              </div>
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto -mt-[2px]"></div>
           </div>

           <div className="absolute top-[45%] left-[55%] transform hover:z-50 group">
              <div className="bg-brand-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md border-[2.5px] border-white cursor-pointer group-hover:scale-110 transition-transform whitespace-nowrap">
                 R$ 795K
              </div>
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto -mt-[2px]"></div>
           </div>

           <div className="absolute top-[60%] left-[35%] transform hover:z-50 group">
              <div className="bg-brand-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md border-[2.5px] border-white cursor-pointer group-hover:scale-110 transition-transform whitespace-nowrap">
                 R$ 1.1M
              </div>
               <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto -mt-[2px]"></div>
           </div>

           <div className="absolute bottom-[25%] right-[30%] transform hover:z-50 group">
              <div className="bg-brand-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md border-[2.5px] border-white cursor-pointer group-hover:scale-110 transition-transform whitespace-nowrap">
                 R$ 2.4M
              </div>
               <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white mx-auto -mt-[2px]"></div>
           </div>

           {/* Zoom Controls */}
           <div className="absolute bottom-8 right-8 flex flex-col gap-2">
             <div className="bg-white rounded-lg shadow-lg flex flex-col overflow-hidden divide-y divide-gray-100">
                <button className="p-2 hover:bg-gray-50 text-gray-600">
                   <Plus size={24} />
                </button>
                <button className="p-2 hover:bg-gray-50 text-gray-600">
                   <Minus size={24} />
                </button>
             </div>
             
             <button className="bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 text-gray-600">
                <Layers size={24} />
             </button>
           </div>

        </div>

        {/* WhatsApp Floating Button */}
        <a 
          href="#" 
          className="absolute bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center lg:right-auto lg:left-[calc(55%-4rem)] xl:left-[calc(50%-4rem)]"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={32} fill="white" className="text-white" />
        </a>

      </div>
    </div>
  );
};