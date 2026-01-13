import React, { useState, useRef, useEffect } from 'react';
import { ABOUT_US_DATA } from '../constants';
import { AboutInfo } from '../types';
import AboutModal from './AboutModal';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

// 🔹 SRP: Tarjeta de previsualización responsive para el carrusel
// ✨ Responsive SOTA: ancho adaptativo, tipografía fluida, touch-friendly
const CarouselCard: React.FC<{ item: AboutInfo; onSelect: () => void }> = ({ item, onSelect }) => (
  <div className="flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[30rem] mr-4 sm:mr-6 md:mr-8 last:mr-0 snap-center">
    <div
      className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl p-4 sm:p-5 md:p-6 border border-gray-100 hover:border-sky-200 h-full flex flex-col justify-between transform hover:-translate-y-1 md:hover:-translate-y-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect()}
    >
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 truncate">{item.title}</h3>
        {/* Contenedor con altura fija responsive y máscara para el efecto de desvanecimiento */}
        <div className="relative h-28 sm:h-32 md:h-40 overflow-hidden text-gray-600 leading-relaxed text-sm sm:text-base">
          {item.content}
          <div className="absolute bottom-0 left-0 w-full h-12 sm:h-16 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
      <span className="mt-3 sm:mt-4 text-sky-600 hover:text-sky-800 font-semibold self-start inline-flex items-center gap-1 text-sm sm:text-base group">
        Leer más
        <span className="transform transition-transform group-hover:translate-x-1">→</span>
      </span>
    </div>
  </div>
);

interface AboutSectionProps {
  activeAboutModalId: string | null;
  setActiveAboutModalId: (id: string | null) => void;
}

// 🔹 SRP: Sección "Nosotros" con carrusel interactivo responsive
const AboutSection: React.FC<AboutSectionProps> = ({ activeAboutModalId, setActiveAboutModalId }) => {
  const [selectedItem, setSelectedItem] = useState<AboutInfo | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // 🔹 useEffect sincroniza el estado local con las props que vienen de App.tsx.
  useEffect(() => {
    if (activeAboutModalId) {
      const itemToSelect = ABOUT_US_DATA.find(item => item.id === activeAboutModalId);
      setSelectedItem(itemToSelect || null);
    } else {
      setSelectedItem(null);
    }
  }, [activeAboutModalId]);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      // Calcula el ancho de scroll basado en el viewport
      const cardWidth = carouselRef.current.querySelector('div > div')?.clientWidth || 400;
      const scrollAmount = direction === 'left' ? -cardWidth - 32 : cardWidth + 32;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="nosotros" className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50 overflow-hidden">
      {/* Título centrado con tipografía fluida */}
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Nosotros</h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-brand-blue to-sky-400 mx-auto mt-3 sm:mt-4 rounded-full" />
          <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Conoce nuestra historia y los pilares que nos guían.
          </p>
        </div>
      </div>

      {/* Carrusel full-width con scroll suave */}
      <div className="relative">
        {/* Contenedor del Carrusel con padding responsive */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory py-4 scrollbar-hide pl-4 sm:pl-6 md:pl-8 lg:pl-16 scroll-smooth"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {ABOUT_US_DATA.map(item => (
            <CarouselCard
              key={item.id}
              item={item}
              onSelect={() => setActiveAboutModalId(item.id)}
            />
          ))}
          {/* Espaciado final para el último elemento */}
          <div className="flex-shrink-0 w-4 sm:w-6 md:w-8 lg:w-16" aria-hidden="true" />
        </div>

        {/* Botones de Navegación - ocultos en móvil, visibles en tablet+ */}
        <div className="hidden sm:block">
          <button
            onClick={() => scroll('left')}
            className="absolute top-1/2 left-2 sm:left-4 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all z-10 hover:scale-110"
            aria-label="Anterior"
          >
            <ChevronLeftIcon className="h-5 w-5 sm:h-6 sm:w-6 text-brand-blue" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute top-1/2 right-2 sm:right-4 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all z-10 hover:scale-110"
            aria-label="Siguiente"
          >
            <ChevronRightIcon className="h-5 w-5 sm:h-6 sm:w-6 text-brand-blue" />
          </button>
        </div>

        {/* Indicadores de scroll para móvil */}
        <div className="sm:hidden flex justify-center mt-4 gap-2">
          <span className="text-xs text-gray-400">← Desliza para ver más →</span>
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <AboutModal
          item={selectedItem}
          onClose={() => setActiveAboutModalId(null)}
        />
      )}

      {/* Estilos para ocultar scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;