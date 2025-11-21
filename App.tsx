import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import { LOCATIONS } from './constants';

// 🔹 SRP: El componente App tiene la única responsabilidad de ensamblar la layout principal de la aplicación.
// No maneja estado ni lógica de negocio, solo compone las distintas secciones.
// 🔹 DIP: App no crea instancias de Header, Hero, etc. directamente, sino que las recibe como
// "dependencias" a través de imports. Esto desacopla App de la implementación interna de cada sección.
const App: React.FC = () => {
  // 🔹 State Lifting: Se maneja el estado del modal aquí para que Header pueda controlarlo.
  const [activeAboutModalId, setActiveAboutModalId] = useState<string | null>(null);
  // 🔹 Nuevo estado para la ubicación seleccionada. Se levanta aquí para coordinar Header y LocationSection.
  const [selectedLocationId, setSelectedLocationId] = useState<string>(LOCATIONS[0].id);

  return (
    <div className="bg-white font-serif">
      <Header 
        setActiveAboutModal={setActiveAboutModalId} 
        setSelectedLocationId={setSelectedLocationId} 
      />
      <main>
        <Hero />
        <Courses />
        <AboutSection 
          activeAboutModalId={activeAboutModalId}
          setActiveAboutModalId={setActiveAboutModalId}
        />
        <LocationSection 
          selectedLocationId={selectedLocationId}
          setSelectedLocationId={setSelectedLocationId}
        />
        {/* 
          🔹 OCP: La estructura de la aplicación es abierta a la extensión.
          Si necesitamos agregar una nueva sección (ej. <Services /> o <Contact />),
          podemos hacerlo aquí sin modificar los componentes existentes.
          Se ha añadido el botón de scroll sin alterar otros componentes.
        */}
      </main>
      <Footer />
      <FloatingWhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
};

export default App;
