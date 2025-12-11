import React from 'react';
import { useSiteConfig } from '../../context/SiteConfigContext';
import { Service } from '../../types';

// ════════════════════════════════════════════════════════════════════════════
// 🎨 ICONOS DE SERVICIOS
// ════════════════════════════════════════════════════════════════════════════
const ServiceIcons: Record<Service['icon'], React.FC<{ className?: string }>> = {
    cloud: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
    ),
    server: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 17.25v-.228a4.5 4.5 0 00-.12-1.03l-2.268-9.64a3.375 3.375 0 00-3.285-2.602H7.923a3.375 3.375 0 00-3.285 2.602l-2.268 9.64a4.5 4.5 0 00-.12 1.03v.228m19.5 0a3 3 0 01-3 3H5.25a3 3 0 01-3-3m19.5 0a3 3 0 00-3-3H5.25a3 3 0 00-3 3m16.5 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008z" />
        </svg>
    ),
    wifi: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
        </svg>
    ),
    support: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
    ),
    database: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
    ),
    shield: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
    ),
    code: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
    ),
    network: ({ className }) => (
        <svg className={className || "w-8 h-8"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
    ),
};

// ════════════════════════════════════════════════════════════════════════════
// 🎴 CARD DE SERVICIO INDIVIDUAL
// ════════════════════════════════════════════════════════════════════════════
interface ServiceCardProps {
    service: Service;
    index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
    const IconComponent = ServiceIcons[service.icon] || ServiceIcons.server;

    // Colores de gradiente rotando según el índice
    const gradients = [
        'from-blue-500 to-blue-600',
        'from-emerald-500 to-teal-600',
        'from-purple-500 to-indigo-600',
        'from-orange-500 to-red-500',
        'from-pink-500 to-rose-600',
        'from-cyan-500 to-blue-600',
    ];

    const bgGradient = gradients[index % gradients.length];

    return (
        <div className="group relative bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Decoración superior con gradiente */}
            <div className={`h-2 bg-gradient-to-r ${bgGradient}`}></div>

            <div className="p-6">
                {/* Icono */}
                <div className={`w-16 h-16 bg-gradient-to-br ${bgGradient} rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8" />
                </div>

                {/* Título */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                </h3>

                {/* Descripción */}
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {service.description}
                </p>

                {/* Lista de características */}
                {service.features.length > 0 && (
                    <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className={`w-1.5 h-1.5 mt-1.5 rounded-full bg-gradient-to-r ${bgGradient} flex-shrink-0`}></span>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Efecto hover decorativo */}
            <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
        </div>
    );
};

// ════════════════════════════════════════════════════════════════════════════
// 📦 SECCIÓN PRINCIPAL DE SERVICIOS
// ════════════════════════════════════════════════════════════════════════════
const ServicesSection: React.FC = () => {
    const { config } = useSiteConfig();
    const services = config.services || [];
    const sectionHeader = config.sectionHeaders.services;

    // No mostrar la sección si no hay servicios
    if (services.length === 0) return null;

    return (
        <section id="servicios" className="py-20 bg-gray-50 relative overflow-hidden">
            {/* Decoraciones de fondo */}
            <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute -left-40 top-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                <div className="absolute right-0 bottom-0 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header de la sección */}
                <div className="text-center mb-16">
                    <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-2 block">
                        Lo que ofrecemos
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        {sectionHeader?.title || 'Nuestros Servicios'}
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-600 font-light font-serif">
                        {sectionHeader?.subtitle || 'Descubre los servicios tecnológicos que ponemos a tu disposición'}
                    </p>
                </div>

                {/* Grid de servicios */}
                <div className={`grid gap-8 ${services.length === 1 ? 'max-w-md mx-auto' :
                    services.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto' :
                        services.length === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    }`}>
                    {services.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>
            </div>

            {/* Estilos para animaciones */}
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
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .shadow-soft {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
        }
      `}</style>
        </section>
    );
};

export default ServicesSection;
