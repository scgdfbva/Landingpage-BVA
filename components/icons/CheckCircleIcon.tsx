import React from 'react';

// 🎯 Propósito técnico: Renderizar un ícono de check (tilde) dentro de un círculo.
// 🧩 Motivo del diseño: Se crea como un componente atómico (SRP) para ser reutilizado en la interfaz,
// específicamente para marcar los objetivos en las tarjetas de cursos.
// 💡 Beneficio: Reutilización y consistencia visual.
const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default CheckCircleIcon;
