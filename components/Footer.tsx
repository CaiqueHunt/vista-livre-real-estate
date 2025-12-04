import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100 mt-20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
             <div className="flex flex-col leading-none mb-2">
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
            <p className="text-gray-500 text-sm">
              CRECI: 35969
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-brand-900 font-bold text-lg">Conheça</h4>
            <ul className="flex flex-col gap-3 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-brand-900">Financiamento</a></li>
              <li><a href="#" className="hover:text-brand-900">Quanto Vale Seu Imóvel?</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-brand-900 font-bold text-lg">Contato</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-600">
               <p className="font-bold text-brand-900">Vista Livre 38.418.044/0001-09</p>
               <p>Av Marques de São Vicente, 2219 - Agua Branca, São Paulo/SP - São Paulo</p>
               <p>(11) 99310-8450</p>
               <p>Fale conosco</p>
            </div>
          </div>

          {/* CTA & Social */}
          <div className="flex flex-col gap-6">
            <button className="bg-brand-900 text-white font-bold py-3 px-6 rounded-md hover:bg-brand-800 transition-colors w-full md:w-auto text-sm">
              Cadastre seu imóvel
            </button>
            
            <div className="flex flex-col gap-3">
              <span className="text-sm font-bold text-black">Acompanhe nossas redes</span>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-brand-900 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-600 hover:text-brand-900 transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div className="flex gap-6">
            <span>© Vista Livre.</span>
            <span>Todos os direitos reservados.</span>
            <a href="#" className="underline decoration-gray-300">Termos de uso</a>
          </div>
          <div className="flex items-center gap-1">
            <span>Desenvolvido por</span>
            <span className="font-bold text-blue-600">Superlógica</span>
            <span className="text-blue-400">mobi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};