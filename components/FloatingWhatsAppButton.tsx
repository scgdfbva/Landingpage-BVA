import React, { useState, useEffect } from 'react';
import WhatsAppIcon from './icons/WhatsAppIcon';

// 🔹 SRP: Este componente tiene la única responsabilidad de mostrar un botón flotante de WhatsApp y un saludo interactivo.
// 🔹 OCP: Se ha extendido su funcionalidad para incluir una animación de introducción sin alterar su propósito principal.
const FloatingWhatsAppButton: React.FC = () => {
  const [isDialogVisible, setIsDialogVisible] = useState(true);
  // 🔹 Estado para controlar la animación de introducción.
  const [isIntroAnimationActive, setIsIntroAnimationActive] = useState(true);
  const phoneNumber = "584243167677";
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  // 🔹 useEffect se encarga de la lógica de temporización para la animación.
  useEffect(() => {
    const timer = setTimeout(() => {
      // Después de 3 segundos, se desactiva el estado de animación inicial.
      setIsIntroAnimationActive(false);
    }, 3000);

    // 🔹 Función de limpieza: para limpiar el temporizador si el componente se desmonta.
    return () => clearTimeout(timer);
  }, []); // El array de dependencias vacío asegura que el efecto se ejecute solo una vez.

  // Clases base para una transición suave en los elementos internos
  const elementTransition = 'transition-all duration-500 ease-in-out';

  return (
    <>
    {/* Contenedor principal para la animación de entrada y el posicionamiento final. */}
    <div className={`
      fixed z-50 transition-all duration-1000 ease-in-out
      ${isIntroAnimationActive 
        ? 'inset-0 flex items-center justify-center animate-pulse-and-blink' 
        : 'bottom-6 right-6 scale-100'}
    `}>
      {/* 
        🔹 Contenedor del widget unificado. 
        Este se transforma de un diálogo completo a solo el botón de WhatsApp.
        Sus clases de padding, fondo y sombra cambian cuando `isDialogVisible` es falso.
      */}
      <div className={`
        relative flex items-center
        ${elementTransition}
        ${isDialogVisible 
          ? 'bg-white rounded-xl shadow-xl p-2 pr-8' // Estado visible con padding y sombra
          : 'bg-transparent shadow-none p-0' // Estado oculto sin fondo ni padding
        }
      `}>
        {/* 
          🔹 Robot.
          Se oculta cambiando su opacidad y ancho para una transición suave.
        */}
        <img 
          src="https://i.imgur.com/0kLUeKb.png" 
          alt="Asistente virtual" 
          className={`
            object-contain ${elementTransition}
            ${isDialogVisible ? 'w-36 h-36 opacity-100' : 'w-0 h-36 opacity-0'}
          `}
        />
        
        {/* Contenedor para el icono y el texto para facilitar el posicionamiento. */}
        <div className={`
            relative ${elementTransition} 
            ${isDialogVisible ? 'ml-2' : 'ml-0'}
        `}>
            {/* 🔹 El texto se posiciona de forma absoluta sobre el icono de WhatsApp. */}
            <span className={`
                absolute bottom-full left-1/2 -translate-x-1/2 -mb-8
                font-bold text-lg text-brand-blue whitespace-nowrap ${elementTransition}
                ${isDialogVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}>
                ¡Escríbenos!
            </span>
             
            {/* 🔹 El enlace de WhatsApp se mantiene elevado para alinearse con la mano del robot. */}
            <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                className="block bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-colors duration-300 transform hover:scale-110 -translate-y-16"
            >
                <WhatsAppIcon className="h-10 w-10" />
            </a>
        </div>


        {/* 
          🔹 Botón de cierre.
          Se posiciona de forma absoluta y se oculta cuando el diálogo no es visible.
        */}
        <button 
          onClick={() => setIsDialogVisible(false)}
          aria-label="Cerrar diálogo"
          className={`
            absolute top-1 right-1 bg-gray-200 text-gray-700 h-6 w-6 rounded-full flex items-center justify-center text-sm font-bold hover:bg-gray-300 focus:outline-none
            transition-opacity duration-300
            ${isDialogVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
        >
          &times;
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