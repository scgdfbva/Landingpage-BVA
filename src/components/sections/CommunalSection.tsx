import React, { useEffect, useRef } from 'react';
import { useSiteConfig } from '../../context/SiteConfigContext';
import { CommunalPost, CommunalDisplayFormat } from '../../types';

// 🎯 Propósito técnico: Renderizar tarjetas individuales de contenido multimedia.
// 🧩 Motivo del diseño: Principio SRP. Separa la lógica de renderizado de cada tipo de medio.

interface MediaCardProps {
  post: CommunalPost;
  variant?: 'default' | 'featured' | 'list';
}

// 🔹 Función para obtener clases de orientación
const getOrientationClass = (aspectRatio: number | undefined): string => {
  if (!aspectRatio) return '';
  if (aspectRatio < 0.8) return 'orientation-vertical';
  if (aspectRatio > 1.2) return 'orientation-horizontal';
  return 'orientation-square';
};

// 🔹 Componente para renderizar videos según la plataforma
const VideoEmbed: React.FC<{ post: CommunalPost }> = ({ post }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Helper para detectar Reels/Shorts por URL
  const isVerticalUrl = (url: string) => {
    return url.includes('reel') || url.includes('tiktok') || url.includes('shorts');
  };

  const isVertical = isVerticalUrl(post.url) || post.platform === 'tiktok' || post.platform === 'instagram';

  // 🔹 Renderizado específico por plataforma
  switch (post.platform) {
    case 'youtube':
      return (
        <iframe
          src={post.url}
          title={post.title}
          className="w-full h-full"
          style={{ border: 'none' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );

    case 'tiktok':
      // Extraer el video ID de la URL de TikTok
      const tiktokMatch = post.url.match(/embed\/v2\/(\d+)/) || post.url.match(/video\/(\d+)/);
      const tiktokVideoId = tiktokMatch ? tiktokMatch[1] : null;

      if (tiktokVideoId) {
        return (
          <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-black">
            <iframe
              src={`https://www.tiktok.com/embed/v2/${tiktokVideoId}?lang=es`}
              title={post.title}
              className="w-full h-full"
              style={{ border: 'none', maxWidth: '325px' }} // 🔹 Limitar ancho para mantener formato original
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              scrolling="no"
            />
          </div>
        );
      }
      break;

    case 'instagram':
      return (
        <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-black overflow-hidden">
          <iframe
            src={post.url}
            title={post.title}
            className="w-full h-full"
            style={{ border: 'none', maxWidth: '350px' }} // 🔹 Limitar ancho para Reels
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            scrolling="no"
          />
        </div>
      );

    default:
      // Para otros videos (genérico)
      return (
        <div className={`w-full h-full ${isVertical ? 'flex items-center justify-center bg-black' : ''}`}>
          <iframe
            src={post.url}
            title={post.title}
            className={isVertical ? "h-full w-auto aspect-[9/16]" : "w-full h-full"}
            style={{ border: 'none' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      );
  }

  // Fallback si no se puede parsear
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white text-sm">
      <span>Video no disponible</span>
    </div>
  );
};

const MediaCard: React.FC<MediaCardProps> = ({ post, variant = 'default' }) => {
  const isList = variant === 'list';

  // 🔹 Detectar si es video vertical (TikTok, Reels, Shorts)
  const isVerticalVideo =
    post.platform === 'tiktok' ||
    post.platform === 'instagram' ||
    (post.type === 'video' && (post.url.includes('shorts') || post.url.includes('reel')));

  // Configuración base del contenedor según variante
  const containerBaseClasses = "group relative bg-white overflow-hidden transition-all duration-500 transform hover:-translate-y-1 border border-gray-100";

  const containerClasses = {
    default: `${containerBaseClasses} rounded-[2rem] shadow-2xl shadow-gray-200/50 hover:shadow-blue-500/10 h-full flex flex-col`,
    featured: `${containerBaseClasses} rounded-[2.5rem] shadow-2xl shadow-gray-200/60 hover:shadow-blue-500/20 h-full flex flex-col`,
    list: `${containerBaseClasses} rounded-3xl shadow-xl shadow-gray-200/40 hover:shadow-blue-500/10 flex flex-row h-full min-h-[140px]`, // Altura mínima para listas
  };

  const contentClasses = {
    default: 'p-6 sm:p-8 flex flex-col flex-grow',
    featured: 'p-8 sm:p-10 flex flex-col flex-grow',
    list: 'p-4 sm:p-6 flex flex-col flex-grow justify-center w-2/3', // Ajuste ancho texto en lista
  };

  return (
    <div className={containerClasses[variant]}>
      {/* Contenedor Multimedia */}
      <div
        className={`
          relative bg-gray-900 overflow-hidden shrink-0 flex items-center justify-center
          ${isList ? 'w-1/3 min-w-[120px]' : 'w-full'}
          ${!isList && isVerticalVideo ? 'aspect-[9/16]' : ''} 
          ${!isList && !isVerticalVideo ? 'aspect-video' : ''}
          ${isList ? 'h-full aspect-square sm:aspect-video' : ''} 
        `}
      >
        {post.type === 'image' ? (
          <img
            src={post.url}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center">
            {/* El video ocupa el 100% pero el componente VideoEmbed gestiona el max-width interno para verticales */}
            <VideoEmbed post={post} />
          </div>
        )}

        {/* Badge de fecha (Solo visible en default/featured para no saturar list) */}
        {!isList && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-[9px] font-black text-gray-900 shadow-lg z-20 uppercase tracking-widest border border-white/50">
            {new Date(post.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
          </div>
        )}

        {/* Badge de plataforma */}
        {!isList && post.platform && (
          <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-[9px] font-black text-white shadow-lg z-20 uppercase tracking-[0.2em] border border-white/10">
            {post.platform}
          </div>
        )}
      </div>

      {/* Contenido Textual */}
      <div className={contentClasses[variant]}>
        {!isList && (
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-1.5 h-1.5 rounded-full ${post.type === 'video' ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}></div>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest truncate">
              {post.type === 'video' ? 'Multimedia' : 'Galería'}
            </span>
          </div>
        )}

        <h3 className={`font-black text-gray-900 mb-2 leading-tight tracking-tight group-hover:text-blue-600 transition-colors ${variant === 'featured' ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'}`}>
          {post.title}
        </h3>

        <p className={`text-gray-500 font-medium leading-relaxed ${isList ? 'text-xs line-clamp-2' : 'text-sm line-clamp-3'}`}>
          {post.description}
        </p>

        {!isList && (
          <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
            <div className="flex -space-x-1.5">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full bg-gray-100 border border-white flex items-center justify-center text-[8px] font-bold text-gray-400 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + (post.id.length % 50)}`} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
              Ver más →
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// 🔹 Componente para el layout "Destacados" (featured)
const FeaturedLayout: React.FC<{ posts: CommunalPost[] }> = ({ posts }) => {
  if (posts.length === 0) return null;

  const [featuredPost, ...restPosts] = posts;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="lg:row-span-2">
        <MediaCard post={featuredPost} variant="featured" />
      </div>
      <div className="grid grid-cols-1 gap-6">
        {restPosts.slice(0, 4).map((post) => (
          <MediaCard key={post.id} post={post} variant="list" />
        ))}
      </div>
    </div>
  );
};

const CommunalSection: React.FC = () => {
  const { config } = useSiteConfig();
  const posts = config.communalPosts || [];
  const displayFormat = config.sectionHeaders.communal?.displayFormat || 'grid3';

  if (posts.length === 0) return null;

  const getGridClasses = (format: CommunalDisplayFormat): string => {
    switch (format) {
      case 'grid3':
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';
      case 'grid2':
        return 'grid grid-cols-1 md:grid-cols-2 gap-8';
      case 'list':
        return 'grid grid-cols-1 gap-6 max-w-4xl mx-auto';
      case 'featured':
        return '';
      default:
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';
    }
  };

  return (
    <section id="asistencia" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute -left-20 top-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute -right-20 bottom-20 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-2 block">
            Compromiso Social
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {config.sectionHeaders.communal.title}
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 font-light font-serif">
            {config.sectionHeaders.communal.subtitle}
          </p>
        </div>

        {displayFormat === 'featured' ? (
          <FeaturedLayout posts={posts} />
        ) : (
          <div className={getGridClasses(displayFormat)}>
            {posts.map((post) => (
              <MediaCard
                key={post.id}
                post={post}
                variant={displayFormat === 'list' ? 'list' : 'default'}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CommunalSection;