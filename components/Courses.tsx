import React from 'react';
import { FEATURED_COURSES } from '../constants';
import { Course } from '../types';

// 🔹 SRP: Este componente es responsable únicamente de renderizar la tarjeta de un curso.
// ✨ Responsive SOTA: aspect-ratio consistente, tipografía fluida, hover suave
const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl overflow-hidden transform hover:-translate-y-1 md:hover:-translate-y-2 transition-all duration-300 flex flex-col border border-gray-100 hover:border-sky-200">
      {/* Imagen con aspect-ratio consistente */}
      <div className="relative overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-36 sm:h-40 md:h-44 lg:h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay sutil en hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Contenido con padding responsive */}
      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-brand-blue transition-colors">
          {course.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 flex-grow line-clamp-3 leading-relaxed">
          {course.description}
        </p>
        <a
          href="#"
          className="mt-3 sm:mt-4 text-sky-600 hover:text-sky-800 font-semibold self-start inline-flex items-center gap-1 text-sm sm:text-base group/link"
        >
          Saber más
          <span className="transform transition-transform group-hover/link:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
};

const Courses: React.FC = () => {
  return (
    <section id="cursos" className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
      {/* Container con padding responsive */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Header de sección con tipografía fluida */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            Ruta de estudios
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-brand-blue to-sky-400 mx-auto mt-3 sm:mt-4 rounded-full" />
        </div>
        <p className="text-center text-gray-600 mb-8 sm:mb-10 md:mb-12 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Capacítate con nosotros y expande tus horizontes.
        </p>

        {/* Grid responsive: 1 col en móvil, 2 en tablet, 3 en desktop, 4 en grandes pantallas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {FEATURED_COURSES.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;