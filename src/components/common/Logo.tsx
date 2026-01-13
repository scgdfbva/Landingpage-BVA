import React from 'react';

// 🔹 SRP: Este componente se encarga únicamente de renderizar el logo de la aplicación.
// Ahora utiliza una imagen externa para mayor fidelidad con el diseño original.
const Logo: React.FC = () => {
  // 🔹 Solución: Se maneja el scroll con JS para evitar la navegación por defecto del navegador.
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // 🔹 DIP: Este componente no tiene dependencias de lógica externa, solo muestra una imagen.
    // Se envuelve en un 'a' para que el logo sirva como link a la home page, una práctica común.
    <a
      href="#home"
      onClick={handleSmoothScroll}
      className="block focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 rounded-md flex-shrink-0"
    >
      <img
        src="https://i.imgur.com/czbIuYI.png"
        alt="Bibliotecas Virtuales de Aragua Logo"
        className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto transition-all duration-300 transform hover:scale-105"
      />
    </a>
  );
};

export default Logo;