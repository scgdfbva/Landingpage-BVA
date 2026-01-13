import React, { useRef, useEffect } from 'react';
import { LOCATIONS } from '../constants';
import { Location } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

// 🔹 SRP: Componente para renderizar una única vista de ubicación
// ✨ Responsive SOTA: layout adaptativo, mapa con altura dinámica
const LocationCard: React.FC<{ location: Location }> = ({ location }) => (
  <div id={location.id} className="flex-shrink-0 w-full snap-center">
    <div className="bg-white">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 md:py-6">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{location.name}</h3>
        <p className="text-gray-600 mt-1 text-sm sm:text-base md:text-lg">{location.address}</p>
      </div>
      {/* Mapa con altura responsive */}
      <div className="h-56 sm:h-72 md:h-80 lg:h-96 bg-gray-200 flex items-center justify-center">
        {location.mapUrl ? (
          <iframe
            src={location.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Ubicación de ${location.name}`}
          />
        ) : (
          <p className="text-gray-500 text-sm sm:text-base">Mapa Próximamente Disponible</p>
        )}
      </div>
    </div>
  </div>
);

interface LocationSectionProps {
  selectedLocationId: string;
  setSelectedLocationId: (id: string) => void;
}

// 🔹 SRP: Gestiona el carrusel de ubicaciones responsive
const LocationSection: React.FC<LocationSectionProps> = ({ selectedLocationId, setSelectedLocationId }) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const selectedElement = document.getElementById(selectedLocationId);
    if (selectedElement && carouselRef.current) {
      carouselRef.current.scrollTo({ left: selectedElement.offsetLeft, behavior: 'smooth' });
    }
  }, [selectedLocationId]);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const currentIndex = LOCATIONS.findIndex(loc => loc.id === selectedLocationId);
      let nextIndex = currentIndex;
      if (direction === 'left') {
        nextIndex = (currentIndex - 1 + LOCATIONS.length) % LOCATIONS.length;
      } else {
        nextIndex = (currentIndex + 1) % LOCATIONS.length;
      }
      setSelectedLocationId(LOCATIONS[nextIndex].id);
    }
  };

  // Índice actual para los indicadores
  const currentIndex = LOCATIONS.findIndex(loc => loc.id === selectedLocationId);

  return (
    <section id="ubicacion" className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Header con tipografía fluida */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Nuestras Sedes</h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-brand-blue to-sky-400 mx-auto mt-3 sm:mt-4 rounded-full" />
          <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Encuentra la Biblioteca Virtual más cercana a ti.
          </p>
        </div>
      </div>

      {/* Contenedor del carrusel con responsive container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative shadow-lg sm:shadow-xl rounded-lg sm:rounded-xl overflow-hidden">
          <div
            ref={carouselRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {LOCATIONS.map(location => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>

          {/* Botones de Navegación - siempre visibles pero con tamaños adaptativos */}
          <button
            onClick={() => scroll('left')}
            className="absolute top-1/2 left-2 sm:left-4 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all z-10 hover:scale-110 active:scale-95"
            aria-label="Sede anterior"
          >
            <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-brand-blue" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute top-1/2 right-2 sm:right-4 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all z-10 hover:scale-110 active:scale-95"
            aria-label="Sede siguiente"
          >
            <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-brand-blue" />
          </button>
        </div>

        {/* Indicadores de paginación */}
        <div className="flex justify-center mt-4 sm:mt-6 gap-1.5 sm:gap-2">
          {LOCATIONS.map((loc, index) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocationId(loc.id)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                  ? 'bg-brand-blue w-6 sm:w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
                }`}
              aria-label={`Ir a ${loc.name}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
            />
          ))}
        </div>
      </div>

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

export default LocationSection;