import React, { useRef, useEffect } from 'react';
import { LOCATIONS } from '../constants';
import { Location } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

// 🔹 SRP: Componente para renderizar una única vista de ubicación.
// Su contenido se adapta al contenedor padre, que ahora tiene un ancho máximo.
const LocationCard: React.FC<{ location: Location }> = ({ location }) => (
  <div id={location.id} className="flex-shrink-0 w-full snap-center">
    <div className="bg-white">
        <div className="px-4 sm:px-6 lg:px-8 py-6">
            <h3 className="text-2xl font-bold text-gray-800">{location.name}</h3>
            <p className="text-gray-600 mt-1 text-lg">{location.address}</p>
        </div>
        <div className="h-96 bg-gray-200 flex items-center justify-center">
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
            ></iframe>
            ) : (
            <p className="text-gray-500">Mapa Próximamente Disponible</p>
            )}
        </div>
    </div>
  </div>
);

interface LocationSectionProps {
  selectedLocationId: string;
  setSelectedLocationId: (id: string) => void;
}

// 🔹 SRP: Este componente gestiona el carrusel de ubicaciones dentro de un contenedor de ancho limitado.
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


  return (
    <section id="ubicacion" className="py-16 bg-gray-50">
      <div className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Nuestras Sedes</h2>
          <p className="text-gray-600 mt-2">Encuentra la Biblioteca Virtual más cercana a ti.</p>
        </div>
      </div>
      {/* 🔹 Contenedor para limitar el ancho del carrusel y centrarlo. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative shadow-xl rounded-xl overflow-hidden">
            <div
            ref={carouselRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            >
            {LOCATIONS.map(location => (
                <LocationCard key={location.id} location={location} />
            ))}
            </div>
            
            {/* Botones de Navegación */}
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
      </div>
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