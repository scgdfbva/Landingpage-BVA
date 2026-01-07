import React, { useState, useRef, useEffect } from 'react';
import { ABOUT_US_DATA } from '../constants';
import { AboutInfo } from '../types';
import AboutModal from './AboutModal';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

// 🔹 SRP: Este componente se especializa en renderizar una tarjeta de previsualización para el carrusel.
// Muestra un extracto del contenido y dispara un evento al ser clickeado.
const CarouselCard: React.FC<{ item: AboutInfo; onSelect: () => void }> = ({ item, onSelect }) => (
  <div className="flex-shrink-0 w-[30rem] mr-8 last:mr-0 snap-center">
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200 h-full flex flex-col justify-between transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer" onClick={onSelect}>
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 truncate">{item.title}</h3>
        {/* Contenedor con altura fija y máscara para el efecto de desvanecimiento */}
        <div className="relative h-40 overflow-hidden text-gray-600 leading-relaxed">
          {item.content}
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
      <span className="mt-4 text-sky-600 hover:text-sky-800 font-semibold self-start">
        Leer más &rarr;
      </span>
    </div>
  </div>
);

interface AboutSectionProps {
  activeAboutModalId: string | null;
  setActiveAboutModalId: (id: string | null) => void;
}
// 🔹 SRP: Este componente ahora gestiona la sección "Nosotros" como un carrusel interactivo.
// Orquesta la renderización de las tarjetas, la navegación del carrusel y la apertura del modal.
const AboutSection: React.FC<AboutSectionProps> = ({ activeAboutModalId, setActiveAboutModalId }) => {
  const [selectedItem, setSelectedItem] = useState<AboutInfo | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // 🔹 useEffect sincroniza el estado local con las props que vienen de App.tsx.
  // Esto permite que un componente externo (Header) controle este componente (AboutSection).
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
      // 🔹 Se actualiza el valor del scroll para que coincida con el nuevo ancho de la tarjeta.
      // Ancho (w-[30rem] -> 480px) + margen (mr-8 -> 32px) = 512px
      const scrollAmount = direction === 'left' ? -512 : 512;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="nosotros" className="py-16 bg-gray-50 overflow-hidden">
      {/* 🔹 El título se mantiene centrado con un ancho máximo para mantener la consistencia del layout. */}
      <div className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Nosotros</h2>
          <p className="text-gray-600 mt-2">Conoce nuestra historia y los pilares que nos guían.</p>
        </div>
      </div>
      
      {/* 🔹 El carrusel ahora se extiende a lo ancho de la pantalla para mayor impacto visual. */}
      <div className="relative">
        {/* Contenedor del Carrusel con padding lateral para que las tarjetas no toquen los bordes */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory py-4 scrollbar-hide pl-4 sm:pl-8 md:pl-16"
        >
          {ABOUT_US_DATA.map(item => (
            <CarouselCard
              key={item.id}
              item={item}
              onSelect={() => setActiveAboutModalId(item.id)}
            />
          ))}
        </div>
        
        {/* 🔹 Botones de Navegación ajustados a los bordes del nuevo contenedor full-width. */}
        <div className="hidden md:block">
          <button
            onClick={() => scroll('left')}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition z-10"
            aria-label="Anterior"
          >
            <ChevronLeftIcon className="h-6 w-6 text-brand-blue" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition z-10"
            aria-label="Siguiente"
          >
            <ChevronRightIcon className="h-6 w-6 text-brand-blue" />
          </button>
        </div>
      </div>
      
      {/* 🔹 OCP: El modal se renderiza aquí de forma condicional, extendiendo la funcionalidad
          de la sección sin modificar las tarjetas en sí. */}
      {selectedItem && (
        <AboutModal 
          item={selectedItem} 
          onClose={() => setActiveAboutModalId(null)} 
        />
      )}
      
      {/* 🔹 Pequeño hack para ocultar la barra de scroll en todos los navegadores */}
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