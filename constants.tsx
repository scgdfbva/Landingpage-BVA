import React from 'react';
import { NavLink, StudyPathCourse, AboutInfo, Location } from './types';

// 🔹 Se crea una constante para las sedes, centralizando los datos.
// Esto sigue el principio SRP, separando los datos de la lógica de presentación.
export const LOCATIONS: Location[] = [
  {
    id: 'sede-central',
    name: 'Sede Central',
    address: '7C33+H74, Sector Farenachi, Maracay 2101, Aragua',
    mapUrl: 'https://maps.google.com/maps?q=7C33%2BH74%2C%20Sector%20Farenachi%2C%20Maracay%202101%2C%20Aragua&t=&z=18&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'sede-chuao',
    name: 'Sede Chuao',
    address: 'Dirección de Chuao, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-cagua',
    name: 'Sede Cagua',
    address: 'Dirección de Cagua, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-turmero',
    name: 'Sede Turmero',
    address: 'Dirección de Turmero, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-choroni',
    name: 'Sede Choroní',
    address: 'Dirección de Choroní, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-villa-de-cura',
    name: 'Sede Villa de Cura',
    address: 'Dirección de Villa de Cura, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-guasimal',
    name: 'Sede Guasimal',
    address: 'Dirección de Guasimal, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-pinonal',
    name: 'Sede Piñonal',
    address: 'Dirección de Piñonal, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-barbacoas',
    name: 'Sede Barbacoas',
    address: 'Dirección de Barbacoas, Aragua',
    mapUrl: null,
  },
  {
    id: 'sede-san-casimiro',
    name: 'Sede San Casimiro',
    address: 'Dirección de San Casimiro, Aragua',
    mapUrl: null,
  },
];

export const NAVIGATION_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#home' },
  // 🔹 Se inserta Asistencia Comunal antes de Aprendizaje para dar visibilidad
  { label: 'Asistencia Comunal', href: '#asistencia' },
  {
    label: 'Aprendizaje',
    href: '#cursos',
    sublinks: [
      { label: 'Ruta de Estudios', href: '#cursos' },
    ],
  },
  {
    label: 'Servicios',
    href: '#servicios',
    sublinks: [
      { label: 'Alojamiento de Infraestructura', href: '#servicios' },
      { label: 'Servicio de Nube', href: '#servicios' },
      { label: 'Servicio de Internet', href: '#servicios' },
      { label: 'Soporte It', href: '#servicios' },
    ],
  },
  {
    label: 'Nosotros',
    href: '#nosotros',
    sublinks: [
      { label: 'Reseña Histórica', href: '#history' },
      { label: 'Misión', href: '#mission' },
      { label: 'Visión', href: '#vision' },
      { label: 'Competencias', href: '#competencies' },
    ],
  },
  // 🔹 OCP: El menú de navegación se extiende para incluir un submenú de ubicaciones
  // sin necesidad de modificar la lógica de renderizado del componente Header.
  { 
    label: 'Ubicación', 
    href: '#ubicacion',
    sublinks: LOCATIONS.map(location => ({
      label: location.name,
      href: `#${location.id}`, // El href ahora es único para cada sede
    })),
  },
];

// 🔹 Constante para la sección "Sobre Nosotros", utilizada en AboutSection
export const ABOUT_US_DATA: AboutInfo[] = [
  {
    id: 'history',
    title: 'Reseña Histórica',
    content: (
      <>
        <p className="mb-4">
          Las Bibliotecas Virtuales de Aragua nacieron con el propósito de democratizar el acceso a la información y el conocimiento tecnológico en la región.
        </p>
        <p>
          Desde su fundación, han servido como centros de encuentro para estudiantes, profesionales y la comunidad en general, evolucionando constantemente para ofrecer herramientas de vanguardia y programas de formación adaptados a las necesidades del siglo XXI.
        </p>
      </>
    ),
  },
  {
    id: 'mission',
    title: 'Misión',
    content: (
      <p>
        Brindar acceso universal a las tecnologías de información y comunicación, fomentando la educación, la investigación y la innovación en el estado Aragua, a través de servicios de calidad y una infraestructura tecnológica de avanzada.
      </p>
    ),
  },
  {
    id: 'vision',
    title: 'Visión',
    content: (
      <p>
        Ser la red de referencia nacional en la gestión del conocimiento y la apropiación tecnológica, impulsando el desarrollo integral de las comunidades y contribuyendo a la transformación digital de la sociedad venezolana.
      </p>
    ),
  },
  {
    id: 'competencies',
    title: 'Competencias',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Formación especializada en áreas tecnológicas y digitales.</li>
        <li>Gestión y mantenimiento de infraestructura de telecomunicaciones.</li>
        <li>Desarrollo de proyectos de innovación social y comunitaria.</li>
        <li>Asesoría técnica y soporte a instituciones públicas y privadas.</li>
      </ul>
    ),
  },
];

// 🔹 Se elimina el comentario sobre "data inicial para el contexto" ya que los cursos volverán a ser una constante directa.
export const STUDY_PATH_DATA: StudyPathCourse[] = [
  // Etapa 0
  {
    id: 'hack-logic',
    title: 'Hackea tu mente lógica',
    stage: 'Tronco Común',
    objective: 'Construir pensamiento lógico y la capacidad de descomponer problemas en pasos programables.',
    recommendation: 'Iniciar aquí antes de cualquier curso técnico.',
    nextCourseId: 'code-from-zero',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'code-from-zero',
    title: 'Programar desde cero sin miedo',
    stage: 'Tronco Común',
    objective: 'Entender variables, condicionales, bucles y funciones, los pilares de la programación.',
    prerequisiteId: 'hack-logic',
    nextCourseId: 'first-website',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'excel-start',
    title: 'Excel Power Start',
    stage: 'Tronco Común',
    objective: 'Dominar fórmulas básicas, gráficos y organización de datos para la productividad diaria.',
    recommendation: 'Puede tomarse en paralelo con Programar desde cero, pero es recomendado previo al Data Intelligence.',
    nextCourseId: 'power-start-data',
    imageUrl: 'https://i.imgur.com/8QkP4q6.png',
  },
  // Nivel Introducción
  {
    id: 'first-website',
    title: 'Crea tu primera web',
    stage: 'Introducción',
    category: 'Desarrollo Web',
    objective: 'Aprender a estructurar contenido con HTML y a darle estilo con CSS para construir sitios web estáticos.',
    prerequisiteId: 'code-from-zero',
    nextCourseId: 'code-in-action',
    imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'robotics-zero',
    title: 'Robótica desde Cero',
    stage: 'Introducción',
    category: 'Robótica',
    objective: 'Introducirse a la electrónica básica y la programación de microcontroladores con Arduino.',
    nextCourseId: 'code-that-moves',
    imageUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'network-hack',
    title: 'Hackea las Redes',
    stage: 'Introducción',
    category: 'Redes',
    objective: 'Comprender los fundamentos de las redes de datos, protocolos y topologías.',
    nextCourseId: 'ccna-starter',
    imageUrl: 'https://i.imgur.com/RVKGvGO.jpeg',
  },
  {
    id: 'design-limits',
    title: 'Diseña sin Límites',
    stage: 'Introducción',
    category: 'Diseño',
    objective: 'Aprender los principios fundamentales del diseño gráfico, composición, color y tipografía.',
    nextCourseId: 'affinity-power',
    imageUrl: 'https://images.unsplash.com/photo-1572044162444-24c95f27c750?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ai-productivity',
    title: 'Potencia tu productividad con IA',
    stage: 'Introducción',
    category: 'IA & Productividad',
    objective: 'Utilizar herramientas de inteligencia artificial para optimizar tareas de oficina y flujos de trabajo.',
    prerequisiteId: 'excel-start',
    nextCourseId: 'discover-ai',
    imageUrl: 'https://images.unsplash.com/photo-1678493399149-7f3e4901535b?q=80&w=800&auto=format&fit=crop',
  },
  // Nivel Intermedio
  {
    id: 'code-in-action',
    title: 'Programador en acción',
    stage: 'Intermedio',
    category: 'Desarrollo Web',
    objective: 'Dominar JavaScript para añadir interactividad y dinamismo a los sitios web.',
    prerequisiteId: 'first-website',
    nextCourseId: 'full-stack-pro',
    imageUrl: 'https://i.imgur.com/fyTDOaK.jpeg',
  },
  {
    id: 'code-that-moves',
    title: 'Código que se Mueve',
    stage: 'Intermedio',
    category: 'Robótica',
    objective: 'Aprender a controlar motores, servos y sensores para dar movimiento y percepción a tus creaciones.',
    prerequisiteId: 'robotics-zero',
    nextCourseId: 'robotics-iot-advanced',
    imageUrl: 'https://images.unsplash.com/photo-1632395627727-3b979a08a4c8?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ccna-starter',
    title: 'CCNA Starter',
    stage: 'Intermedio',
    category: 'Redes / Certificación',
    objective: 'Introducirse a los conceptos de routing & switching de Cisco, preparando el camino para la certificación CCNA.',
    prerequisiteId: 'network-hack',
    nextCourseId: 'cyber-guardian',
    imageUrl: 'https://i.imgur.com/0IeD1bM.png',
  },
  {
    id: 'discover-ai',
    title: 'Descubre el poder de la IA',
    stage: 'Intermedio',
    category: 'IA Generativa',
    objective: 'Entender los conceptos clave de la inteligencia artificial generativa y sus aplicaciones prácticas.',
    prerequisiteId: 'code-from-zero',
    nextCourseId: 'prompt-hacker',
    imageUrl: 'https://images.unsplash.com/photo-1531771686278-27852503a743?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'prompt-hacker',
    title: 'Prompt Hacker',
    stage: 'Intermedio',
    category: 'IA Generativa',
    objective: 'Desarrollar técnicas avanzadas de "prompt engineering" para obtener resultados precisos y creativos de los modelos de IA.',
    prerequisiteId: 'discover-ai',
    nextCourseId: 'ai-pro-automate',
    imageUrl: 'https://images.unsplash.com/photo-1679083216882-622d74a97b7d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'affinity-power',
    title: 'Affinity Suite Power',
    stage: 'Intermedio',
    category: 'Diseño y Video',
    objective: 'Dominar las herramientas profesionales de Affinity Designer, Photo y Publisher para crear diseños de alta calidad.',
    prerequisiteId: 'design-limits',
    nextCourseId: 'motion-genius',
    imageUrl: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'power-start-data',
    title: 'Power Start: Análisis de Datos',
    stage: 'Intermedio',
    category: 'Análisis de Datos',
    objective: 'Introducirse al análisis de datos utilizando las herramientas poderosas de Excel.',
    prerequisiteId: 'excel-start',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
  },
  // Nivel Avanzado
  {
    id: 'full-stack-pro',
    title: 'Full Stack Pro',
    stage: 'Avanzado',
    category: 'Desarrollo Web / Full Stack',
    objective: 'Construir aplicaciones web completas con React, Node.js y bases de datos, dominando el MERN stack.',
    prerequisiteId: 'code-in-action',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'robotics-iot-advanced',
    title: 'Robótica & IoT Avanzado',
    stage: 'Avanzado',
    category: 'Robótica / IoT',
    objective: 'Crear dispositivos conectados a internet (IoT) y sistemas robóticos autónomos avanzados.',
    prerequisiteId: 'code-that-moves',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'cyber-guardian',
    title: 'Cyber Guardian',
    stage: 'Avanzado',
    category: 'Ciberseguridad',
    objective: 'Aprender técnicas defensivas y ofensivas (éticas) para proteger redes y sistemas contra ciberamenazas.',
    prerequisiteId: 'ccna-starter',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'ai-pro-automate',
    title: 'AI Pro Automate',
    stage: 'Avanzado',
    category: 'IA / Automatización',
    objective: 'Implementar soluciones complejas de automatización utilizando APIs de IA y scripts avanzados.',
    prerequisiteId: 'prompt-hacker',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'motion-genius',
    title: 'Motion Genius',
    stage: 'Avanzado',
    category: 'Diseño / Animación',
    objective: 'Crear animaciones y gráficos en movimiento (Motion Graphics) profesionales para video y web.',
    prerequisiteId: 'affinity-power',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
  },
];