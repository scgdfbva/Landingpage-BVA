import React, { useRef, useEffect, useState } from 'react';
import { LOCATIONS } from '../../data/constants';
import { Location } from '../../types';
import ChevronLeftIcon from '../common/icons/ChevronLeftIcon';
import ChevronRightIcon from '../common/icons/ChevronRightIcon';
import { useSiteConfig } from '../../context/SiteConfigContext';

const LocationCard: React.FC<{ location: Location }> = ({ location }) => (
  <div id={location.id} className="flex-shrink-0 w-full snap-center">
    <div className="bg-white">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{location.name}</h3>
        <p className="text-gray-600 mt-1 text-base sm:text-lg">{location.address}</p>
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

const LocationSection: React.FC<LocationSectionProps> = ({ selectedLocationId, setSelectedLocationId }) => {
  const { config } = useSiteConfig();
  const selectedLocation = config.locations.find(loc => loc.id === selectedLocationId) || config.locations[0];
  const [viewMode, setViewMode] = useState<'map' | 'image'>('map');

  useEffect(() => {
    if (selectedLocation.mapUrl) {
      setViewMode('map');
    } else if (selectedLocation.imageUrl) {
      setViewMode('image');
    }
  }, [selectedLocation.id, selectedLocation.mapUrl, selectedLocation.imageUrl]);

  return (
    <section id="ubicacion" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs">Visítanos</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mt-3 mb-4">
            {config.sectionHeaders.locations.title}
          </h2>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-500 font-medium italic pr-4 border-r-4 border-blue-100 hidden md:block">
            {config.sectionHeaders.locations.subtitle}
          </p>
        </div>

        <div className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl shadow-gray-200/60 overflow-hidden border border-gray-100">
          <div className="flex flex-col-reverse lg:flex-row min-h-[500px] sm:min-h-[600px]">
            {/* Lista de Sedes (Pestañas) */}
            <div className="lg:w-1/3 bg-gray-50/50 border-r border-gray-100 p-6 sm:p-8">
              <div className="space-y-3 sm:space-y-4">
                {config.locations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => setSelectedLocationId(location.id)}
                    className={`w-full text-left p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] transition-all duration-300 group ${selectedLocationId === location.id
                      ? 'bg-white shadow-xl shadow-blue-500/10 border-blue-100 border text-blue-600'
                      : 'hover:bg-white/60 text-gray-500 hover:text-gray-900'
                      }`}
                  >
                    <div className="flex items-center sm:items-start gap-3 sm:gap-4">
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 transition-colors ${selectedLocationId === location.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400 group-hover:bg-gray-300'
                        }`}>
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-black uppercase tracking-tight text-[10px] sm:text-sm mb-0.5 sm:mb-1 truncate">{location.name}</h4>
                        <p className="text-[9px] sm:text-xs font-medium opacity-70 line-clamp-1 sm:line-clamp-2">{location.address}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 sm:mt-12 p-6 sm:p-8 bg-blue-600 rounded-2xl sm:rounded-[2rem] text-white shadow-2xl shadow-blue-500/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
                <h5 className="font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-2 sm:mb-3 relative z-10">Atención Directa</h5>
                <p className="text-base sm:text-lg font-bold leading-tight relative z-10">¿Tienes dudas sobre una sede?</p>
                <button className="mt-4 sm:mt-6 w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-blue-600 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-colors relative z-10 shadow-lg">
                  Llamar Ahora
                </button>
              </div>
            </div>

            {/* Mapa Interactivo y Visualización de Imagen */}
            <div className="lg:w-2/3 relative h-[350px] sm:h-[450px] lg:h-auto border-t lg:border-t-0 border-gray-100 bg-gray-50 overflow-hidden">

              {/* Controles de Vista (Solo si ambos existen) */}
              {(selectedLocation.mapUrl && selectedLocation.imageUrl) && (
                <div className="absolute top-4 right-4 z-20 flex bg-white/90 backdrop-blur-md rounded-xl p-1 shadow-lg border border-white/50">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${viewMode === 'map' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                  >
                    Mapa
                  </button>
                  <button
                    onClick={() => setViewMode('image')}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${viewMode === 'image' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                  >
                    Foto
                  </button>
                </div>
              )}

              {/* Loader Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300 gap-4">
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest animate-pulse">Cargando...</span>
              </div>

              {/* Vista de Mapa */}
              {viewMode === 'map' && selectedLocation.mapUrl && (
                <iframe
                  key={`map-${selectedLocation.id}`}
                  src={selectedLocation.mapUrl}
                  className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000 z-10"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Sede ${selectedLocation.name}`}
                ></iframe>
              )}

              {/* Vista de Imagen */}
              {viewMode === 'image' && selectedLocation.imageUrl && (
                <div className="absolute inset-0 z-10 bg-gray-900 group">
                  <img
                    key={`img-${selectedLocation.id}`}
                    src={selectedLocation.imageUrl}
                    alt={selectedLocation.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              )}

              {/* Fallback si no hay nada */}
              {(!selectedLocation.mapUrl && !selectedLocation.imageUrl) && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100">
                  <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Información no disponible</p>
                </div>
              )}

              {/* Overlay de información en móviles */}
              <div className="absolute bottom-4 left-4 right-4 lg:hidden bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/50 z-20">
                <h4 className="font-black text-gray-900 uppercase tracking-tight text-xs">{selectedLocation.name}</h4>
                <p className="text-[10px] text-gray-600 mt-0.5 line-clamp-1">{selectedLocation.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;