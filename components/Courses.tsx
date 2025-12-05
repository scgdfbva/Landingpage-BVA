import React, { useState } from 'react';
import { StudyPathCourse } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';
import LinkIcon from './icons/LinkIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';
import ClockIcon from './icons/ClockIcon';
import CalendarIcon from './icons/CalendarIcon';
import { useSiteConfig } from '../context/SiteConfigContext';

// 🎯 Helper para obtener color de badge según etapa
const getStageBadgeColor = (stage: string) => {
  switch (stage) {
    case 'Tronco Común': return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'Introducción': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Intermedio': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Avanzado': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const CourseCard: React.FC<{ course: StudyPathCourse; allCourses: StudyPathCourse[] }> = ({ course, allCourses }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { config } = useSiteConfig(); 

  const prerequisite = course.prerequisiteId ? allCourses.find(c => c.id === course.prerequisiteId) : null;
  const nextCourse = course.nextCourseId ? allCourses.find(c => c.id === course.nextCourseId) : null;
  
  const phoneNumber = config.contact.whatsapp;
  const message = `Hola, quisiera consultar el pensum del curso: ${course.title}`;
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`
      relative bg-white rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-fit
      border border-gray-100
      ${isExpanded ? 'shadow-2xl ring-2 ring-brand-blue/10 scale-[1.01] z-10' : 'shadow-soft hover:shadow-xl hover:-translate-y-1'}
    `}>
      {/* Imagen Header */}
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={course.imageUrl} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        
        {/* Badge Etapa */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm ${getStageBadgeColor(course.stage)}`}>
            {course.stage}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow bg-white relative">
        {course.category && (
            <span className="text-xs font-semibold text-sky-600 uppercase tracking-widest mb-2">{course.category}</span>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight font-sans">{course.title}</h3>
        
        {/* Descripción corta (truncada si fuera necesario, aquí usamos el objetivo si no está expandido o un resumen visual) */}
        {!isExpanded && (
            <p className="text-gray-500 text-sm line-clamp-2 mb-4">{course.objective}</p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-gray-50">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="group flex items-center text-sm font-semibold text-brand-blue hover:text-sky-600 transition-colors"
            aria-expanded={isExpanded}
          >
            {isExpanded ? 'Ocultar detalles' : 'Ver ruta de estudio'}
            <svg className={`w-4 h-4 ml-1 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'group-hover:translate-x-1'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-green-50 text-green-600 hover:bg-green-500 hover:text-white transition-all duration-300 shadow-sm"
            title="Consultar Pensum en WhatsApp"
          >
             <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Expandable Section */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden bg-slate-50 border-t border-slate-100`}
        style={{ maxHeight: isExpanded ? '600px' : '0' }}
      >
        <div className="p-6 space-y-5 animate-fade-in text-sm">
          <div className="flex gap-3">
            <div className="mt-0.5 p-1 bg-green-100 rounded-full h-fit"><CheckCircleIcon className="h-4 w-4 text-green-600" /></div>
            <div>
              <h4 className="font-bold text-gray-800 mb-1">Objetivo de Aprendizaje</h4>
              <p className="text-gray-600 leading-relaxed">{course.objective}</p>
            </div>
          </div>
          
          {prerequisite && (
            <div className="flex gap-3 p-3 rounded-lg bg-blue-50/50 border border-blue-100">
              <div className="mt-0.5"><LinkIcon className="h-4 w-4 text-brand-blue" /></div>
              <div>
                <h4 className="font-bold text-brand-blue mb-0.5 text-xs uppercase">Requisito Previo</h4>
                <p className="text-gray-700 font-medium">{prerequisite.title}</p>
              </div>
            </div>
          )}
          
          {nextCourse && (
            <div className="flex gap-3 p-3 rounded-lg bg-purple-50/50 border border-purple-100">
               <div className="mt-0.5"><LinkIcon className="h-4 w-4 text-purple-600" /></div>
               <div>
                <h4 className="font-bold text-purple-600 mb-0.5 text-xs uppercase">Siguiente Paso</h4>
                <p className="text-gray-700 font-medium">{nextCourse.title}</p>
              </div>
            </div>
          )}

          <div className="pt-2">
            <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#25D366] hover:bg-[#128C7E] transition-colors duration-300"
            >
                Solicitar Pensum Completo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Courses: React.FC = () => {
  const { config } = useSiteConfig(); 
  const allCourses = config.courses; // 💡 OCP: Ahora los cursos se leen del contexto global.

  const stages = ['Tronco Común', 'Introducción', 'Intermedio', 'Avanzado'];
  
  const coursesByStage = stages.map(stage => ({
    stage,
    courses: allCourses.filter(course => course.stage === stage)
  }));
  
  const introCourses = coursesByStage.find(s => s.stage === 'Introducción')?.courses || [];
  const introCategories = [...new Set(introCourses.map(c => c.category).filter(Boolean))];
  const introGrouped = introCategories.map(category => ({
    category,
    courses: introCourses.filter(c => c.category === category)
  }));

  return (
    <section id="cursos" className="py-24 bg-gray-50 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
         <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md::text-5xl font-extrabold text-gray-900 tracking-tight font-sans mb-6">
            {config.sectionHeaders.courses.title}
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-gray-600 font-light font-serif">
            {config.sectionHeaders.courses.subtitle}
          </p>
          
          {/* Información logística modernizada */}
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-2xl shadow-soft flex items-center gap-4 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="p-3 bg-blue-50 rounded-full">
                    <ClockIcon className="h-8 w-8 text-brand-blue" />
                </div>
                <div className="text-left">
                    <h4 className="font-bold text-gray-800 text-lg">Horarios Flexibles</h4>
                    <p className="text-gray-500 text-sm">Mañana: 8:00 - 12:00 | Tarde: 1:30 - 4:00</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-soft flex items-center gap-4 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="p-3 bg-purple-50 rounded-full">
                    <CalendarIcon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-left">
                    <h4 className="font-bold text-gray-800 text-lg">Modalidad Semanal</h4>
                    <p className="text-gray-500 text-sm">12 horas académicas • 1 clase por semana</p>
                </div>
             </div>
          </div>
        </div>

        {coursesByStage.map(({ stage, courses }) => (
          <div key={stage} className="mb-24 last:mb-0">
            <div className="flex items-center gap-4 mb-10">
                <h3 className="text-3xl font-bold text-gray-800 font-sans">{stage}</h3>
                <div className="h-px bg-gray-200 flex-grow"></div>
            </div>
            
            {stage === 'Introducción' ? (
              <div className="space-y-16">
                {introGrouped.map(({ category, courses: categoryCourses }) => (
                  <div key={category}>
                    <h4 className="text-xl font-semibold text-sky-600 mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                        {category}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                      {categoryCourses.map(course => (
                        <CourseCard key={course.id} course={course} allCourses={allCourses} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                {courses.map(course => (
                  <CourseCard key={course.id} course={course} allCourses={allCourses} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Courses;