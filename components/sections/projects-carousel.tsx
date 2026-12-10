'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Leaf, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';

interface ProjectSlide {
  id: number;
  image: string;
  title: string;
  tag: string;
  offsetY?: string; // staggered offset like reference
}

const PROJECTS_LIST: ProjectSlide[] = [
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

export function ProjectsCarouselSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Auto-scroll loop effect
  useEffect(() => {
    if (!isPlaying || isHovered) return;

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
  }, [isPlaying, isHovered]);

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
    <section className="py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Decorative top soft background gradient */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#142314]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header matching image */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            <span className="text-xs sm:text-sm font-extrabold text-emerald-700 uppercase tracking-widest">
              CASOS DE ÉXITO
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900 font-display tracking-tight leading-tight">
            Disfrute de nuestros increíbles proyectos recientemente finalizados
          </h2>

          {/* Controls Bar: Prev / Next / Pause */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-emerald-500/40 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center justify-center shadow-sm active:scale-95"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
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
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-emerald-500/40 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all flex items-center justify-center shadow-sm active:scale-95"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite/Dynamic Horizontal Carousel Slider */}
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
          {/* Double array to create a long seamless track */}
          {[...PROJECTS_LIST, ...PROJECTS_LIST].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className={`flex-none w-[200px] sm:w-[240px] md:w-[260px] ${item.offsetY} transition-all duration-500 transform hover:-translate-y-2 group`}
            >
              <div className="relative h-[290px] sm:h-[350px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-gray-50 group-hover:shadow-2xl group-hover:border-emerald-500/40 transition-all duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  quality={95}
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Dark gradient overlay on hover with project metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Bottom Card Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2.5 py-0.5 rounded-full mb-1.5 shadow-sm">
                    {item.tag}
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>

                {/* Sparkle badge top right */}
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
