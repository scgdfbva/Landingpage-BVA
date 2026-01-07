import React, { useRef, useEffect } from 'react';
import { LOCATIONS } from '../../data/constants';
import { Location } from '../../types';
import ChevronLeftIcon from '../common/icons/ChevronLeftIcon';
import ChevronRightIcon from '../common/icons/ChevronRightIcon';
import { useSiteConfig } from '../../context/SiteConfigContext';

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

const LocationSection: React.FC<LocationSectionProps> = ({ selectedLocationId, setSelectedLocationId }) => {
  const { config } = useSiteConfig();
  const selectedLocation = LOCATIONS.find(loc => loc.id === selectedLocationId) || LOCATIONS[0];

  return (
    <section id="ubicacion" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs">Visítanos</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mt-3 mb-4">
            {config.sectionHeaders.locations.title}
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 font-medium italic pr-4 border-r-4 border-blue-100 hidden md:block">
            {config.sectionHeaders.locations.subtitle}
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/60 overflow-hidden border border-gray-100">
          <div className="flex flex-col lg:flex-row min-h-[600px]">
            {/* Lista de Sedes (Pestañas) */}
            <div className="lg:w-1/3 bg-gray-50/50 border-r border-gray-100 p-8">
              <div className="space-y-4">
                {LOCATIONS.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => setSelectedLocationId(location.id)}
                    className={`w-full text-left p-6 rounded-[2rem] transition-all duration-300 group ${selectedLocationId === location.id
                        ? 'bg-white shadow-xl shadow-blue-500/10 border-blue-100 border text-blue-600'
                        : 'hover:bg-white/60 text-gray-500 hover:text-gray-900'
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${selectedLocationId === location.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400 group-hover:bg-gray-300'
                        }`}>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-black uppercase tracking-tight text-sm mb-1">{location.name}</h4>
                        <p className="text-xs font-medium opacity-70 line-clamp-2">{location.address}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-12 p-8 bg-blue-600 rounded-[2rem] text-white shadow-2xl shadow-blue-500/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <h5 className="font-black uppercase tracking-widest text-xs mb-3 relative z-10">Atención Directa</h5>
                <p className="text-lg font-bold leading-tight relative z-10">¿Tienes dudas sobre una sede?</p>
                <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-colors relative z-10">
                  Llamar Ahora
                </button>
              </div>
            </div>

            {/* Mapa Interactivo */}
            <div className="lg:w-2/3 relative h-[400px] lg:h-auto">
              <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center text-gray-300">
                <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.447-1.854L9 1m0 19l6 3m-6-3V1m6 22l5.447-2.724A2 2 0 0021 18.382V8.618a2 2 0 00-1.447-1.854L15 4m0 19V4m0 0L9 1" /></svg>
              </div>
              {selectedLocation.mapUrl && (
                <iframe
                  key={selectedLocation.id}
                  src={selectedLocation.mapUrl}
                  className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Sede ${selectedLocation.name}`}
                ></iframe>
              )}
              {/* Overlay de información del mapa en móviles */}
              <div className="absolute bottom-6 left-6 right-6 lg:hidden bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/50">
                <h4 className="font-black text-gray-900 uppercase tracking-tight">{selectedLocation.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{selectedLocation.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;