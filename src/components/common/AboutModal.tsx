import React, { useEffect } from 'react';
import { AboutInfo } from '../../types';
import CloseIcon from './icons/CloseIcon';

interface AboutModalProps {
  item: AboutInfo;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ item, onClose }) => {
  // 🔹 Hook para manejar el cierre del modal con la tecla 'Escape'.
  // Esto mejora la accesibilidad y la experiencia de usuario.
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    // 🔹 Función de limpieza para remover el event listener cuando el componente se desmonta.
    // Es una buena práctica para evitar memory leaks.
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    // 🔹 Overlay: Posición fija para cubrir toda la pantalla (z-index alto).
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
      onClick={onClose} // Cierra el modal al hacer clic en el fondo
    >
      {/* 🔹 Contenedor del Modal: Previene la propagación del clic para no cerrar al interactuar con el contenido. */}
      <div
        className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative transform transition-all duration-300 ease-in-out animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
          aria-label="Cerrar"
        >
          <CloseIcon className="h-8 w-8" />
        </button>
        <h2 className="text-3xl font-bold text-brand-blue mb-6 pr-10">{item.title}</h2>
        <div className="text-gray-700 leading-relaxed space-y-4 prose max-w-none">
          {item.content}
        </div>
      </div>
      {/* 🔹 Pequeña animación para la aparición del modal */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AboutModal;