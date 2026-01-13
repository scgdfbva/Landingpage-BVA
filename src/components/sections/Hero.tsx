import React from 'react';
import { useSiteConfig } from '../../context/SiteConfigContext';
import ChevronDownIcon from '../common/icons/ChevronDownIcon';

const Hero: React.FC = () => {
  const { config } = useSiteConfig();

  const handleScrollToCourses = () => {
    const element = document.getElementById('cursos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 🎯 Propósito técnico: Manejador de evento para el scroll suave hacia la sección de ubicaciones.
  // 🧩 Motivo del diseño: Mejorar la UX evitando saltos bruscos y garantizando la navegación en la SPA.
  const handleScrollToLocations = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('ubicacion');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-[65vh] sm:h-[75vh] md:h-[85vh] w-full overflow-hidden flex items-center justify-center transition-all duration-500 ease-in-out"
    >
      {/* Background Image con Zoom Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-linear hover:scale-110"
        style={{ backgroundImage: `url('${config.hero.backgroundImage}')` }}
      ></div>

      {/* Overlay Gradiente sofisticado */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 via-brand-blue/70 to-black/40"
      ></div>

      {/* Contenido Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
        <div className="md:w-3/4 lg:w-3/5 space-y-6 sm:space-y-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl transition-all hover:bg-white/20 group cursor-default max-w-full">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shrink-0"></span>
            <span className="text-white font-black text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] truncate">Educación para el Futuro</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.1] sm:leading-[0.9] drop-shadow-2xl">
            Tu Futuro <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">Tecnológico</span> <br />
            Comienza Aquí
          </h1>

          <p className="text-base sm:text-xl md:text-2xl text-gray-100 font-medium leading-relaxed max-w-2xl drop-shadow-lg opacity-90 mx-auto md:mx-0">
            Únete a la red de conocimiento más grande de Aragua. Fórmate con expertos en las áreas más demandadas del mercado global.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-4 sm:pt-6">
            <button
              onClick={handleScrollToCourses}
              className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white text-gray-900 font-black uppercase tracking-widest text-[10px] sm:text-xs rounded-2xl shadow-2xl shadow-white/10 hover:shadow-sky-500/40 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Explorar Cursos</span>
            </button>
            <a
              href="#ubicacion"
              onClick={handleScrollToLocations}
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-transparent border-2 border-white/20 text-white font-black uppercase tracking-widest text-[10px] sm:text-xs rounded-2xl hover:bg-white/10 hover:border-white transition-all duration-500 backdrop-blur-sm text-center"
            >
              Nuestras Sedes
            </a>
          </div>
        </div>
      </div>

      {/* Indicador de Scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDownIcon className="h-8 w-8 opacity-70" />
      </div>
    </section>
  );
};

export default Hero;