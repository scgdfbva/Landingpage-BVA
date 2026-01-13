import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { NAVIGATION_LINKS } from '../constants';
import { NavLink } from '../types';
import PhoneIcon from './icons/PhoneIcon';
import MailIcon from './icons/MailIcon';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import YoutubeIcon from './icons/YoutubeIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';
import SeparatorIcon from './icons/SeparatorIcon';
import TiktokIcon from './icons/TiktokIcon';
import InstagramIcon from './icons/InstagramIcon';

// Helper function to handle smooth scrolling, preventing default navigation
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

interface NavItemProps {
  link: NavLink;
  setActiveAboutModal: (id: string | null) => void;
  setSelectedLocationId: (id: string) => void;
}

// 🔹 SRP: Este componente se encarga de renderizar un único item de navegación para la vista de escritorio.
const NavItem: React.FC<NavItemProps> = ({ link, setActiveAboutModal, setSelectedLocationId }) => {
  const hasSublinks = link.sublinks && link.sublinks.length > 0;
  const isNosotrosMenu = link.label === 'Nosotros';
  const isUbicacionMenu = link.label === 'Ubicación';

  const handleNosotrosSublinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    const modalId = href.substring(1);
    document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => setActiveAboutModal(modalId), 400);
  };

  const handleLocationSublinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    const locationId = href.substring(1);
    setSelectedLocationId(locationId);
    document.getElementById('ubicacion')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getSublinkClickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isNosotrosMenu) return handleNosotrosSublinkClick(e);
    if (isUbicacionMenu) return handleLocationSublinkClick(e);
    return handleSmoothScroll(e);
  };

  return (
    <li className="relative group">
      <a
        href={link.href}
        onClick={handleSmoothScroll}
        className="flex items-center px-2 py-2 lg:px-3 xl:px-5 lg:py-3 text-brand-blue hover:text-sky-600 transition-colors duration-300 font-semibold text-lg lg:text-xl xl:text-2xl 2xl:text-3xl"
      >
        {link.label}
        {hasSublinks && <ChevronDownIcon className="ml-1 lg:ml-2 h-4 w-4 lg:h-5 lg:w-5 transition-transform duration-300 group-hover:rotate-180" />}
      </a>
      {hasSublinks && (
        <ul
          className="absolute left-0 mt-0 w-56 lg:w-64 bg-white shadow-lg rounded-md py-2 z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 max-h-[70vh] overflow-y-auto"
        >
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a
                href={sublink.href}
                onClick={getSublinkClickHandler}
                className="block px-4 py-2.5 lg:py-3 text-sm lg:text-base xl:text-lg text-gray-700 hover:bg-gray-100 hover:text-sky-600 transition-colors"
              >
                {sublink.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};


interface MobileNavItemProps {
  link: NavLink;
  onNavigate: () => void;
  setActiveAboutModal: (id: string | null) => void;
  setSelectedLocationId: (id: string) => void;
}

// 🔹 SRP: Este componente se encarga de renderizar un único item de navegación para la vista móvil.
const MobileNavItem: React.FC<MobileNavItemProps> = ({ link, onNavigate, setActiveAboutModal, setSelectedLocationId }) => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const hasSublinks = link.sublinks && link.sublinks.length > 0;
  const isNosotrosMenu = link.label === 'Nosotros';
  const isUbicacionMenu = link.label === 'Ubicación';

  const handleToggleOrNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasSublinks) {
      e.preventDefault();
      setIsSubMenuOpen(!isSubMenuOpen);
    } else {
      handleSmoothScroll(e);
      onNavigate();
    }
  };

  const handleSublinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleSmoothScroll(e);
    onNavigate();
  };

  const handleNosotrosSublinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    const modalId = href.substring(1);
    document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
    onNavigate();
    setTimeout(() => setActiveAboutModal(modalId), 400);
  };

  const handleLocationSublinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    const locationId = href.substring(1);
    setSelectedLocationId(locationId);
    document.getElementById('ubicacion')?.scrollIntoView({ behavior: 'smooth' });
    onNavigate();
  };

  const getSublinkClickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isNosotrosMenu) return handleNosotrosSublinkClick(e);
    if (isUbicacionMenu) return handleLocationSublinkClick(e);
    return handleSublinkClick(e);
  };

  return (
    <li className="border-b border-gray-100 last:border-b-0">
      <a
        href={link.href}
        onClick={handleToggleOrNavigate}
        className="flex justify-between items-center py-3 sm:py-4 px-3 text-brand-blue font-semibold hover:bg-gray-50 text-base sm:text-lg md:text-xl active:bg-gray-100 transition-colors"
      >
        <span>{link.label}</span>
        {hasSublinks && (
          <ChevronDownIcon
            className={`h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 ${isSubMenuOpen ? 'rotate-180' : ''}`}
          />
        )}
      </a>
      {/* Submenú con animación de altura */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${hasSublinks && isSubMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <ul className="pl-4 sm:pl-6 pb-2 bg-gray-50/50">
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a
                href={sublink.href}
                onClick={getSublinkClickHandler}
                className="block py-2.5 sm:py-3 px-2 text-sm sm:text-base md:text-lg text-gray-600 hover:bg-gray-100 hover:text-sky-600 rounded-md transition-colors"
              >
                {sublink.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

interface HeaderProps {
  setActiveAboutModal: (id: string | null) => void;
  setSelectedLocationId: (id: string) => void;
}

// 🔹 SRP: El componente Header tiene la única responsabilidad de presentar la navegación principal.
const Header: React.FC<HeaderProps> = ({ setActiveAboutModal, setSelectedLocationId }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 🔹 Efecto para detectar scroll y aplicar estilos dinámicos
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🔹 Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 p-1.5 sm:p-2 md:p-3 lg:p-4 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md' : ''
        }`}
    >
      <div className={`rounded-lg sm:rounded-xl shadow-lg bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-xl' : ''
        }`}>
        {/* Top Bar - Contacto y Redes Sociales - Visible desde tablets */}
        <div className="bg-brand-blue text-white hidden sm:block rounded-t-lg sm:rounded-t-xl">
          <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
            {/* Info de contacto - Stack en móvil/tablet pequeño, row en tablet+ */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 text-xs sm:text-sm md:text-base lg:text-lg">
              <a href="tel:+582432370381" className="flex items-center gap-1.5 sm:gap-2 md:gap-3 hover:text-sky-300 transition-colors">
                <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-sky-400 flex-shrink-0" />
                <span className="whitespace-nowrap">(0243)237.03.81</span>
              </a>
              <a href="mailto:atciudadano@bva.org.ve" className="flex items-center gap-1.5 sm:gap-2 md:gap-3 hover:text-sky-300 transition-colors">
                <MailIcon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-sky-400 flex-shrink-0" />
                <span className="whitespace-nowrap truncate max-w-[180px] sm:max-w-none">atciudadano@bva.org.ve</span>
              </a>
            </div>
            {/* Redes sociales */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
              <a href="#" aria-label="Facebook" className="hover:text-sky-400 transition-colors hover:scale-110 transform"><FacebookIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" /></a>
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity hover:scale-110 transform"><InstagramIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-sky-400 transition-colors hover:scale-110 transform"><TwitterIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" /></a>
              <a href="#" aria-label="Youtube" className="hover:text-sky-400 transition-colors hover:scale-110 transform"><YoutubeIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" /></a>
              <a href="#" aria-label="Tiktok" className="hover:text-sky-400 transition-colors hover:scale-110 transform"><TiktokIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" /></a>
            </div>
          </div>
        </div>

        {/* Main Header - Logo y Navegación Principal */}
        <div className={`px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex justify-between items-center ${isMobileMenuOpen ? '' : 'rounded-b-lg sm:rounded-b-xl'
          } ${!isMobileMenuOpen && 'sm:rounded-t-none rounded-t-lg sm:rounded-t-xl'}`}>
          <Logo />

          {/* Navegación Desktop */}
          <nav className="hidden lg:block">
            <ul className="flex items-center">
              {NAVIGATION_LINKS.flatMap((link, index) => {
                const items = [
                  <NavItem
                    key={link.label}
                    link={link}
                    setActiveAboutModal={setActiveAboutModal}
                    setSelectedLocationId={setSelectedLocationId}
                  />
                ];
                if (index < NAVIGATION_LINKS.length - 1) {
                  items.push(
                    <li key={`separator-${index}`} aria-hidden="true" className="px-0.5 lg:px-1">
                      <SeparatorIcon className="h-6 w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 text-brand-blue opacity-30" />
                    </li>
                  );
                }
                return items;
              })}
            </ul>
          </nav>

          {/* Botón de Menú Móvil */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-blue hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 rounded-lg p-1 transition-colors"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">{isMobileMenuOpen ? 'Cerrar' : 'Abrir'} menú de navegación</span>
              {isMobileMenuOpen ? (
                <CloseIcon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" />
              ) : (
                <MenuIcon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" />
              )}
            </button>
          </div>
        </div>

        {/* Menú Móvil con animación */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[calc(100vh-120px)] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="border-t border-gray-200">
            <nav className="px-2 sm:px-4 pt-2 pb-4 max-h-[calc(100vh-160px)] overflow-y-auto">
              <ul>
                {NAVIGATION_LINKS.map((link) => (
                  <MobileNavItem
                    key={link.label}
                    link={link}
                    onNavigate={() => setIsMobileMenuOpen(false)}
                    setActiveAboutModal={setActiveAboutModal}
                    setSelectedLocationId={setSelectedLocationId}
                  />
                ))}
              </ul>

              {/* Info de contacto y redes en móvil (solo visible en xs) */}
              <div className="sm:hidden mt-4 pt-4 border-t border-gray-200">
                <div className="flex flex-col gap-3 text-sm text-gray-600 mb-4">
                  <a href="tel:+582432370381" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
                    <PhoneIcon className="h-4 w-4 text-brand-blue" />
                    (0243)237.03.81
                  </a>
                  <a href="mailto:atciudadano@bva.org.ve" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
                    <MailIcon className="h-4 w-4 text-brand-blue" />
                    atciudadano@bva.org.ve
                  </a>
                </div>
                <div className="flex items-center justify-center gap-5">
                  <a href="#" aria-label="Facebook" className="text-brand-blue hover:text-sky-600 transition-colors"><FacebookIcon className="h-6 w-6" /></a>
                  <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity"><InstagramIcon className="h-6 w-6" /></a>
                  <a href="#" aria-label="Twitter" className="text-brand-blue hover:text-sky-600 transition-colors"><TwitterIcon className="h-6 w-6" /></a>
                  <a href="#" aria-label="Youtube" className="text-brand-blue hover:text-sky-600 transition-colors"><YoutubeIcon className="h-6 w-6" /></a>
                  <a href="#" aria-label="Tiktok" className="text-brand-blue hover:text-sky-600 transition-colors"><TiktokIcon className="h-6 w-6" /></a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Overlay para cerrar el menú al hacer clic fuera */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 -z-10 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
};

export default Header;
