import React from 'react';
import { Heart, Play } from 'lucide-react';
import { Property } from '../types';
import { useNavigate } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const navigate = useNavigate();

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div 
      onClick={() => navigate(`/imovel/${property.id}`)}
      className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 cursor-pointer flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Play Icon Overlay */}
        <div className="absolute top-4 right-4 bg-black/40 p-2 rounded-full backdrop-blur-sm hover:bg-brand-900/80 transition-colors z-10">
          <Play size={14} className="text-white fill-white" />
        </div>

        {/* Carousel Dots Mockup */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/60"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/60"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/60"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/60"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-1 gap-1">
        
        {/* Header: Subtype and Heart */}
        <div className="flex justify-between items-center mb-1">
           <span className="text-brand-700 text-xs font-bold uppercase tracking-wide">
             {property.subtype}
           </span>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               // logic to toggle favorite
             }}
             className="text-gray-400 hover:text-red-500 transition-colors"
           >
             <Heart size={20} />
           </button>
        </div>
        
        {/* Title */}
        <h3 className="font-bold text-gray-900 text-lg leading-tight line-clamp-2">
          {property.title}
        </h3>
        
        {/* Location */}
        <p className="text-gray-500 text-sm mb-3">
          {property.location} <span className="hidden sm:inline">- São Paulo - SP</span>
        </p>

        {/* Specs */}
        <div className="flex items-center gap-3 text-gray-600 text-sm mb-auto border-b border-gray-100 pb-4">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-900">{property.area} m²</span> Útil
          </div>
          <div className="w-px h-3 bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-900">{property.beds}</span>
            <span className="hidden xl:inline">Quartos</span>
            <span className="xl:hidden">Q</span>
          </div>
           <div className="w-px h-3 bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-900">{property.baths}</span>
            <span className="hidden xl:inline">Banheiros</span>
            <span className="xl:hidden">B</span>
          </div>
        </div>

        {/* Price Section */}
        <div className="flex flex-col gap-0.5 mt-3">
          <div className="flex justify-between text-xs text-gray-500 font-medium">
              <span>Condomínio</span>
              <span>{property.condoPrice && property.condoPrice > 0 ? formatPrice(property.condoPrice) : '-'}</span>
          </div>
          
          <div className="flex justify-between items-end mt-0.5">
             <span className="text-sm font-medium text-gray-700">Venda</span>
             <span className="text-brand-900 font-extrabold text-xl">
              {formatPrice(property.price)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};