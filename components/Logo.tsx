import React from 'react';

// 🔹 SRP: Logo responsive con tamaño adaptativo
const Logo: React.FC = () => {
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
    <a
      href="#home"
      onClick={handleSmoothScroll}
      className="block focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 rounded-md flex-shrink-0"
    >
      <img
        src="https://i.imgur.com/czbIuYI.png"
        alt="Bibliotecas Virtuales de Aragua Logo"
        className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto transition-all duration-300"
      />
    </a>
  );
};

export default Logo;