import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import CommunalSection from './components/CommunalSection';
import { LOCATIONS } from './constants';
import { SiteConfigProvider } from './context/SiteConfigContext';

type ViewState = 'landing' | 'login' | 'dashboard';

// 🔹 SRP: El componente App tiene la única responsabilidad de ensamblar la layout principal y manejar el enrutamiento básico.
const AppContent: React.FC = () => {
  // 🔹 State Lifting: Se maneja el estado del modal aquí para que Header pueda controlarlo.
  const [activeAboutModalId, setActiveAboutModalId] = useState<string | null>(null);
  // 🔹 Nuevo estado para la ubicación seleccionada.
  const [selectedLocationId, setSelectedLocationId] = useState<string>(LOCATIONS[0].id);
  
  // 🔹 Gestión de Vistas (Routing Simple)
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('landing');
  };

  // Renderizado condicional basado en la vista actual
  if (currentView === 'login') {
    return (
      <Login 
        onLoginSuccess={handleLoginSuccess} 
        onBack={() => setCurrentView('landing')} 
      />
    );
  }

  if (currentView === 'dashboard' && isAuthenticated) {
    return (
      <AdminDashboard onLogout={handleLogout} />
    );
  }

  // Vista por defecto: Landing Page
  // 🎯 Cambio UI: 'font-sans' es ahora la base para una estética moderna.
  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      <Header 
        setActiveAboutModal={setActiveAboutModalId} 
        setSelectedLocationId={setSelectedLocationId} 
      />
      <main>
        <Hero />
        {/* 🔹 Nueva Sección de Asistencia Comunal antes de los cursos */}
        <CommunalSection />
        <Courses />
        <AboutSection 
          activeAboutModalId={activeAboutModalId}
          setActiveAboutModalId={setActiveAboutModalId}
        />
        <LocationSection 
          selectedLocationId={selectedLocationId}
          setSelectedLocationId={setSelectedLocationId}
        />
      </main>
      <Footer onAdminClick={() => setCurrentView('login')} />
      <FloatingWhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SiteConfigProvider>
      <AppContent />
    </SiteConfigProvider>
  );
}

export default App;