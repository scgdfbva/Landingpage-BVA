import React, { useState, useEffect } from 'react';
import ArrowUpIcon from './icons/ArrowUpIcon';

// 🔹 SRP: Este componente maneja una única responsabilidad: mostrar un botón para volver al inicio de la página.
// ⚙️ UX: El botón solo aparece después de que el usuario ha hecho scroll, evitando saturar la interfaz.
// La transición suave de aparición y el scroll fluido mejoran la experiencia de usuario.
const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // 💡 useEffect se usa para agregar y limpiar un event listener,
  // una práctica correcta para manejar efectos secundarios en React.
  useEffect(() => {
    // Muestra el botón si el usuario ha bajado más de 300px
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    // Función de limpieza para remover el listener y evitar memory leaks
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
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Volver al inicio"
          className="fixed bottom-28 left-6 bg-white text-[#05AFEF] border-2 border-[#05AFEF] p-4 rounded-full shadow-lg hover:bg-[#05AFEF] hover:text-white transition-all duration-300 z-50 focus:outline-none focus:ring-2 focus:ring-[#05AFEF] focus:ring-offset-2"
        >
          <ArrowUpIcon className="h-10 w-10" />
        </button>
      )}
    </>
  );
};

export default ScrollToTopButton;