'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Maximize2,
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FlaskConical,
  Tablet,
  Database,
  ChevronRight,
} from 'lucide-react';

interface Hotspot {
  id: number;
  top: string;
  left: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
}

const BENEFICIOS_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '62%',
    left: '51%',
    label: 'Dosificación Biotecnológica',
    detail: 'Ensayos de laboratorio con pipeta para dosificación exacta de bioaditivos y coagulantes en muestra real.',
    icon: <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '68%',
    left: '70%',
    label: 'Analítica Digital de Planta',
    detail: 'Evaluación en tablet de curvas de DBO, DQO, sólidos suspendidos y eficiencia de remoción.',
    icon: <Tablet className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '34%',
    left: '33%',
    label: 'Unidades de Filtración SOGA',
    detail: 'Sistemas de filtración y lechos bacterianos optimizados para prolongar la vida útil de los equipos.',
    icon: <Database className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

interface BenefitPoint {
  id: number;
  title: string;
  detail: string;
}

const AGUAS_BENEFITS: BenefitPoint[] = [
  {
    id: 1,
    title: 'Reducción de Costos',
    detail: 'Disminución significativa en consumo de químicos, volumen de lodos generados y costos de disposición final.',
  },
  {
    id: 2,
    title: 'Biotecnología',
    detail: 'Consorcios microbianos especializados que degradan carga orgánica, grasas y compuestos complejos de forma natural.',
  },
  {
    id: 3,
    title: 'Diagnóstico Científico y Soluciones a Medida',
    detail: 'Caracterización fisicoquímica y pruebas de jarras específicas para las variables reales de su efluente.',
  },
  {
    id: 4,
    title: 'Eliminación de Olores Ofensivos',
    detail: 'Control biológico inmediato de gases sulfurosos y compuestos volátiles en pozos, trampas de grasa y PTAR.',
  },
  {
    id: 5,
    title: 'Sostenibilidad y Optimización de Procesos',
    detail: 'Vertimientos 100% conformes con la normativa ambiental y posibilidad de recirculación hídrica en planta.',
  },
  {
    id: 6,
    title: 'Maximización de la Vida Útil de la Infraestructura',
    detail: 'Prevención de incrustaciones, corrosión y taponamientos en tuberías, bombas y reactores biológicos.',
  },
];

export function TratamientoAguasBeneficiosSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [activeBenefitId, setActiveBenefitId] = useState<number | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="tratamiento-aguas-beneficios" className="py-16 sm:py-20 bg-brand-cream/40 relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Columna Izquierda: Imagen Ovalada Ultra Nítida e Interactiva */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div
              onClick={() => setIsInspecting(!isInspecting)}
              className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/25 hover:-translate-y-1 bg-white"
              title="Haz clic para alternar vista técnica"
            >
              <Image
                src="/images/tratamiento-aguas-beneficios-hd.png"
                alt="Equipo SOGA realizando pruebas de laboratorio en planta de tratamiento de aguas"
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
                  {BENEFICIOS_HOTSPOTS.map((spot) => (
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
                    <div className="bg-black/60 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-xl border border-white/20 text-center flex items-center justify-center gap-1.5 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Toca la imagen o los puntos para explorar beneficios</span>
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
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                          Ingeniería Hídrica SOGA
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        Laboratorio In-Situ
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Acompañamiento científico directo en planta para calibrar su sistema de tratamiento con resultados verificables desde la primera semana.
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                        Impacto Operativo Medible:
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Optimización de coagulantes y biotecnología</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Control inmediato de olores y lodos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Protección de equipos e infraestructura</span>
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

          {/* Columna Derecha: Nuestros Beneficios Interactivos */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Nuestros beneficios
              </h2>
              <p className="text-lg sm:text-xl font-bold text-[#1fb844] leading-snug">
                Optimizamos su planta de tratamiento con los productos y la asesoría técnica correcta.
              </p>
            </div>

            {/* Lista de 6 Beneficios Interactivos con Hojas Verdes */}
            <div className="space-y-3 pt-1">
              {AGUAS_BENEFITS.map((item) => {
                const isOpen = activeBenefitId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveBenefitId(isOpen ? null : item.id)}
                    className={`rounded-2xl p-3.5 sm:px-4 transition-all duration-300 cursor-pointer border ${
                      isOpen
                        ? 'bg-white border-emerald-400 shadow-md -translate-y-0.5'
                        : 'bg-transparent border-transparent hover:bg-white/80 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="shrink-0">
                          <svg className="w-4 h-4 text-emerald-600 fill-emerald-600" viewBox="0 0 24 24">
                            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                          </svg>
                        </span>
                        <span className="text-sm sm:text-base font-bold text-gray-800 leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-emerald-600 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </div>

                    {isOpen && (
                      <p className="mt-2 pl-7 text-xs sm:text-sm text-gray-600 leading-relaxed animate-in fade-in duration-200">
                        {item.detail}
                      </p>
                    )}
                  </div>
                );
              })}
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
              <span>Beneficio Técnico en Planta</span>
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
              src="/images/tratamiento-aguas-beneficios-hd.png"
              alt="Equipo SOGA Tratamiento de Aguas Ampliado"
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
