import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import YoutubeIcon from './icons/YoutubeIcon';
import TiktokIcon from './icons/TiktokIcon';
import InstagramIcon from './icons/InstagramIcon';

// 🔹 SRP: El componente Footer se encarga exclusivamente de renderizar el pie de página.
const Footer: React.FC = () => {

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
    <footer id="contacto" className="bg-brand-blue text-white">
      <div className="px-4 py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="font-bold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#home" onClick={handleSmoothScroll} className="hover:text-sky-300 transition-colors">Inicio</a></li>
              <li><a href="#cursos" onClick={handleSmoothScroll} className="hover:text-sky-300 transition-colors">Cursos</a></li>
              <li><a href="#nosotros" onClick={handleSmoothScroll} className="hover:text-sky-300 transition-colors">Nosotros</a></li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-lg mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="hover:text-sky-300"><FacebookIcon className="h-6 w-6"/></a>
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity"><InstagramIcon className="h-6 w-6"/></a>
              <a href="#" aria-label="Twitter" className="hover:text-sky-300"><TwitterIcon className="h-6 w-6"/></a>
              <a href="#" aria-label="YouTube" className="hover:text-sky-300"><YoutubeIcon className="h-6 w-6"/></a>
              <a href="#" aria-label="Tiktok" className="hover:text-sky-300"><TiktokIcon className="h-6 w-6"/></a>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Bibliotecas Virtuales de Aragua. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;