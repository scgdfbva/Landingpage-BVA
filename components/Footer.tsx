import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import YoutubeIcon from './icons/YoutubeIcon';
import TiktokIcon from './icons/TiktokIcon';
import InstagramIcon from './icons/InstagramIcon';

// 🔹 SRP: Footer responsive SOTA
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
      <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12 max-w-7xl mx-auto">
        {/* Grid responsive: stack en móvil, row en tablet+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 md:gap-12 text-center sm:text-left">

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              <li>
                <a
                  href="#home"
                  onClick={handleSmoothScroll}
                  className="text-sm sm:text-base hover:text-sky-300 transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="transform transition-transform group-hover:-translate-x-1">←</span>
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#cursos"
                  onClick={handleSmoothScroll}
                  className="text-sm sm:text-base hover:text-sky-300 transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="transform transition-transform group-hover:-translate-x-1">←</span>
                  Cursos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={handleSmoothScroll}
                  className="text-sm sm:text-base hover:text-sky-300 transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="transform transition-transform group-hover:-translate-x-1">←</span>
                  Nosotros
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Síguenos</h4>
            <div className="flex items-center gap-3 sm:gap-4">
              <a href="#" aria-label="Facebook" className="hover:text-sky-300 transition-colors hover:scale-110 transform">
                <FacebookIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity hover:scale-110 transform">
                <InstagramIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-sky-300 transition-colors hover:scale-110 transform">
                <TwitterIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-sky-300 transition-colors hover:scale-110 transform">
                <YoutubeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="#" aria-label="Tiktok" className="hover:text-sky-300 transition-colors hover:scale-110 transform">
                <TiktokIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 sm:mt-10 md:mt-12 border-t border-white/20 pt-4 sm:pt-6 text-center text-gray-300 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Bibliotecas Virtuales de Aragua. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;