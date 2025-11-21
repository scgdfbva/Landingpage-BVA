import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative bg-cover bg-center text-white h-[60vh] hover:h-screen hover:bg-contain hover:bg-no-repeat transition-all duration-500 ease-in-out" 
      // 💡 Al pasar el cursor, la sección se expande y la imagen se muestra completa.
      style={{ backgroundImage: "url('https://i.imgur.com/Iq28EgH.png')" }}
    >
      {/* El overlay se adapta automáticamente al nuevo tamaño. */}
      <div className="absolute inset-0 bg-black opacity-60"></div>
    </section>
  );
};

export default Hero;