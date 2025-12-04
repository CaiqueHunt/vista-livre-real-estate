import React from 'react';
import { SearchHeader } from '../components/SearchHeader';
import { Footer } from '../components/Footer';
import { 
  Map, Video, Scan, Share2, BedDouble, Bath, Ruler, Car, 
  Heart, Info, School, Bus, Store, GraduationCap
} from 'lucide-react';

export const PropertyDetails: React.FC = () => {
  // Mock data specific to the screenshot
  const propertyData = {
    title: "Apartamento à venda, Vila Leopoldina",
    subtitle: "Apartamento à venda, Vila Leopoldina, São Paulo, SP",
    address: "Avenida Mofarrej, Vila Leopoldina, São Paulo - SP",
    price: 1120000,
    condoPrice: 1265,
    iptuPrice: 265,
    beds: 3,
    baths: 3,
    area: 94,
    parking: 2,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200", // Main
      "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1502005229766-52835225e528?auto=format&fit=crop&q=80&w=600"
    ],
    description: `Apresentamos este apartamento padrão de 3 quartos, sendo 1 suíte, com 94 m² de área total, localizado no empreendimento Living Club Refuge, na região de Vila Leopoldina, em São Paulo. Construído em 2008, este imóvel está à venda por R$ 1.120.000. O apartamento conta com uma planta bem distribuída, com bom aproveitamento dos espaços. A sala ampla e integrada à cozinha permite uma ótima circulação e integração entre os ambientes. Os três quartos, sendo um deles suíte, oferecem privacidade e conforto aos moradores.

O Living Club Refuge oferece diversas comodidades aos seus moradores, como quadra poliesportiva, guarita com segurança, piscina, portaria 24 horas, salão de festas, salão com jogos, playground, sala de academia e piscina infantil. Além disso, o condomínio conta com portão eletrônico e churrasqueira, proporcionando momentos de lazer e integração. Esta é uma excelente oportunidade para quem busca um apartamento confortável, moderno e com ótima infraestrutura de lazer.`,
    amenities: [
      "Elevador", "Portaria 24h", "Sala de Massagem", "Salão com Jogos", 
      "Sala de Academia", "Salão gourmet", "Brinquedoteca", "Piscina"
    ],
    details: [
       "Portaria 24h", "Piscina", "Churrasqueira", "Elevador", 
       "Aceita Pet", "Sala de Massagem", "Varanda"
    ]
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <SearchHeader />
      
      <main className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
        
        {/* Breadcrumbs & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="text-xs text-gray-500">
            Início <span className="mx-2">›</span> São Paulo <span className="mx-2">›</span> Vila Leopoldina <span className="mx-2">›</span> AP14455_SKY_REF
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Map size={16} /> Mapa
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Video size={16} /> Vídeo do Imóvel
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Scan size={16} /> Tour virtual imóvel
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              <Share2 size={16} /> Compartilhar
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 md:gap-4 h-[300px] md:h-[500px] rounded-2xl overflow-hidden mb-8 relative">
          <div className="col-span-2 row-span-2 relative group cursor-pointer">
            <img src={propertyData.images[0]} className="w-full h-full object-cover" alt="Main" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-4 left-4 bg-gray-900/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1 backdrop-blur-sm">
               <Video size={12} /> 49
            </div>
          </div>
          <div className="col-span-1 row-span-1 relative group cursor-pointer hidden md:block">
            <img src={propertyData.images[1]} className="w-full h-full object-cover" alt="Detail 1" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
          </div>
          <div className="col-span-1 row-span-1 relative group cursor-pointer hidden md:block">
            <img src={propertyData.images[2]} className="w-full h-full object-cover" alt="Detail 2" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
          </div>
          <div className="col-span-1 row-span-1 relative group cursor-pointer hidden md:block">
            <img src={propertyData.images[3]} className="w-full h-full object-cover" alt="Detail 3" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
          </div>
          <div className="col-span-1 row-span-1 relative group cursor-pointer hidden md:block">
            <img src={propertyData.images[4]} className="w-full h-full object-cover" alt="Detail 4" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-4 right-4 bg-gray-900/80 text-white text-sm font-semibold px-3 py-1.5 rounded backdrop-blur-sm">
              +44 Fotos <span className="block text-[10px] font-normal">Ver todas</span>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Left Column (Main Info) */}
          <div className="flex-1">
            
            {/* Header Info */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-brand-900 mb-2">{propertyData.title}</h1>
              <p className="text-gray-900 font-semibold text-lg mb-1">{propertyData.subtitle}</p>
              <p className="text-gray-500 text-sm mb-6">{propertyData.address}</p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-t border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <BedDouble size={24} className="text-gray-400" />
                  <div>
                    <span className="block font-bold text-gray-900">{propertyData.beds} quartos</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Bath size={24} className="text-gray-400" />
                  <div>
                    <span className="block font-bold text-gray-900">{propertyData.baths} banheiros</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Ruler size={24} className="text-gray-400" />
                  <div>
                    <span className="block font-bold text-gray-900">{propertyData.area} m² útil</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Car size={24} className="text-gray-400" />
                  <div>
                    <span className="block font-bold text-gray-900">{propertyData.parking} vagas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Sobre o imóvel</h2>
              <div className="text-gray-600 text-sm leading-relaxed space-y-4">
                 <p>{propertyData.description}</p>
                 <p className="mt-4">Localizado no condomínio Residencial, em Vila Leopoldina.</p>
                 <p>Desfrute de um imóvel com diversas comodidades como:</p>
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    {propertyData.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        {detail}
                      </li>
                    ))}
                 </ul>
              </div>
            </div>

            {/* Amenities */}
            <div className="mb-10">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Comodidades do condomínio</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-8">
                {propertyData.amenities.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Neighborhood */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Conheça o Bairro</h2>
              <p className="text-gray-500 mb-4">Explorar Vila Leopoldina</p>
              
              {/* Map Placeholder */}
              <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-8">
                 <img 
                   src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200"
                   className="w-full h-full object-cover"
                   alt="Map view"
                 />
                 <div className="absolute inset-0 bg-black/20"></div>
                 <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 font-bold mb-1">
                      <Map size={18} /> Vila Leopoldina
                    </div>
                    <div className="text-xs opacity-90">Excelente infraestrutura e localização privilegiada</div>
                 </div>
              </div>

              {/* Points of Interest */}
              
              {/* Education */}
              <div className="mb-8">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="bg-brand-50 p-2 rounded-full text-brand-900">
                       <GraduationCap size={20} />
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900">Educação</h3>
                       <p className="text-xs text-gray-500">Escolas e universidades num raio de 1.5km</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Item 1 */}
                    <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="School" />
                       <div>
                          <h4 className="font-bold text-sm text-gray-900">Senai Vila Leopoldina - Mariano Ferraz</h4>
                          <div className="flex items-center gap-1 text-xs mt-1 text-orange-500 font-bold">
                             4.8 <span>★ ★ ★ ★ ★</span> <span className="text-gray-400 font-normal">(570)</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 0.7 km</p>
                       </div>
                    </div>
                     {/* Item 2 */}
                     <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="School" />
                       <div>
                          <h4 className="font-bold text-sm text-gray-900">EMEF ANIBAL FREIRE, MIN.</h4>
                          <div className="flex items-center gap-1 text-xs mt-1 text-gray-400">
                             N/A <span>★ ★ ★ ★ ★</span> <span className="text-gray-400 font-normal">(0)</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 1.1 km</p>
                       </div>
                    </div>
                    {/* Item 3 */}
                    <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="School" />
                       <div>
                          <h4 className="font-bold text-sm text-gray-900">Colégio Madre Paula Montalt Escolápias</h4>
                          <div className="flex items-center gap-1 text-xs mt-1 text-gray-400">
                             N/A <span>★ ★ ★ ★ ★</span> <span className="text-gray-400 font-normal">(0)</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 1.5 km</p>
                       </div>
                    </div>
                    {/* Item 4 */}
                    <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="School" />
                       <div>
                          <h4 className="font-bold text-sm text-gray-900">Beacon School | unidade Campus</h4>
                          <div className="flex items-center gap-1 text-xs mt-1 text-gray-400">
                             N/A <span>★ ★ ★ ★ ★</span> <span className="text-gray-400 font-normal">(0)</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 0.4 km</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Transport */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-brand-50 p-2 rounded-full text-brand-900">
                       <Bus size={20} />
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900">Transporte Público</h3>
                       <p className="text-xs text-gray-500">Estações de metrô e trem próximas</p>
                    </div>
                 </div>
                 
                 <div className="bg-gray-50 rounded-xl overflow-hidden divide-y divide-gray-200 border border-gray-100">
                    <div className="p-3 flex justify-between items-center text-sm">
                       <span className="flex items-center gap-2 font-medium text-gray-700"><div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>Av. Mofarrej, 761</span>
                       <span className="bg-white px-2 py-0.5 rounded border border-gray-200 font-bold text-xs text-brand-900">0.1 km</span>
                    </div>
                    <div className="p-3 flex justify-between items-center text-sm">
                       <span className="flex items-center gap-2 font-medium text-gray-700"><div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>Rua Mergenthaler, 598</span>
                       <span className="bg-white px-2 py-0.5 rounded border border-gray-200 font-bold text-xs text-brand-900">0.4 km</span>
                    </div>
                    <div className="p-3 flex justify-between items-center text-sm">
                       <span className="flex items-center gap-2 font-medium text-gray-700"><div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>Rua Mergenthaler, 1100</span>
                       <span className="bg-white px-2 py-0.5 rounded border border-gray-200 font-bold text-xs text-brand-900">0.4 km</span>
                    </div>
                    <div className="p-3 flex justify-between items-center text-sm">
                       <span className="flex items-center gap-2 font-medium text-gray-700"><div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>Av. Dr. Gastão Vidigal, 500</span>
                       <span className="bg-white px-2 py-0.5 rounded border border-gray-200 font-bold text-xs text-brand-900">0.7 km</span>
                    </div>
                 </div>
              </div>

              {/* Leisure */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-brand-50 p-2 rounded-full text-brand-900">
                       <Store size={20} />
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900">Lazer e Conveniência</h3>
                       <p className="text-xs text-gray-500">O que você encontra num raio de 2.5km</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1496564632483-a2e6e30164c0?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="Park" />
                       <div>
                          <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">PARQUE</span>
                          <h4 className="font-bold text-sm text-gray-900">Praça Órion</h4>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 0.8 km</p>
                       </div>
                    </div>
                    <div className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                       <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=100&h=100" className="w-16 h-16 rounded-lg object-cover" alt="Store" />
                       <div>
                          <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">SHOPPING</span>
                          <h4 className="font-bold text-sm text-gray-900">Hering</h4>
                          <p className="text-xs text-gray-500 mt-1">Aprox. 1.0 km</p>
                       </div>
                    </div>
                 </div>
              </div>

            </div>
             <div className="flex justify-center">
                 <button className="border border-gray-300 text-gray-600 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Ver mais imóveis
                 </button>
             </div>

          </div>

          {/* Right Column (Sticky Sidebar) */}
          <div className="lg:w-[380px] shrink-0">
             <div className="sticky top-24">
                <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100 p-6">
                   <div className="mb-4">
                      <span className="text-xs text-gray-500 font-medium">Valor do imóvel</span>
                      <div className="flex items-center gap-3">
                         <h2 className="text-3xl font-extrabold text-gray-900">{formatCurrency(propertyData.price)}</h2>
                         <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">Ótimo preço</span>
                      </div>
                      <button className="text-sm text-brand-900 font-bold hover:underline flex items-center gap-1 mt-1">
                         Entenda se é um bom negócio <span className="text-xs">›</span>
                      </button>
                   </div>

                   <div className="space-y-2 mb-6 text-sm text-gray-600">
                      <div className="flex justify-between">
                         <span className="flex items-center gap-1">Condomínio <Info size={14} className="text-gray-400" /></span>
                         <span className="font-medium text-gray-900">{formatCurrency(propertyData.condoPrice)}</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="flex items-center gap-1">IPTU <Info size={14} className="text-gray-400" /></span>
                         <span className="font-medium text-gray-900">12x {formatCurrency(propertyData.iptuPrice)}</span>
                      </div>
                   </div>

                   <div className="space-y-3 mb-6">
                      <button className="w-full bg-brand-700 hover:bg-brand-800 text-white font-bold py-3.5 rounded-full transition-all shadow-lg shadow-brand-700/20">
                         Agendar visita
                      </button>
                      <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3.5 rounded-full transition-all">
                         Receber contato em breve
                      </button>
                   </div>

                   <div className="flex justify-center gap-6 pt-4 border-t border-gray-100">
                      <button className="flex items-center gap-2 text-sm text-gray-600 font-bold hover:text-red-500 transition-colors">
                         <Heart size={18} /> Favoritar
                      </button>
                      <button className="flex items-center gap-2 text-sm text-gray-600 font-bold hover:text-brand-900 transition-colors">
                         <Share2 size={18} /> Compartilhar
                      </button>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};