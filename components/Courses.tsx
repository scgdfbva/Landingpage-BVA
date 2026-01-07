import React from 'react';
import { FEATURED_COURSES } from '../constants';
import { Course } from '../types';

// 🔹 SRP: Este componente es responsable únicamente de renderizar la tarjeta de un curso.
// No contiene lógica de fetching ni de estado, solo presenta los datos que recibe vía props.
// 🔹 DIP: Depende de la abstracción `Course` (una interface), no de una implementación concreta.
const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col border border-gray-200">
      <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
        <p className="text-gray-600 flex-grow">{course.description}</p>
        <a href="#" className="mt-4 text-sky-600 hover:text-sky-800 font-semibold self-start">
          Saber más &rarr;
        </a>
      </div>
    </div>
  );
};

const Courses: React.FC = () => {
  return (
    <section id="cursos" className="py-16 bg-gray-50">
      <div className="px-4">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-gray-800">Ruta de estudios</h2>
        </div>
        <p className="text-center text-gray-600 mb-12">Capacítate con nosotros y expande tus horizontes.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_COURSES.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;