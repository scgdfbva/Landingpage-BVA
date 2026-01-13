import React, { useState, useEffect } from 'react';
import WhatsAppIcon from './icons/WhatsAppIcon';

// 🔹 FloatingWhatsApp responsive SOTA
const FloatingWhatsAppButton: React.FC = () => {
  const [isDialogVisible, setIsDialogVisible] = useState(true);
  const [isIntroAnimationActive, setIsIntroAnimationActive] = useState(true);
  const phoneNumber = "584243167677";
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroAnimationActive(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const elementTransition = 'transition-all duration-500 ease-in-out';

  return (
    <>
      {/* Contenedor principal responsive */}
      <div className={`
        fixed z-50 transition-all duration-1000 ease-in-out
        ${isIntroAnimationActive
          ? 'inset-0 flex items-center justify-center animate-pulse-and-blink'
          : 'bottom-4 right-4 sm:bottom-5 sm:right-5 md:bottom-6 md:right-6 scale-100'}
      `}>
        {/* Widget con tamaños adaptativos */}
        <div className={`
          relative flex items-center
          ${elementTransition}
          ${isDialogVisible
            ? 'bg-white rounded-lg sm:rounded-xl shadow-xl p-1.5 pr-6 sm:p-2 sm:pr-7 md:pr-8'
            : 'bg-transparent shadow-none p-0'
          }
        `}>
          {/* Robot con tamaño responsive */}
          <img
            src="https://i.imgur.com/0kLUeKb.png"
            alt="Asistente virtual"
            className={`
              object-contain ${elementTransition}
              ${isDialogVisible
                ? 'w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 opacity-100'
                : 'w-0 h-24 sm:h-28 md:h-36 opacity-0'}
            `}
          />

          {/* Contenedor del icono y texto */}
          <div className={`
            relative ${elementTransition} 
            ${isDialogVisible ? 'ml-1 sm:ml-2' : 'ml-0'}
          `}>
            {/* Texto flotante */}
            <span className={`
              absolute bottom-full left-1/2 -translate-x-1/2 -mb-6 sm:-mb-7 md:-mb-8
              font-bold text-sm sm:text-base md:text-lg text-brand-blue whitespace-nowrap ${elementTransition}
              ${isDialogVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}>
              ¡Escríbenos!
            </span>

            {/* Botón WhatsApp responsive */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="block bg-[#25D366] text-white p-3 sm:p-3.5 md:p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-colors duration-300 transform hover:scale-110 active:scale-95 -translate-y-12 sm:-translate-y-14 md:-translate-y-16"
            >
              <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" />
            </a>
          </div>

          {/* Botón de cierre responsive */}
          <button
            onClick={() => setIsDialogVisible(false)}
            aria-label="Cerrar diálogo"
            className={`
              absolute top-0.5 right-0.5 sm:top-1 sm:right-1 
              bg-gray-200 text-gray-700 
              h-5 w-5 sm:h-6 sm:w-6 
              rounded-full flex items-center justify-center 
              text-xs sm:text-sm font-bold 
              hover:bg-gray-300 active:scale-95
              focus:outline-none focus:ring-2 focus:ring-gray-400
              transition-all duration-300
              ${isDialogVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}
          >
            ×
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse-and-blink {
          0%, 100% {
            transform: scale(1.5);
            opacity: 1;
          }
          50% {
            transform: scale(1.55);
            opacity: 0.85;
          }
        }
        .animate-pulse-and-blink {
          animation: pulse-and-blink 1.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default FloatingWhatsAppButton;