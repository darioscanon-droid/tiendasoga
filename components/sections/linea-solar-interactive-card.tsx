'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sun,
  ShieldCheck,
  Users,
  Wrench,
  Maximize2,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  badge: string;
  description: string;
  icon: React.ElementType;
}

const SOLAR_HOTSPOTS: Hotspot[] = [
  {
    id: 'coordinador',
    x: 21,
    y: 44,
    title: 'Coordinación e Ingeniería Solar',
    badge: 'Planificación & Diseño',
    description:
      'Supervisión técnica en campo, análisis de radiación solar y revisión de planos para dimensionar sistemas fotovoltaicos a la medida.',
    icon: Users,
  },
  {
    id: 'paneles',
    x: 47,
    y: 35,
    title: 'Módulos Fotovoltaicos de Alta Eficiencia',
    badge: 'Generación Limpia',
    description:
      'Paneles solares monocristalinos con máxima captación energética y garantía de rendimiento para aplicaciones industriales, comerciales y rurales.',
    icon: Sun,
  },
  {
    id: 'cuadrilla',
    x: 68,
    y: 44,
    title: 'Instalación Certificada RETIE',
    badge: 'Montaje Especializado',
    description:
      'Cuadrilla técnica calificada en anclaje estructural, cableado solar y puesta en marcha bajo estándares de seguridad eléctrica.',
    icon: ShieldCheck,
  },
  {
    id: 'herramientas',
    x: 78,
    y: 78,
    title: 'Equipos de Medición y Herramental',
    badge: 'Calidad & Pruebas',
    description:
      'Instrumentación especializada para pruebas de voltaje, aislamiento, torque estructural y verificación integral del sistema.',
    icon: Wrench,
  },
];

export function LineaSolarInteractiveCard({
  imageSrc = '/images/linea-solar-consultoria.png',
}: {
  imageSrc?: string;
}) {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <>
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#0e271a] group">
        {/* Main Sharp Image */}
        <div className="relative aspect-[16/11] min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt="Consultoría e ingeniería en energía solar SOGA en campo"
            fill
            unoptimized
            priority
            quality={100}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] contrast-[1.04] saturate-[1.05]"
          />

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

          {/* Top-right zoom button */}
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            aria-label="Ampliar imagen"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all shadow-lg hover:scale-110"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Interactive Hotspots */}
          {SOLAR_HOTSPOTS.map((spot) => {
            const Icon = spot.icon;
            const isSelected = activeHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspot(isSelected ? null : spot)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={spot.title}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl border-2 ${
                  isSelected
                    ? 'bg-emerald-500 border-white scale-125 ring-4 ring-emerald-400/40'
                    : 'bg-brand-dark/85 hover:bg-emerald-500 border-emerald-400 hover:border-white hover:scale-110'
                }`}
              >
                <Icon className="w-4 h-4 text-white" />
                {!isSelected && (
                  <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
                )}
              </button>
            );
          })}

          {/* Bottom Interactive Info Bar */}
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 z-10">
            {activeHotspot ? (
              <div className="bg-black/80 backdrop-blur-md rounded-2xl p-4 border border-emerald-500/40 text-white shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                      <Sparkles className="w-3 h-3" />
                      {activeHotspot.badge}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {activeHotspot.title}
                    </h4>
                    <p className="text-xs text-gray-200 leading-relaxed">
                      {activeHotspot.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(null)}
                    className="p-1 rounded-full hover:bg-white/15 text-gray-300 hover:text-white transition-colors"
                    aria-label="Cerrar detalle"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-white">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/90 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    Línea Solar SOGA
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white mt-1.5 drop-shadow">
                    Consultoría, Diseño e Implementación Fotovoltaica
                  </h4>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#0e271a] rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
              aria-label="Cerrar vista ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={imageSrc}
                alt="Consultoría en Energía Solar SOGA - Vista Ampliada"
                fill
                unoptimized
                quality={100}
                className="object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 bg-black/60 text-white flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Consultoría en Energía Solar • Tienda SOGA</span>
              </div>
              <span className="text-xs text-gray-400">Haz clic fuera para cerrar</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
