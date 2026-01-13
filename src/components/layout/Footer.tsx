import React from 'react';
import FacebookIcon from '../common/icons/FacebookIcon';
import TwitterIcon from '../common/icons/TwitterIcon';
import YoutubeIcon from '../common/icons/YoutubeIcon';
import TiktokIcon from '../common/icons/TiktokIcon';
import InstagramIcon from '../common/icons/InstagramIcon';
import { useSiteConfig } from '../../context/SiteConfigContext';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  const { config } = useSiteConfig();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contacto" className="bg-slate-900 text-slate-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 text-center sm:text-left">

          {/* Columna 1: Info Brand */}
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center sm:items-start">
            <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold">Bibliotecas Virtuales</h3>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400 mx-auto sm:mx-0">
              Democratizando el acceso al conocimiento y la tecnología en el estado Aragua. Formación de calidad al alcance de todos.
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6 border-b border-slate-700 pb-2 inline-block">Explorar</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              <li><a href="#home" onClick={handleSmoothScroll} className="hover:text-sky-400 transition-colors flex items-center justify-center sm:justify-start group"><span className="hidden sm:block mr-2 text-sky-500 transform transition-transform group-hover:translate-x-1">›</span> Inicio</a></li>
              <li><a href="#cursos" onClick={handleSmoothScroll} className="hover:text-sky-400 transition-colors flex items-center justify-center sm:justify-start group"><span className="hidden sm:block mr-2 text-sky-500 transform transition-transform group-hover:translate-x-1">›</span> Cursos y Pensum</a></li>
              <li><a href="#nosotros" onClick={handleSmoothScroll} className="hover:text-sky-400 transition-colors flex items-center justify-center sm:justify-start group"><span className="hidden sm:block mr-2 text-sky-500 transform transition-transform group-hover:translate-x-1">›</span> Sobre Nosotros</a></li>
              <li><a href="#ubicacion" onClick={handleSmoothScroll} className="hover:text-sky-400 transition-colors flex items-center justify-center sm:justify-start group"><span className="hidden sm:block mr-2 text-sky-500 transform transition-transform group-hover:translate-x-1">›</span> Ubica tu Sede</a></li>
            </ul>
          </div>

          {/* Columna 3: Social */}
          <div className="flex flex-col items-center sm:items-start sm:col-span-2 md:col-span-1">
            <h4 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6 border-b border-slate-700 pb-2 inline-block">Conecta</h4>
            <div className="flex space-x-3 sm:space-x-4 mb-4 sm:mb-6 justify-center sm:justify-start">
              {config.socials.facebook && <a href={config.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-[#1877F2] hover:text-white transition-all duration-300 transform hover:scale-110"><FacebookIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.instagram && <a href={config.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-[#E1306C] hover:text-white transition-all duration-300 transform hover:scale-110"><InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.twitter && <a href={config.socials.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"><TwitterIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.youtube && <a href={config.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-[#FF0000] hover:text-white transition-all duration-300 transform hover:scale-110"><YoutubeIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.tiktok && <a href={config.socials.tiktok} target="_blank" rel="noreferrer" aria-label="Tiktok" className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"><TiktokIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto sm:mx-0">Síguenos para enterarte de nuevos cursos y eventos.</p>
          </div>

        </div>

        <div className="mt-10 sm:mt-16 border-t border-slate-800 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs sm:text-sm text-center md:text-left gap-4">
          <p>&copy; {new Date().getFullYear()} Bibliotecas Virtuales de Aragua. Gobierno Bolivariano de Aragua.</p>

          <button
            onClick={onAdminClick}
            className="mt-4 md:mt-0 text-slate-600 hover:text-slate-400 transition-colors focus:outline-none"
          >
            Portal Administrativo
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;