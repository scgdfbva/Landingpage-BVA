import React from 'react';

export interface NavLink {
  label: string;
  href: string;
  sublinks?: NavLink[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface AboutInfo {
  id: string;
  title: string;
  content: React.ReactNode;
}

// 🔹 ISP: Se define una interfaz específica para las ubicaciones.
// Esto evita sobrecargar otras interfaces y mantiene el código limpio.
export interface Location {
  id: string;
  name: string;
  address: string;
  mapUrl: string | null; // El mapa puede ser nulo si aún no está disponible
}
