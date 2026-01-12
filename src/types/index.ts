import React from 'react';

export interface NavLink {
  label: string;
  href: string;
  sublinks?: NavLink[];
}

// 🎯 Propósito técnico: Definir la estructura de un curso dentro de la ruta de estudios.
export interface StudyPathCourse {
  id: string;
  title: string;
  stage: 'Tronco Común' | 'Introducción' | 'Intermedio' | 'Avanzado';
  category?: string; // Para agrupar en el nivel de introducción
  objective: string;
  recommendation?: string;
  prerequisiteId?: string;
  nextCourseId?: string;
  imageUrl: string;
  isAvailable?: boolean; // Nuevo campo para controlar disponibilidad
}

export interface AboutInfo {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  mapUrl: string | null;
  imageUrl?: string;
}

// 🔹 Tipo para el formato de visualización de la sección Asistencia Comunal
export type CommunalDisplayFormat = 'grid3' | 'grid2' | 'list' | 'featured';

// 🔹 NUEVO: Estructura para los servicios que ofrece la institución
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'cloud' | 'server' | 'wifi' | 'support' | 'database' | 'shield' | 'code' | 'network';
  features: string[]; // Lista de características del servicio
}

// 🔹 NUEVO: Estructura para los posts de Asistencia Comunal
export interface CommunalPost {
  id: string;
  title: string;
  description: string;
  type: 'image' | 'video';
  platform?: 'youtube' | 'tiktok' | 'instagram' | 'other'; // Identificador de plataforma para lógica de embed
  url: string; // URL de la imagen o del video/embed
  date: string;
  // 🔹 Dimensiones del contenido multimedia (detectadas automáticamente)
  aspectRatio?: number; // Relación de aspecto (width / height), ej: 16/9 = 1.77
  width?: number; // Ancho en píxeles (opcional, para referencia)
  height?: number; // Alto en píxeles (opcional, para referencia)
}

export type AdminStatus = 'active' | 'suspended';
export type AdminRole = 'superadmin' | 'admin' | 'editor';
export type AdminTab = 'overview' | 'content' | 'courses' | 'communal' | 'services' | 'locations' | 'users' | 'settings';


export interface AdminUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: AdminRole;
  status: AdminStatus;
  permissions: AdminTab[];
  createdAt: string;
}


// 🔹 NUEVO: Estructura para la configuración global del sitio editable desde el Dashboard
export interface SiteConfig {
  contact: {
    phone: string;
    email: string;
    whatsapp: string; // Número para el botón flotante y consultas
  };
  socials: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
    tiktok: string;
  };
  hero: {
    backgroundImage: string;
    overlayOpacity: number;
  };
  sectionHeaders: {
    communal: { // Nueva cabecera para Asistencia Comunal
      title: string;
      subtitle: string;
      displayFormat: CommunalDisplayFormat; // 🔹 Formato de visualización de la galería
    };
    courses: {
      title: string;
      subtitle: string;
    };
    about: {
      title: string;
      subtitle: string;
    };
    locations: {
      title: string;
      subtitle: string;
    };
    services: { // 🔹 Nueva cabecera para Servicios
      title: string;
      subtitle: string;
    };
  };
  courses: StudyPathCourse[]; // 🔹 Se reintegra la lista de cursos a la configuración editable
  communalPosts: CommunalPost[]; // 🔹 Lista de posts de asistencia comunal
  services: Service[]; // 🔹 Lista de servicios editables
  locations: Location[]; // 🔹 Lista de sedes editables
  users?: AdminUser[]; // 🔹 NUEVO: Gestión de usuarios del panel
}