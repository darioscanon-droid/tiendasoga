'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Leaf, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';

interface ProjectSlide {
  id: number;
  image: string;
  title: string;
  tag: string;
  offsetY?: string;
}

interface CasosExitoCardInput {
  title: string;
  tag?: string;
  image?: string;
}

interface CasosExitoConfig {
  enabled?: boolean;
  eyebrow?: string;
  heading?: string;
  cards?: CasosExitoCardInput[];
}

const DEFAULT_PROJECTS_LIST: ProjectSlide[] = [
  {
    id: 1,
    image: '/images/project-slide-1.png',
    title: 'Energía Solar Comercial e Industrial',
    tag: 'Energías Renovables',
    offsetY: 'mt-6 sm:mt-8',
  },
  {
    id: 2,
    image: '/images/project-slide-2.png',
    title: 'Instalación de Paneles Fotovoltaicos',
    tag: 'Eficiencia Energética',
    offsetY: 'mt-0',
  },
  {
    id: 3,
    image: '/images/project-slide-3.png',
    title: 'Sistemas Autónomos & Bancos de Baterías',
    tag: 'Almacenamiento',
    offsetY: 'mt-6 sm:mt-8',
  },
  {
    id: 4,
    image: '/images/project-slide-4.png',
    title: 'Implementación Integral SG-SST',
    tag: 'Seguridad Laboral',
    offsetY: 'mt-0',
  },
  {
    id: 5,
    image: '/images/project-slide-5.png',
    title: 'Tratamiento de Aguas y Control Químico',
    tag: 'Gestión Ambiental',
    offsetY: 'mt-6 sm:mt-8',
  },
  {
    id: 6,
    image: '/images/project-slide-6.png',
    title: 'Parques Eólicos y Generación Limpia',
    tag: 'Sostenibilidad',
    offsetY: 'mt-0',
  },
  {
    id: 7,
    image: '/images/banner-construccion-operarios.jpg',
    title: 'Interventoría & Obras Ambientales',
    tag: 'Ingeniería',
    offsetY: 'mt-6 sm:mt-8',
  },
  {
    id: 8,
    image: '/images/banner-sg-sst-implementacion.png',
    title: 'Capacitaciones & Salud Ocupacional',
    tag: 'SST Especializado',
    offsetY: 'mt-0',
  },
];

const ROUTE_ALIAS_MAP: Record<string, string> = {
  'lamparas-solares': 'lamparas-solares-alumbrado-publico',
  'paneles-solares': 'energia-solar-paneles-kits',
  'linea-solar': 'linea-solar',
  'kit-solar': 'kit-solar',
};

export function DynamicCasosExito() {
  const pathname = usePathname();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [config, setConfig] = useState<CasosExitoConfig | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_casos_exito');
        const map = (entry?.value || {}) as Record<string, CasosExitoConfig>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const aliasSlug = ROUTE_ALIAS_MAP[slug] || '';
        const found = map[pathname] || map[slug] || (aliasSlug ? map[aliasSlug] : undefined);
        if (found && found.enabled) {
          setConfig(found);
        } else {
          setConfig(null);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (!config?.enabled || !isPlaying || isHovered) return;
    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollContainerRef.current.scrollBy({ left: 240, behavior: 'smooth' });
        }
      }
    }, 2800);
    return () => clearInterval(interval);
  }, [config?.enabled, isPlaying, isHovered]);

  if (!config || !config.enabled) return null;

  const customSlides: ProjectSlide[] = Array.isArray(config.cards)
    ? config.cards
        .filter((c) => c && (c.title?.trim() || c.image?.trim()))
        .map((c, idx) => ({
          id: idx + 1,
          image: c.image?.trim() || DEFAULT_PROJECTS_LIST[idx % DEFAULT_PROJECTS_LIST.length].image,
          title: c.title?.trim() || 'Proyecto SOGA',
          tag: c.tag?.trim() || 'Caso de Éxito',
          offsetY: idx % 2 === 0 ? 'mt-6 sm:mt-8' : 'mt-0',
        }))
    : [];

  const baseSlides = customSlides.length > 0 ? customSlides : DEFAULT_PROJECTS_LIST;
  const trackSlides = baseSlides.length >= 4 ? [...baseSlides, ...baseSlides] : [...baseSlides, ...baseSlides, ...baseSlides];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#142314]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            <span className="text-xs sm:text-sm font-extrabold text-emerald-700 uppercase tracking-widest">
              {config.eyebrow || 'CASOS DE ÉXITO'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900 font-display tracking-tight leading-tight">
            {config.heading || 'Disfrute de nuestros increíbles proyectos recientemente finalizados'}
          </h2>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-emerald-500/40 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center justify-center shadow-sm active:scale-95"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3 py-1.5 rounded-full text-xs font-bold border border-emerald-500/30 text-emerald-700 hover:bg-emerald-50 transition-colors flex items-center gap-1.5"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-emerald-600" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-emerald-600" />
                  <span>Reproducir</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-emerald-500/40 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center justify-center shadow-sm active:scale-95"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="w-full relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none px-4 sm:px-8 py-6 scroll-smooth cursor-grab active:cursor-grabbing items-start"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trackSlides.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className={`flex-none w-[200px] sm:w-[240px] md:w-[260px] ${item.offsetY} transition-all duration-500 transform hover:-translate-y-2 group`}
            >
              <div className="relative h-[290px] sm:h-[350px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-gray-50 group-hover:shadow-2xl group-hover:border-emerald-500/40 transition-all duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2.5 py-0.5 rounded-full mb-1.5 shadow-sm">
                    {item.tag}
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm text-emerald-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
                  <Sparkles className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
