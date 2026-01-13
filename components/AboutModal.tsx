import React, { useEffect } from 'react';
import { AboutInfo } from '../types';
import CloseIcon from './icons/CloseIcon';

interface AboutModalProps {
  item: AboutInfo;
  onClose: () => void;
}

// 🔹 Modal responsive SOTA
const AboutModal: React.FC<AboutModalProps> = ({ item, onClose }) => {
  // Hook para manejar el cierre del modal con la tecla 'Escape'
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    // Bloquear scroll del body mientras el modal está abierto
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    // Overlay con soporte táctil
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-50"
      onClick={onClose}
    >
      {/* Contenedor del Modal responsive */}
      <div
        className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto relative transform transition-all duration-300 ease-in-out animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-full hover:bg-gray-100 active:scale-95"
          aria-label="Cerrar"
        >
          <CloseIcon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8" />
        </button>
        <h2
          id="modal-title"
          className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-blue mb-4 sm:mb-6 pr-8 sm:pr-10"
        >
          {item.title}
        </h2>
        <div className="text-gray-700 leading-relaxed space-y-3 sm:space-y-4 prose max-w-none text-sm sm:text-base">
          {item.content}
        </div>
      </div>

      {/* Animación */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AboutModal;