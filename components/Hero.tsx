import React from 'react';

// 🔹 Hero responsive SOTA: alturas dinámicas, sin interacciones hover problemáticas en móvil
const Hero: React.FC = () => {
  return (
    <section
      id="home"
      // ✨ Alturas responsive progresivas + aspect-ratio para mantener proporciones
      className="relative bg-cover bg-center bg-no-repeat text-white 
        h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh]
        min-h-[250px] max-h-[800px]
        transition-all duration-500 ease-in-out"
      style={{ backgroundImage: "url('https://i.imgur.com/Iq28EgH.png')" }}
    >
      {/* Overlay gradiente para mejor legibilidad del contenido que pudiera agregarse */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
    </section>
  );
};

export default Hero;