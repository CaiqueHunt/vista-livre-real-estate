import React from 'react';
import { Navbar } from '../components/Navbar';
import { SearchBar } from '../components/SearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { Footer } from '../components/Footer';
import { HERO_IMAGE, FEATURED_PROPERTIES } from '../constants';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-900 selection:text-white">
      
      {/* Hero Section */}
      <div className="relative h-[650px] w-full">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30"></div>
        </div>

        <Navbar />

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-4 max-w-[1440px] mx-auto pb-12">
          <div className="text-center mb-10 mt-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 tracking-tight drop-shadow-lg">
              Encontre o seu novo lar
            </h1>
            <p className="text-white/90 text-lg font-normal drop-shadow-md">
              Especialista em apartamentos novos
            </p>
          </div>

          <div className="w-full max-w-5xl">
            <SearchBar />
             
             <div className="text-center mt-6">
                <a href="#" className="text-white text-sm font-medium hover:underline drop-shadow-md">
                   Anuncie seu imóvel gratuitamente
                </a>
             </div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold text-brand-900 mb-10">
          Imóveis em destaque à venda
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={32} fill="white" className="text-white" />
      </a>

    </div>
  );
};