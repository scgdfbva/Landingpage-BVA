import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteConfig, Service, AdminUser } from '../types';
import { STUDY_PATH_DATA, LOCATIONS } from '../data/constants';

// Servicios por defecto
const DEFAULT_SERVICES: Service[] = [
  {
    id: 'servicio-infraestructura',
    title: 'Alojamiento de Infraestructura',
    description: 'Ofrecemos soluciones de alojamiento para tu infraestructura tecnológica con la mejor tecnología y seguridad.',
    icon: 'server',
    features: [
      'Servidores dedicados de alto rendimiento',
      'Almacenamiento SSD empresarial',
      'Monitoreo 24/7',
      'Backups automáticos diarios',
    ],
  },
  {
    id: 'servicio-nube',
    title: 'Servicio de Nube',
    description: 'Soluciones cloud escalables y seguras para modernizar tus operaciones y reducir costos.',
    icon: 'cloud',
    features: [
      'Infraestructura como servicio (IaaS)',
      'Plataforma como servicio (PaaS)',
      'Escalabilidad automática',
      'Alta disponibilidad garantizada',
    ],
  },
  {
    id: 'servicio-internet',
    title: 'Servicio de Internet',
    description: 'Conectividad de alta velocidad y estabilidad para mantener tu organización siempre en línea.',
    icon: 'wifi',
    features: [
      'Fibra óptica de alta velocidad',
      'Conexiones redundantes',
      'IP fija disponible',
      'Soporte técnico especializado',
    ],
  },
  {
    id: 'servicio-soporte',
    title: 'Soporte IT',
    description: 'Equipo especializado en soporte técnico para resolver tus problemas tecnológicos de manera rápida y eficiente.',
    icon: 'support',
    features: [
      'Atención remota inmediata',
      'Visitas técnicas programadas',
      'Mantenimiento preventivo',
      'Consultoría tecnológica',
    ],
  },
];

// Usuarios por defecto
const DEFAULT_USERS: AdminUser[] = [
  {
    id: 'user-1',
    name: 'Administrador Principal',
    email: 'admin@bva.org.ve',
    password: 'admin',
    role: 'admin',
    status: 'active',
    permissions: ['overview', 'content', 'courses', 'communal', 'services', 'users', 'settings'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'user-2',
    name: 'Editor de Contenido',
    email: 'editor@bva.org.ve',
    password: 'editor',
    role: 'editor',
    status: 'active',
    permissions: ['overview', 'content', 'communal'],
    createdAt: new Date().toISOString()
  }
];

// Configuración por defecto (Valores iniciales)
const DEFAULT_CONFIG: SiteConfig = {
  contact: {
    phone: '(0243)237.03.81',
    email: 'atciudadano@bva.org.ve',
    whatsapp: '584243167677',
  },
  socials: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#',
    tiktok: '#',
  },
  hero: {
    backgroundImage: 'https://i.imgur.com/Iq28EgH.png',
    overlayOpacity: 0.6,
  },
  sectionHeaders: {
    courses: {
      title: 'Mapa de Estudios',
      subtitle: 'Un camino claro hacia tu futuro profesional. Empieza donde quieras, llega hasta donde sueñes.',
    },
    about: {
      title: 'Nosotros',
      subtitle: 'Conoce nuestra historia y los pilares que nos guían.',
    },
    locations: {
      title: 'Nuestras Sedes',
      subtitle: 'Encuentra la Biblioteca Virtual más cercana a ti.',
    },
    // 🔹 Nueva cabecera para Asistencia Comunal
    communal: {
      title: 'Asistencia Comunal',
      subtitle: 'Impactando vidas a través de la tecnología y el acompañamiento social en cada rincón de Aragua.',
      displayFormat: 'grid3', // 🔹 Formato por defecto: grilla de 3 columnas
    },
    // 🔹 Nueva cabecera para Servicios
    services: {
      title: 'Nuestros Servicios',
      subtitle: 'Soluciones tecnológicas integrales para impulsar el desarrollo de tu organización.',
    },
  },
  courses: STUDY_PATH_DATA,
  // 🔹 Datos iniciales de ejemplo para Asistencia Comunal
  communalPosts: [
    {
      id: 'post-1',
      title: 'Jornada de Alfabetización Tecnológica',
      description: 'Llevando conocimiento a nuestros adultos mayores en la comunidad de Choroní.',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1770&auto=format&fit=crop',
      date: '2023-10-15',
      aspectRatio: 16 / 9,
      width: 1770,
      height: 996,
    },
    {
      id: 'post-2',
      title: 'Talleres de Robótica Infantil',
      description: 'El semillero de la patria aprendiendo el futuro.',
      type: 'video',
      platform: 'youtube',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      date: '2023-11-02',
      aspectRatio: 16 / 9,
      width: 1920,
      height: 1080,
    }
  ],
  // 🔹 Lista de servicios por defecto
  services: DEFAULT_SERVICES,
  locations: LOCATIONS,
  users: DEFAULT_USERS,
};


interface SiteConfigContextType {
  config: SiteConfig;
  updateConfig: (newConfig: SiteConfig) => void;
  resetConfig: () => void;
}



const SiteConfigContext = createContext<SiteConfigContextType | undefined>(undefined);

export const SiteConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

  // Inicializar estado desde LocalStorage si existe, si no, usar default
  const [config, setConfig] = useState<SiteConfig>(() => {
    const savedConfig = localStorage.getItem('site_config');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      // 💡 Fusión defensiva: Si la config guardada no tiene cursos, communalPosts o services (por versiones anteriores),
      // se le inyectan los valores por defecto.
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        courses: parsed.courses || DEFAULT_CONFIG.courses,
        communalPosts: parsed.communalPosts || DEFAULT_CONFIG.communalPosts,
        services: parsed.services || DEFAULT_CONFIG.services, // 🔹 Fusión defensiva para servicios
        locations: parsed.locations || DEFAULT_CONFIG.locations, // 🔹 Fusión defensiva para sedes
        sectionHeaders: {
          ...DEFAULT_CONFIG.sectionHeaders,
          ...parsed.sectionHeaders,
          // Asegurar que communal exista en headers si viene de una config vieja
          communal: {
            ...DEFAULT_CONFIG.sectionHeaders.communal,
            ...parsed.sectionHeaders?.communal,
            // 🔹 Asegurar que displayFormat siempre tenga un valor válido
            displayFormat: parsed.sectionHeaders?.communal?.displayFormat || DEFAULT_CONFIG.sectionHeaders.communal.displayFormat
          },
          // 🔹 Asegurar que services exista en headers si viene de una config vieja
          services: {
            ...DEFAULT_CONFIG.sectionHeaders.services,
            ...parsed.sectionHeaders?.services,
          }
        },
        users: parsed.users || DEFAULT_CONFIG.users, // 🔹 Fusión defensiva para usuarios
      };

    }
    return DEFAULT_CONFIG;
  });

  // Guardar en LocalStorage cada vez que cambie la config
  useEffect(() => {
    localStorage.setItem('site_config', JSON.stringify(config));
  }, [config]);

  const updateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
  };

  const resetConfig = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return (
    <SiteConfigContext.Provider value={{ config, updateConfig, resetConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
};



export const useSiteConfig = () => {
  const context = useContext(SiteConfigContext);
  if (!context) {
    throw new Error('useSiteConfig debe ser usado dentro de un SiteConfigProvider');
  }
  return context;
};