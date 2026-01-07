import React, { useState } from 'react';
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
  if (!href?.startsWith('#')) return; // Only handle hash links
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
    setTimeout(() => setActiveAboutModal(modalId), 400); // Pequeña espera para que el scroll inicie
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
        className="flex items-center px-5 py-3 text-brand-blue hover:text-sky-600 transition-colors duration-300 font-semibold text-3xl"
      >
        {link.label}
        {hasSublinks && <ChevronDownIcon className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:rotate-180" />}
      </a>
      {hasSublinks && (
        <ul
          className="absolute left-0 mt-0 w-64 bg-white shadow-lg rounded-md py-2 z-20 hidden group-hover:block max-h-96 overflow-y-auto"
        >
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a 
                href={sublink.href} 
                onClick={getSublinkClickHandler} 
                className="block px-4 py-3 text-lg text-gray-700 hover:bg-gray-100 hover:text-sky-600"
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
    onNavigate(); // Cierra el menú móvil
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
        className="flex justify-between items-center py-4 px-3 text-brand-blue font-semibold hover:bg-gray-50 text-3xl"
      >
        <span>{link.label}</span>
        {hasSublinks && <ChevronDownIcon className={`h-6 w-6 transition-transform ${isSubMenuOpen ? 'rotate-180' : ''}`} />}
      </a>
      {hasSublinks && isSubMenuOpen && (
        <ul className="pl-6 pb-2">
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a 
                href={sublink.href} 
                onClick={getSublinkClickHandler} 
                className="block py-3 px-2 text-xl text-gray-600 hover:bg-gray-50 rounded-md"
              >
                {sublink.label}
              </a>
            </li>
          ))}
        </ul>
      )}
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
  
  // Clase para determinar el redondeo de las esquinas del contenedor principal de navegación
  const mainHeaderRoundingClass = () => {
    let classes = 'md:rounded-t-none rounded-t-xl'; // Por defecto, en móvil es el borde superior
    if (!isMobileMenuOpen) {
      classes += ' rounded-b-xl'; // Si el menú móvil está cerrado, también es el borde inferior
    }
    return classes;
  };

  return (
    <header className="sticky top-0 z-50 p-2 sm:p-4">
      {/* 
        🔹 CORRECCIÓN: Se elimina 'overflow-hidden' del contenedor principal.
        Esta clase estaba cortando los menús desplegables, que se posicionan de forma absoluta.
        Para mantener las esquinas redondeadas, ahora se aplican clases de redondeo a los hijos directos.
      */}
      <div className="rounded-xl shadow-lg bg-white">
        {/* Top Bar - Contacto y Redes Sociales */}
        <div className="bg-brand-blue text-white text-lg hidden md:block rounded-t-xl">
          <div className="px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <PhoneIcon className="h-6 w-6 text-sky-400" />
                <span>(0243)237.03.81</span>
              </div>
              <div className="flex items-center space-x-3">
                <MailIcon className="h-6 w-6 text-sky-400" />
                <span>atciudadano@bva.org.ve</span>
              </div>
            </div>
            <div className="flex items-center space-x-5">
              <a href="#" aria-label="Facebook" className="hover:text-sky-400 transition-colors"><FacebookIcon className="h-7 w-7" /></a>
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity"><InstagramIcon className="h-7 w-7" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-sky-400 transition-colors"><TwitterIcon className="h-7 w-7" /></a>
              <a href="#" aria-label="Youtube" className="hover:text-sky-400 transition-colors"><YoutubeIcon className="h-7 w-7" /></a>
              <a href="#" aria-label="Tiktok" className="hover:text-sky-400 transition-colors"><TiktokIcon className="h-7 w-7" /></a>
            </div>
          </div>
        </div>

        {/* Main Header - Logo y Navegación Principal */}
        <div className={`px-6 py-4 flex justify-between items-center ${mainHeaderRoundingClass()}`}>
          <Logo />
          
          {/* Navegación Desktop */}
          <nav className="hidden lg:block">
            <ul className="flex items-center">
              {NAVIGATION_LINKS.flatMap((link, index) => {
                const items = [<NavItem key={link.label} link={link} setActiveAboutModal={setActiveAboutModal} setSelectedLocationId={setSelectedLocationId} />];
                if (index < NAVIGATION_LINKS.length - 1) {
                  items.push(
                    <li key={`separator-${index}`} aria-hidden="true" className="px-1">
                      <SeparatorIcon className="h-8 w-8 text-brand-blue opacity-30" />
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
              className="text-brand-blue hover:text-sky-600 focus:outline-none"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <CloseIcon className="h-10 w-10" /> : <MenuIcon className="h-10 w-10" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 rounded-b-xl">
            <nav className="px-4 pt-2 pb-4">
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
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
