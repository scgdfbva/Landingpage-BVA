import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Courses from './components/sections/Courses';
import ServicesSection from './components/sections/ServicesSection';
import AboutSection from './components/sections/AboutSection';
import LocationSection from './components/sections/LocationSection';
import Footer from './components/layout/Footer';
import FloatingWhatsAppButton from './components/common/FloatingWhatsAppButton';
import ScrollToTopButton from './components/common/ScrollToTopButton';
import Login from './components/admin/Login';
import AdminDashboard from './components/admin/AdminDashboard';
import CommunalSection from './components/sections/CommunalSection';
import { LOCATIONS } from './data/constants';
import { SiteConfigProvider } from './context/SiteConfigContext';

type ViewState = 'landing' | 'login' | 'dashboard';

const AppContent: React.FC = () => {
    const [activeAboutModalId, setActiveAboutModalId] = useState<string | null>(null);
    const [selectedLocationId, setSelectedLocationId] = useState<string>(LOCATIONS[0].id);
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAdminAuthenticated') === 'true';
    });
    const [currentView, setCurrentView] = useState<ViewState>('landing');

    // 🔹 Sincronización con la URL
    useEffect(() => {
        const handleRoute = () => {
            const path = window.location.pathname;
            if (path.startsWith('/admin')) {
                if (isAuthenticated) {
                    setCurrentView('dashboard');
                } else {
                    setCurrentView('login');
                }
            } else {
                setCurrentView('landing');
            }
        };

        handleRoute();
        window.addEventListener('popstate', handleRoute);
        return () => window.removeEventListener('popstate', handleRoute);
    }, [isAuthenticated]);

    const navigateTo = (path: string) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    const handleLoginSuccess = (username: string) => {
        setIsAuthenticated(true);
        localStorage.setItem('isAdminAuthenticated', 'true');
        localStorage.setItem('adminUser', username);
        navigateTo('/admin');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('isAdminAuthenticated');
        localStorage.removeItem('adminUser');
        navigateTo('/');
    };

    // Renderizado condicional
    if (currentView === 'login') {
        return (
            <Login
                onLoginSuccess={(u) => handleLoginSuccess(u)}
                onBack={() => navigateTo('/')}
            />
        );
    }

    if (currentView === 'dashboard' && isAuthenticated) {
        return (
            <AdminDashboard onLogout={handleLogout} />
        );
    }

    return (
        <div className="bg-gray-50 font-sans text-gray-800">
            <Header
                setActiveAboutModal={setActiveAboutModalId}
                setSelectedLocationId={setSelectedLocationId}
            />
            <main>
                <Hero />
                <ServicesSection />
                <Courses />
                <AboutSection
                    activeAboutModalId={activeAboutModalId}
                    setActiveAboutModalId={setActiveAboutModalId}
                />
                <CommunalSection />
                <LocationSection
                    selectedLocationId={selectedLocationId}
                    setSelectedLocationId={setSelectedLocationId}
                />
            </main>
            <Footer onAdminClick={() => navigateTo('/admin')} />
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

