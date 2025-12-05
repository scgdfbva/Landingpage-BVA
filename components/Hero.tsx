import React from 'react';
import { useSiteConfig } from '../context/SiteConfigContext';
import ChevronDownIcon from './icons/ChevronDownIcon';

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
      className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center"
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
        <div className="md:w-2/3 lg:w-1/2 space-y-8 animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-400/20 border border-sky-400/30 text-sky-200 font-semibold text-sm tracking-wide uppercase backdrop-blur-sm">
            Educación para el Futuro
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
            Tu Futuro <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">Tecnológico</span> <br/>
            Comienza Aquí
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 font-light leading-relaxed max-w-xl shadow-black drop-shadow-md">
            Únete a la red de conocimiento más grande de Aragua. Fórmate en programación, robótica, diseño y más con expertos calificados.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <button 
              onClick={handleScrollToCourses}
              className="w-full sm:w-auto px-8 py-4 bg-white text-brand-blue font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300"
            >
              Explorar Cursos
            </button>
            <a 
              href="#ubicacion"
              onClick={handleScrollToLocations}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm"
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

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;