'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Maximize2,
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Flame,
  Zap,
  HardHat,
  ArrowRight,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Hotspot {
  id: number;
  top: string;
  left: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
}

const FULTON_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '57%',
    left: '49%',
    label: 'Certificación Ex / ATEX',
    detail: 'Seguridad intrínseca certificada (Clase I, II, III Div 1, ATEX e IECEx) que evita chispas o ignición en atmósferas explosivas.',
    icon: <Flame className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '39%',
    left: '74%',
    label: 'Cuerpo Robusto FULTON',
    detail: 'Carcasa ergonómica de polímero antiestático de alto impacto, resistente a químicos, caídas y sumergible IP67.',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '67%',
    left: '26%',
    label: 'Haz de Alta Penetración',
    detail: 'Óptica colimada de largo alcance diseñada para atravesar humo, polvo en suspensión y neblina industrial.',
    icon: <Zap className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 4,
    top: '23%',
    left: '46%',
    label: 'Operación en Zonas Clasificadas',
    detail: 'Ideal para minería subterránea, refinerías, plantas petroquímicas, tanques y espacios confinados.',
    icon: <HardHat className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

export function FultonPresentationSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="fulton-presentation" className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Columna Izquierda: Imagen Ovalada Nítida e Interactiva (sin cuadro verde) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div
              onClick={() => setIsInspecting(!isInspecting)}
              className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/25 hover:-translate-y-1 bg-neutral-900"
              title="Haz clic para alternar ficha técnica interactiva"
            >
              <Image
                src="/images/fulton-presentation-hd.png"
                alt="Linterna Anti-Explosiva Fulton en operación industrial"
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 460px"
                className={`object-cover object-center transition-all duration-700 ease-out ${
                  isInspecting ? 'scale-105 blur-[2px]' : 'group-hover:scale-105'
                }`}
              />

              {/* Botón de Pantalla Completa / Zoom */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
                className="absolute top-6 right-10 z-20 w-9 h-9 rounded-full bg-black/55 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg group-hover:scale-110"
                aria-label="Ver en pantalla completa"
                title="Ampliar imagen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Hotspots Interactivos Flotantes */}
              {!isInspecting && (
                <>
                  {FULTON_HOTSPOTS.map((spot) => (
                    <div
                      key={spot.id}
                      style={{ top: spot.top, left: spot.left }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspot(spot);
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group/spot cursor-pointer"
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-7 w-7 bg-emerald-500/90 border-2 border-white shadow-lg text-white items-center justify-center hover:scale-125 transition-transform duration-300">
                          {spot.icon}
                        </span>
                      </span>

                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/spot:flex items-center px-2.5 py-1 text-[11px] font-bold text-white bg-black/85 backdrop-blur-sm rounded-lg whitespace-nowrap shadow-xl border border-white/20">
                        {spot.label}
                      </span>
                    </div>
                  ))}

                  <div className="absolute bottom-8 left-8 right-8 z-10 pointer-events-none">
                    <div className="bg-black/65 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-xl border border-white/20 text-center flex items-center justify-center gap-1.5 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Toca la imagen o los puntos para explorar especificaciones</span>
                    </div>
                  </div>
                </>
              )}

              {/* Capa de Inspección Interactiva Activa */}
              {isInspecting && (
                <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-8 flex flex-col justify-between text-white animate-in fade-in duration-300 z-20">
                  <div className="space-y-3 pt-8">
                    <div className="flex items-center justify-between border-b border-white/20 pb-3">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                          Seguridad Intrínseca
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        ATEX / HazLoc
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Iluminación profesional diseñada para operar sin riesgo de ignición en áreas clasificadas con gases, vapores o polvos combustibles.
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                        Estándares Verificados:
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Certificación Clase I, II, III Div 1 &amp; IECEx</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Protección IP67 sumergible y anti-impactos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Válvula de liberación de hidrógeno y cuerpo antiestático</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/20 flex items-center justify-between pb-8">
                    <span className="text-[10px] text-gray-400">Toca para volver a la imagen</span>
                    <span className="text-[11px] font-bold text-emerald-400 hover:underline">Cerrar vista ✕</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Columna Derecha: Logo SOGA By Electromanfer + Narrativa Exacta */}
          <div className="lg:col-span-6 space-y-6">
            {/* Logo SOGA By Electromanfer */}
            <div className="space-y-2">
              <div className="relative w-64 sm:w-72 h-24 sm:h-28">
                <Image
                  src="/images/soga-electromanfer-logo.png"
                  alt="SOGA By Electromanfer"
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
              <span className="text-gray-500 font-bold uppercase tracking-widest text-xs block pt-1">
                TIENDA SOGA
              </span>
            </div>

            {/* Título Principal + Subtítulo Verde */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark font-display tracking-tight leading-tight">
                Linterna Anti-Explosiva Fulton
              </h2>
              <h3 className="text-lg sm:text-xl font-bold text-emerald-500 leading-snug">
                Linterna Anti-Explosiva Fulton
              </h3>
            </div>

            {/* Párrafo Narrativo Exacto */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal text-justify">
              <p>
                En entornos donde un solo milisegundo y una chispa accidental pueden marcar la diferencia entre la operatividad y la catástrofe, la Linterna Anti-Explosiva Fulton se posiciona como el estándar de oro en iluminación industrial. Diseñada específicamente para profesionales que desafían la oscuridad en atmósferas inflamables, esta linterna combina ingeniería de precisión con una resistencia inquebrantable. Ya sea en la profundidad de una mina, en el corazón de una refinería o en el manejo de químicos críticos, Fulton no solo ilumina el camino: garantiza la integridad de su equipo humano y sus instalaciones.
              </p>
            </div>

            {/* Botón de Acción */}
            <div className="pt-2">
              <a href="#contact">
                <Button variant="primary" size="lg" className="gap-2 font-bold shadow-md hover:shadow-lg bg-[#1fa33f] hover:bg-[#188332] text-white">
                  <span>Solicitar Cotización</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Modal Popup para Hotspot Activo */}
      {activeHotspot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveHotspot(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 relative space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveHotspot(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase">
              {activeHotspot.icon}
              <span>Especificación Fulton Ex</span>
            </div>
            <h4 className="text-lg font-black text-brand-dark font-display leading-tight">
              {activeHotspot.label}
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              {activeHotspot.detail}
            </p>
          </div>
        </div>
      )}

      {/* Modal Lightbox de Pantalla Completa */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-emerald-400 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-2xl w-full aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white/30"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/fulton-presentation-hd.png"
              alt="Linterna Anti-Explosiva Fulton Ampliada"
              fill
              quality={100}
              className="object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
