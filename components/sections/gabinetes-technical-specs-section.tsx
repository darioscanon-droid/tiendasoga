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
  Droplets,
  Lock,
} from 'lucide-react';

interface Hotspot {
  id: number;
  top: string;
  left: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
}

const GABINETES_SPECS_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '36%',
    left: '56%',
    label: 'Gabinete Amarillo de Seguridad',
    detail: 'Almacenamiento de sustancias inflamables y equipos de respuesta rápida contra incendios.',
    icon: <Flame className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '68%',
    left: '34%',
    label: 'Gabinete Azul para Químicos',
    detail: 'Construcción en acero de alta resistencia con pintura termo resistente para ácidos y corrosivos.',
    icon: <Droplets className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '56%',
    left: '74%',
    label: 'Gabinete Rojo Combustibles',
    detail: 'Cierre hermético y ventilación con arrestallamas para reducir vapores nocivos en el ambiente.',
    icon: <Lock className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

interface SpecItem {
  boldTitle: string;
  description: string;
}

const GABINETES_SPEC_ITEMS: SpecItem[] = [
  {
    boldTitle: 'Material:',
    description: 'Acero de alta resistencia.',
  },
  {
    boldTitle: 'Acabado:',
    description: 'Pintura al horno termo resistente para mayor durabilidad y protección.',
  },
  {
    boldTitle: 'Colores Disponibles:',
    description: 'Amarillo, rojo y azul.',
  },
  {
    boldTitle: 'Personalización:',
    description: 'Fabricamos gabinetes a medida según las necesidades del cliente.',
  },
  {
    boldTitle: 'Durabilidad:',
    description: 'Construcción en acero y pintura termo resistente para enfrentar los entornos más exigentes',
  },
  {
    boldTitle: 'Protección de la Integridad Física:',
    description: 'Blindan al personal contra posibles explosiones o fugas de gases y líquidos tóxicos dentro de las áreas de trabajo.',
  },
  {
    boldTitle: 'Reducción de Vapores Tóxicos:',
    description: 'Muchos de estos gabinetes cuentan con sistemas de ventilación o cierres herméticos que minimizan la acumulación de vapores nocivos en el ambiente laboral.',
  },
  {
    boldTitle: 'Cumplimiento Normativo Estricto:',
    description: 'Permiten que tu empresa cumpla con los códigos de incendios y las normas internacionales de seguridad industrial',
  },
];

export function GabinetesTechnicalSpecsSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="gabinetes-especificaciones-tecnicas" className="py-16 sm:py-20 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Columna Izquierda: Fotografía Ovalada Nítida e Interactiva */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div
              onClick={() => setIsInspecting(!isInspecting)}
              className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/25 hover:-translate-y-1 bg-gray-100"
              title="Haz clic para alternar vista técnica"
            >
              <Image
                src="/images/gabinetes-specs-oval-hd.png"
                alt="Línea completa de Gabinetes de Seguridad Industrial SOGA"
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
                  {GABINETES_SPECS_HOTSPOTS.map((spot) => (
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
                      <span>Toca la imagen o los puntos para explorar detalles</span>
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
                          Ingeniería &amp; Fabricación
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        A Medida SOGA
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Acero estructural de alta resistencia con pintura termo resistente al horno y fabricación personalizada para laboratorios y plantas industriales.
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                        Ventajas Clave:
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Colores normativos: Amarillo, Rojo y Azul</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Reducción activa de vapores tóxicos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Cumplimiento estricto de códigos de incendio</span>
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

          {/* Columna Derecha: Especificaciones Técnicas */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Especificaciones Técnicas:
              </h2>
              <p className="text-base sm:text-lg font-bold text-[#1fb844] leading-snug">
                Ideales para laboratorios, plantas industriales, áreas de almacenamiento químico y cualquier lugar donde se manejen sustancias peligrosas. Los gabinetes cumplen con estándares internacionales, proporcionando tranquilidad y protección para los usuarios y su entorno.
              </p>
            </div>

            {/* Lista de 8 Especificaciones con Viñeta de Hoja Verde */}
            <div className="space-y-3.5 pt-1">
              {GABINETES_SPEC_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 leading-relaxed p-2 rounded-xl hover:bg-emerald-50/50 transition-colors"
                >
                  <span className="shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-emerald-600 fill-emerald-600" viewBox="0 0 24 24">
                      <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                    </svg>
                  </span>
                  <p>
                    <strong className="font-extrabold text-gray-900 pr-1">{item.boldTitle}</strong>
                    <span className="font-medium text-gray-600">{item.description}</span>
                  </p>
                </div>
              ))}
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
              <span>Especificación Gabinetes SOGA</span>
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
              src="/images/gabinetes-specs-oval-hd.png"
              alt="Gabinetes de Seguridad Industrial SOGA Ampliado"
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
