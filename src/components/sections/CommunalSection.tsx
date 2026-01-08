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

// 🔹 Función para calcular el estilo del contenedor según el aspect ratio
const getAspectRatioStyle = (aspectRatio: number | undefined, variant: string): React.CSSProperties => {
  const ratio = aspectRatio || (16 / 9);
  const isVertical = ratio < 0.8;
  const isSquare = ratio >= 0.8 && ratio <= 1.2;

  if (variant === 'list') {
    return {
      width: isVertical ? '120px' : isSquare ? '180px' : '280px',
      flexShrink: 0,
      height: '100%',
      maxHeight: isVertical ? '200px' : '160px',
      aspectRatio: `${ratio}`
    };
  }

  // Para grids y destacados
  return {
    aspectRatio: `${ratio}`,
    width: '100%',
    maxHeight: isVertical ? '520px' : isSquare ? '400px' : '350px'
  };
};

// 🔹 Componente para renderizar videos según la plataforma
const VideoEmbed: React.FC<{ post: CommunalPost }> = ({ post }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 🔹 Para TikTok, cargar el script de embed
    if (post.platform === 'tiktok' && containerRef.current) {
      const existingScript = document.querySelector('script[src*="tiktok.com/embed.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://www.tiktok.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
      } else {
        // Si el script ya existe, recargar los embeds
        // @ts-ignore
        if (window.tiktokEmbed) {
          // @ts-ignore
          window.tiktokEmbed.lib.render();
        }
      }
    }

    // 🔹 Para Instagram, cargar el script de embed
    if (post.platform === 'instagram' && containerRef.current) {
      const existingScript = document.querySelector('script[src*="instagram.com/embed.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = '//www.instagram.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
      } else {
        // @ts-ignore
        if (window.instgrm) {
          // @ts-ignore
          window.instgrm.Embeds.process();
        }
      }
    }
  }, [post.platform, post.url]);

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
          <div ref={containerRef} className="w-full h-full flex items-center justify-center overflow-hidden">
            <iframe
              src={`https://www.tiktok.com/embed/v2/${tiktokVideoId}?lang=es`}
              title={post.title}
              className="w-full h-full"
              style={{ border: 'none', minHeight: '500px' }}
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
        <div ref={containerRef} className="w-full h-full flex items-center justify-center overflow-auto bg-white">
          <iframe
            src={post.url}
            title={post.title}
            className="w-full h-full"
            style={{ border: 'none', minHeight: '400px' }}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            scrolling="no"
          />
        </div>
      );

    default:
      // Para otros videos (genérico)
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
  }

  // Fallback si no se puede parsear
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white text-sm">
      <span>Video no disponible</span>
    </div>
  );
};

const MediaCard: React.FC<MediaCardProps> = ({ post, variant = 'default' }) => {
  const aspectRatio = post.aspectRatio;
  const isVertical = aspectRatio && aspectRatio < 0.8;

  const containerClasses = {
    default: `group relative bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 overflow-hidden hover:shadow-blue-500/10 transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col border border-gray-100 ${getOrientationClass(aspectRatio)}`,
    featured: `group relative bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/60 overflow-hidden hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col border border-gray-100 ${getOrientationClass(aspectRatio)}`,
    list: 'group relative bg-white rounded-3xl shadow-xl shadow-gray-200/40 overflow-hidden hover:shadow-blue-500/10 transition-all duration-500 flex flex-row h-auto min-h-[14rem] border border-gray-50',
  };

  const contentClasses = {
    default: 'p-8 flex flex-col flex-grow',
    featured: 'p-10 flex flex-col flex-grow',
    list: 'p-8 flex flex-col flex-grow justify-center',
  };

  // 🔹 Ajustar aspect ratio para videos verticales (TikTok)
  const getVideoAspectRatio = (): number => {
    if (post.platform === 'tiktok') {
      return 9 / 16;
    }
    return aspectRatio || 16 / 9;
  };

  return (
    <div className={containerClasses[variant]}>
      {/* Contenedor Multimedia */}
      <div
        className="relative bg-gray-50 overflow-hidden shrink-0"
        style={getAspectRatioStyle(
          post.type === 'video' ? getVideoAspectRatio() : aspectRatio,
          variant
        )}
      >
        {post.type === 'image' ? (
          <img
            src={post.url}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-black">
            <VideoEmbed post={post} />
          </div>
        )}

        {/* Badge de fecha flotante */}
        <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl text-[10px] font-black text-gray-900 shadow-xl z-20 uppercase tracking-widest border border-white/50">
          {new Date(post.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
        </div>

        {/* Badge de plataforma */}
        {post.platform && (
          <div className="absolute bottom-5 right-5 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-2xl text-[10px] font-black text-white shadow-xl z-20 uppercase tracking-[0.2em] border border-white/10">
            {post.platform}
          </div>
        )}
      </div>

      {/* Contenido Textual */}
      <div className={contentClasses[variant]}>
        <div className="flex items-center gap-2 mb-4">
          <div className={`w-2 h-2 rounded-full ${post.type === 'video' ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}></div>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            {post.type === 'video' ? 'Contenido Multimedia' : 'Galería de Fotos'}
          </span>
        </div>

        <h3 className={`font-black text-gray-900 mb-4 leading-tight tracking-tight group-hover:text-blue-600 transition-colors ${variant === 'featured' ? 'text-2xl sm:text-3xl' : variant === 'list' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}>
          {post.title}
        </h3>

        <p className={`text-gray-500 font-medium leading-relaxed ${variant === 'list' ? 'text-sm line-clamp-2' : 'text-base line-clamp-3'}`}>
          {post.description}
        </p>

        <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?img=${i + (post.id.length % 50)}`} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
            Ver contenido →
          </span>
        </div>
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