import React from 'react';
import { NavLink, Course, AboutInfo, Location } from './types';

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
  {
    label: 'Aprendizaje',
    href: '#cursos',
    sublinks: [
      { label: 'Ruta de Estudios', href: '#cursos' },
      { label: 'Pensum', href: '#cursos' },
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

export const FEATURED_COURSES: Course[] = [
  {
    id: 1,
    title: 'Introducción a la Programación',
    description: 'Aprende los conceptos básicos de la programación desde cero con Python.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6ad3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Marketing Digital para Emprendedores',
    description: 'Impulsa tu negocio con estrategias de marketing en redes sociales y SEO.',
    imageUrl: 'https://images.unsplash.com/photo-1524282236474-1e5b80b5032d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Diseño Gráfico con Herramientas Libres',
    description: 'Crea diseños impactantes utilizando software de código abierto como GIMP e Inkscape.',
    imageUrl: 'https://images.unsplash.com/photo-1528690851353-936611f58a36?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Oratoria y Liderazgo',
    description: 'Desarrolla tus habilidades de comunicación para hablar en público con confianza.',
    imageUrl: 'https://images.unsplash.com/photo-1472393365320-db77a5adf357?q=80&w=800&auto=format&fit=crop',
  },
];

export const ABOUT_US_DATA: AboutInfo[] = [
  {
    id: 'history',
    title: 'Reseña Histórica',
    content: (
      <>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">📜 Reseña Histórica de la Asociación Civil Bibliotecas Virtuales de Aragua (A.C.BBVVA)</h4>
        <p className="mb-4">
          La historia de la Asociación Civil Bibliotecas Virtuales de Aragua se remonta a la necesidad de democratizar el acceso a las Tecnologías de la Información y Comunicación (TIC) en el estado.
        </p>
        <p className="mb-4">
          El proyecto fue concebido y respaldado por el Gobierno del estado Aragua con un objetivo claro: asumir el desafío de abrir las puertas de la participación ciudadana al mundo digital. La formalización de esta iniciativa se concretó con la constitución en asamblea de la A.C.BBVVA el 24 de noviembre de 2000.
        </p>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">🌟 Expansión y Referencia Nacional</h4>
        <p className="mb-4">
          Desde su fundación, la Asociación inició una rápida y ambiciosa expansión. Previamente existían centros de información digital, pero fue a partir del año 2000 que el proyecto tomó una escala estatal significativa.
        </p>
        <p className="mb-4">
          La inauguración de la sede principal en Maracay, ubicada en el Complejo Cultural Santos Michelena, marcó un hito. Este centro telemático fue considerado en su momento como un referente, al ser uno de los primeros en Venezuela y Latinoamérica en lograr conectar simultáneamente una gran cantidad de equipos a la red de Internet, acelerando el desarrollo, la formación y la comunicación en la región.
        </p>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">🤝 Impacto Social y Desarrollo</h4>
        <p className="mb-4">
          A lo largo de los años, la A.C.BBVVA ha desarrollado una extensa red de telecentros y bibliotecas virtuales distribuidas estratégicamente en diversos municipios de la geografía aragüeña.
        </p>
        <p className="mb-4">
          Su rol trasciende el simple acceso a Internet: se han enfocado en la socialización del conocimiento, ofreciendo programas de capacitación y formación tecnológica a las comunidades, lo que ha tenido un impacto directo en la mejora de la calidad de vida y la inserción laboral. Además, ha jugado un papel fundamental en el fortalecimiento institucional del estado, asumiendo tareas como el mantenimiento de la Intranet para conectar entidades públicas esenciales.
        </p>
        <p className="mb-4">
          De esta forma, la Asociación Civil Bibliotecas Virtuales de Aragua se consolidó como una empresa social clave para promover la cultura digital y garantizar que los ciudadanos aragüeños dispongan de las mejores herramientas para su crecimiento personal y profesional.
        </p>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">📍 Red Actual de Servicios</h4>
        <p>
          En la actualidad, la red de Bibliotecas Virtuales mantiene sus puertas abiertas, facilitando el acceso a sus servicios y formación tecnológica en una amplia distribución geográfica que abarca tanto la costa como el interior del estado. Las sedes activas incluyen: Chuao, Cagua, Turmero, Choroní, Villa de Cura, Guasimal, Piñonal, Central, Barbacoas y San Casimiro.
        </p>
      </>
    ),
  },
  {
    id: 'mission',
    title: 'Misión',
    content: <p>Proporcionar acceso universal y gratuito a la información, la tecnología y la formación de calidad, fomentando el desarrollo integral de los ciudadanos del estado Aragua y promoviendo una sociedad del conocimiento inclusiva y equitativa.</p>,
  },
  {
    id: 'vision',
    title: 'Visión',
    content: <p>Ser la red de conocimiento líder en Venezuela, un modelo de innovación y transformación social que conecte a cada comunidad de Aragua con las oportunidades del mundo digital, impulsando el progreso y el bienestar colectivo.</p>,
  },
  {
    id: 'competencies',
    title: 'Competencias',
    content: (
      <>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">💻 Coordinación y Dirección de Tecnología para el Desarrollo en Aragua</h4>
        <p className="mb-4">
          La Secretaría Sectorial del Poder Popular para las Comunicaciones, Tecnología y Telecomunicaciones del Gobierno Bolivariano del Estado Aragua es la encargada de coordinar y dirigir los recursos de Tecnologías de la Información (TI).
        </p>
        <p className="mb-4">
          Su objetivo primordial es impulsar el desarrollo científico y tecnológico a través de la ejecución de proyectos, planes y acciones específicas emanadas del Plan de Gobierno Estadal. Esto se busca para lograr mejoras cuantificables en la calidad de vida de los habitantes de Aragua.
        </p>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">🌟 Acciones Clave</h4>
        <p className="mb-4">Para alcanzar este fin, la Secretaría se enfoca en:</p>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>
            <strong>Capacitación de Ciudadanos:</strong> Brindar formación validada por Universidades y Casas de Estudio Nacionales y Regionales.
          </li>
          <li>
            <strong>Acceso a Servicios Tecnológicos:</strong> Garantizar el acceso a una amplia gama de servicios ofrecidos en las Bibliotecas Virtuales (existentes y planificadas), tales como:
            <ul className="list-disc list-inside pl-6 mt-2 space-y-1">
                <li>Soporte técnico.</li>
                <li>Configuración y estructuración de redes (LAN, inalámbricas).</li>
                <li>Conectividad a internet (radioenlace o cableado).</li>
                <li>Diseño y alojamiento de sitios web.</li>
                <li>Tecnologías emergentes como Blockchain y actividades conexas.</li>
            </ul>
          </li>
        </ul>
        <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2">🤝 Fortalecimiento Institucional</h4>
        <p>
          Estos servicios y capacidades también se extienden al fortalecimiento y mantenimiento de la institucionalidad del estado, estableciendo convenios que concuerden con los lineamientos del Plan de Gobierno Estadal.
        </p>
      </>
    ),
  },
];
