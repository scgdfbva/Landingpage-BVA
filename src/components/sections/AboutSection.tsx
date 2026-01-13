import React, { useState, useRef, useEffect } from 'react';
import { ABOUT_US_DATA } from '../../data/constants';
import { AboutInfo } from '../../types';
import AboutModal from '../common/AboutModal';
import ChevronLeftIcon from '../common/icons/ChevronLeftIcon';
import ChevronRightIcon from '../common/icons/ChevronRightIcon';
import { useSiteConfig } from '../../context/SiteConfigContext';

// 🔹 SRP: Este componente se especializa en renderizar una tarjeta de previsualización para el carrusel.
const CarouselCard: React.FC<{ item: AboutInfo; onSelect: () => void }> = ({ item, onSelect }) => (
  <div className="flex-shrink-0 w-[85vw] sm:w-[450px] md:w-[500px] lg:w-[400px] xl:w-[450px] snap-center">
    <div
      className="bg-white rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 md:p-10 border border-gray-100 h-full flex flex-col justify-between group cursor-pointer shadow-xl sm:shadow-2xl shadow-gray-200/40 hover:shadow-blue-500/10 hover:border-blue-100 transition-all duration-500 relative overflow-hidden"
      onClick={onSelect}
    >
      <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-blue-50 rounded-full -mr-12 -mt-12 sm:-mr-16 sm:-mt-16 transition-transform duration-700 group-hover:scale-150 group-hover:bg-blue-100/50"></div>

      <div className="relative z-10">
        <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-4 sm:mb-6 group-hover:text-blue-600 transition-colors uppercase tracking-tight leading-tight">{item.title}</h3>
        <div className="relative h-40 sm:h-48 overflow-hidden text-gray-500 font-medium leading-relaxed text-sm sm:text-lg">
          {item.content}
          <div className="absolute bottom-0 left-0 w-full h-20 sm:h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mt-6 sm:mt-8 flex items-center gap-3">
        <span className="text-[10px] sm:text-sm font-black text-blue-600 uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform duration-300">
          Descubrir más
        </span>
        <div className="w-6 sm:w-8 h-[2px] bg-blue-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      </div>
    </div>
  </div>
);

interface AboutSectionProps {
  activeAboutModalId: string | null;
  setActiveAboutModalId: (id: string | null) => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ activeAboutModalId, setActiveAboutModalId }) => {
  const [selectedItem, setSelectedItem] = useState<AboutInfo | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const { config } = useSiteConfig();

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
      const scrollAmount = direction === 'left' ? -512 : 512;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="nosotros" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Columna de Texto Introductorio */}
          <div className="w-full lg:w-2/5 space-y-6 sm:space-y-8">
            <div>
              <span className="text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs">Conócenos</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mt-3 leading-tight">
                {config.sectionHeaders.about.title}
              </h2>
              <div className="w-16 sm:w-20 h-1.5 bg-blue-600 mt-5 sm:mt-6 rounded-full"></div>
            </div>
            <p className="text-lg sm:text-xl text-gray-500 font-medium leading-relaxed italic border-l-4 border-blue-50 pl-5 sm:pl-6">
              {config.sectionHeaders.about.subtitle}
            </p>
            <div className="pt-2 sm:pt-4 flex flex-wrap gap-2 sm:gap-4">
              {/* Badges de confianza o hitos */}
              <div className="bg-blue-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-2">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-blue-600 rounded-full"></div>
                <span className="text-[9px] sm:text-xs font-bold text-blue-700 uppercase">Innovación</span>
              </div>
              <div className="bg-emerald-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-2">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-emerald-600 rounded-full"></div>
                <span className="text-[9px] sm:text-xs font-bold text-emerald-700 uppercase">Comunidad</span>
              </div>
              <div className="bg-purple-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-2">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-purple-600 rounded-full"></div>
                <span className="text-[9px] sm:text-xs font-bold text-purple-700 uppercase">Educación</span>
              </div>
            </div>
          </div>

          {/* Columna del Carrusel Refinado */}
          <div className="w-full lg:w-3/5 relative lg:translate-x-0">
            <div
              ref={carouselRef}
              className="flex overflow-x-auto snap-x snap-mandatory py-4 sm:py-8 scrollbar-hide gap-4 sm:gap-6 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {ABOUT_US_DATA.map(item => (
                <CarouselCard
                  key={item.id}
                  item={item}
                  onSelect={() => setActiveAboutModalId(item.id)}
                />
              ))}
            </div>

            <div className="flex items-center gap-3 mt-6 sm:mt-8">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gray-900 text-white rounded-xl sm:rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-gray-900/10"
                aria-label="Anterior"
              >
                <ChevronLeftIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gray-900 text-white rounded-xl sm:rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-gray-900/10"
                aria-label="Siguiente"
              >
                <ChevronRightIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
              <div className="ml-auto hidden sm:flex gap-1">
                {ABOUT_US_DATA.map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gray-200"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedItem && (
        <AboutModal
          item={selectedItem}
          onClose={() => setActiveAboutModalId(null)}
        />
      )}
    </section>
  );
};

export default AboutSection;