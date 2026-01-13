import React, { useState, useEffect } from 'react';
import ArrowUpIcon from './icons/ArrowUpIcon';

// 🔹 SRP: Este componente maneja una única responsabilidad: mostrar un botón para volver al inicio de la página.
// ⚙️ UX: El botón solo aparece después de que el usuario ha hecho scroll, evitando saturar la interfaz.
// La transición suave de aparición y el scroll fluido mejoran la experiencia de usuario.
const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Threshold más bajo en móviles
      const threshold = window.innerWidth < 640 ? 200 : 300;
      if (window.scrollY > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <button
        onClick={scrollToTop}
        aria-label="Volver al inicio"
        className={`
          fixed z-50 
          bottom-20 sm:bottom-24 md:bottom-28 
          left-3 sm:left-4 md:left-6 
          bg-white text-[#05AFEF] border-2 border-[#05AFEF] 
          p-2.5 sm:p-3 md:p-4 
          rounded-full shadow-lg 
          hover:bg-[#05AFEF] hover:text-white 
          active:scale-95
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-[#05AFEF] focus:ring-offset-2
          ${isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
          }
        `}
      >
        <ArrowUpIcon className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10" />
      </button>
    </>
  );
};

export default ScrollToTopButton;