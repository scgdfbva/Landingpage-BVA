import React, { useState, useEffect } from 'react';
import Logo from '../common/Logo';
import { NAVIGATION_LINKS } from '../../data/constants';
import { NavLink } from '../../types';
import PhoneIcon from '../common/icons/PhoneIcon';
import MailIcon from '../common/icons/MailIcon';
import FacebookIcon from '../common/icons/FacebookIcon';
import TwitterIcon from '../common/icons/TwitterIcon';
import YoutubeIcon from '../common/icons/YoutubeIcon';
import ChevronDownIcon from '../common/icons/ChevronDownIcon';
import MenuIcon from '../common/icons/MenuIcon';
import CloseIcon from '../common/icons/CloseIcon';
import SeparatorIcon from '../common/icons/SeparatorIcon';
import TiktokIcon from '../common/icons/TiktokIcon';
import InstagramIcon from '../common/icons/InstagramIcon';
import { useSiteConfig } from '../../context/SiteConfigContext';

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

// 🔹 SRP: Renderiza un item de navegación desktop.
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
    <li className="relative group h-full flex items-center">
      <a
        href={link.href}
        onClick={handleSmoothScroll}
        className="flex items-center px-2 py-2 text-brand-blue hover:text-sky-500 transition-colors duration-300 font-bold text-[13px] lg:text-[14.5px] tracking-wide group-hover:bg-blue-50/50 rounded-lg"
      >
        {link.label}
        {hasSublinks && <ChevronDownIcon className="ml-1 h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 opacity-70" />}
      </a>
      {hasSublinks && (
        <ul
          className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-md shadow-soft rounded-xl py-3 z-20 hidden group-hover:block max-h-96 overflow-y-auto border border-gray-100 transform origin-top animate-fade-in-down"
        >
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a
                href={sublink.href}
                onClick={getSublinkClickHandler}
                className="block px-6 py-2.5 text-[11.5px] font-medium text-gray-600 hover:bg-blue-50 hover:text-brand-blue transition-colors border-l-2 border-transparent hover:border-brand-blue"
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
// 🔹 SRP: Renderiza un item de navegación móvil.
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
        className="flex justify-between items-center py-3.5 px-4 text-gray-800 font-bold hover:bg-gray-50 text-[14.5px] sm:text-[16px] transition-colors"
      >
        <span>{link.label}</span>
        {hasSublinks && <ChevronDownIcon className={`h-4 w-4 text-gray-400 transition-transform ${isSubMenuOpen ? 'rotate-180' : ''}`} />}
      </a>
      {hasSublinks && isSubMenuOpen && (
        <ul className="bg-gray-50/50 pl-4 py-2">
          {link.sublinks?.map((sublink) => (
            <li key={sublink.label}>
              <a
                href={sublink.href}
                onClick={getSublinkClickHandler}
                className="block py-2.5 px-4 text-[11.5px] sm:text-[13px] font-medium text-gray-600 hover:text-brand-blue rounded-md"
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

const Header: React.FC<HeaderProps> = ({ setActiveAboutModal, setSelectedLocationId }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { config } = useSiteConfig();


  // 🎯 UI/UX: Detectar scroll para ajustar la apariencia del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainHeaderRoundingClass = () => {
    let classes = 'md:rounded-t-none rounded-t-2xl';
    if (!isMobileMenuOpen) {
      classes += ' rounded-b-2xl';
    }
    return classes;
  };

  const dynamicLinks = NAVIGATION_LINKS.map(link => {
    if (link.label === 'Ubicación') {
      return {
        ...link,
        sublinks: config.locations.map(loc => ({
          label: loc.name,
          href: `#${loc.id}`
        }))
      };
    }
    if (link.label === 'Servicios' && config.services) {
      return {
        ...link,
        sublinks: config.services.map(svc => ({
          label: svc.title,
          href: '#servicios'
        }))
      };
    }
    return link;
  });

  return (
    <header className="sticky top-0 z-50 p-1.5 sm:p-2 md:p-4 transition-all duration-300">
      <div className={`
        rounded-2xl transition-all duration-300
        ${isScrolled || isMobileMenuOpen ? 'shadow-soft bg-white/95 backdrop-blur-md' : 'shadow-lg bg-white'}
      `}>
        {/* Top Bar - Visualización condicionada y tamaños responsivos */}
        <div className={`bg-brand-blue text-white text-[10px] sm:text-[11.5px] rounded-t-2xl transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden opacity-0' : 'h-auto opacity-100'}`}>
          <div className="hidden md:flex px-4 sm:px-6 py-1.5 sm:py-2 justify-between items-center opacity-90 hover:opacity-100 transition-opacity">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <PhoneIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-sky-300" />
                <span className="font-medium truncate max-w-[120px] lg:max-w-none">{config.contact.phone}</span>
              </div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <MailIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-sky-300" />
                <span className="font-medium truncate max-w-[150px] lg:max-w-none">{config.contact.email}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              {config.socials.facebook && <a href={config.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-sky-300 transition-colors hover:scale-110 transform"><FacebookIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.instagram && <a href={config.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-sky-300 transition-colors hover:scale-110 transform"><InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.twitter && <a href={config.socials.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-sky-300 transition-colors hover:scale-110 transform"><TwitterIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.youtube && <a href={config.socials.youtube} target="_blank" rel="noreferrer" aria-label="Youtube" className="hover:text-sky-300 transition-colors hover:scale-110 transform"><YoutubeIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
              {config.socials.tiktok && <a href={config.socials.tiktok} target="_blank" rel="noreferrer" aria-label="Tiktok" className="hover:text-sky-300 transition-colors hover:scale-110 transform"><TiktokIcon className="h-4 w-4 sm:h-5 sm:w-5" /></a>}
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className={`px-3 sm:px-6 py-2 sm:py-3 flex justify-between items-center ${mainHeaderRoundingClass()}`}>
          <div className="flex-shrink-0 transform hover:scale-105 transition-transform duration-300">
            <Logo />
          </div>

          <nav className="hidden lg:block">
            <ul className="flex items-center space-x-1">
              {dynamicLinks.flatMap((link, index) => {
                const items = [<NavItem key={link.label} link={link} setActiveAboutModal={setActiveAboutModal} setSelectedLocationId={setSelectedLocationId} />];
                if (index < dynamicLinks.length - 1) {
                  items.push(
                    <li key={`separator-${index}`} aria-hidden="true" className="px-1">
                      <div className="h-4 w-px bg-gray-300/50"></div>
                    </li>
                  );
                }
                return items;
              })}
            </ul>
          </nav>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-blue hover:text-sky-600 focus:outline-none p-1.5 sm:p-2 rounded-md hover:bg-gray-100 transition-colors active:scale-95 transform"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <CloseIcon className="h-7 w-7 sm:h-8 sm:w-8" /> : <MenuIcon className="h-7 w-7 sm:h-8 sm:w-8" />}
            </button>
          </div>
        </div>


        {/* Menú Móvil con Animación SOTA (CSS transition height) */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-[calc(100vh-100px)] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="border-t border-gray-100/50 rounded-b-2xl bg-white/95 backdrop-blur-xl">
            <nav className="px-2 pt-2 pb-6">
              <ul>
                {dynamicLinks.map((link) => (
                  <MobileNavItem
                    key={link.label}
                    link={link}
                    onNavigate={() => setIsMobileMenuOpen(false)}
                    setActiveAboutModal={setActiveAboutModal}
                    setSelectedLocationId={setSelectedLocationId}
                  />
                ))}
              </ul>
              {/* Info contacto móvil */}
              <div className="mt-6 pt-6 border-t border-gray-100 px-4 space-y-3">
                <div className="flex items-center space-x-3 text-gray-600">
                  <PhoneIcon className="h-4 w-4 text-brand-blue" />
                  <span className="text-[11.5px] sm:text-[13px]">{config.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <MailIcon className="h-4 w-4 text-brand-blue" />
                  <span className="text-[10px] sm:text-[11.5px]">{config.contact.email}</span>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;