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
  AlertTriangle,
  Lock,
  Layers,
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

const GABINETES_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '15%',
    left: '71%',
    label: 'Señalización Normativa SGA / NFPA',
    detail: 'Rótulos fotoluminiscentes de alta visibilidad para identificación inmediata de sustancias inflamables y corrosivas.',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '54%',
    left: '43%',
    label: 'Estantes y Bandeja Antiderrame',
    detail: 'Bandejas galvanizadas ajustables con sumidero hermético de contención para evitar fugas al suelo.',
    icon: <Layers className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '46%',
    left: '75%',
    label: 'Doble Pared con Aislamiento Térmico',
    detail: 'Acero calibre 18 con cámara de aire de 38 mm, cierre de tres puntos y ventilación con arrestallamas.',
    icon: <Flame className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 4,
    top: '86%',
    left: '28%',
    label: 'Línea Compacta y Bajo Mesón',
    detail: 'Modelos modulares de piso y bajo mostrador para laboratorios, talleres y puntos de uso diario.',
    icon: <Lock className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

export function GabinetesPresentationSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="gabinetes-presentation" className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Columna Izquierda: Imagen Ovalada Nítida e Interactiva (sin botón verde) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div
              onClick={() => setIsInspecting(!isInspecting)}
              className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/25 hover:-translate-y-1 bg-neutral-900"
              title="Haz clic para alternar ficha técnica interactiva"
            >
              <Image
                src="/images/gabinetes-presentation-hd.png"
                alt="Gabinete de Seguridad para Inflamables SOGA"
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
                  {GABINETES_HOTSPOTS.map((spot) => (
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
                      <span>Toca la imagen o los puntos para explorar protección</span>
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
                          Resistencia al Fuego
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        FM / OSHA / NFPA 30
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Almacenamiento certificado de líquidos inflamables, ácidos, pesticidas y químicos peligrosos con contención integrada y puesta a tierra.
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                        Especificaciones Certificadas:
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Doble pared en acero con cámara térmica de 38 mm</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Ventilaciones laterales con arrestallamas</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Bandeja antiderrame y pintura electrostática química</span>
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
                CONSULTORIA TIENDA SOGA
              </span>
            </div>

            {/* Título Principal + Frase Verde */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark font-display tracking-tight leading-tight">
                Gabinete De Seguridad Para Inflamables
              </h2>
              <h3 className="text-lg sm:text-xl font-bold text-[#1fb844] leading-snug">
                ”El escudo de tu industria: Gabinetes diseñados para lo inesperado.”
              </h3>
            </div>

            {/* Párrafo Narrativo Exacto */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal text-justify">
              <p>
                Los gabinetes de seguridad están diseñados para almacenar líquidos y gases inflamables, líquidos corrosivos, pesticidas y otros materiales peligrosos, cumpliendo así con los códigos de incendios y las normas de seguridad Industrial, además podrá usar los gabinetes con resistencia al fuego para evitar mayores daños en caso de incendio y proteger la empresa y las personas que trabajan en ella.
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
              <span>Protección Certificada SOGA</span>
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
              src="/images/gabinetes-presentation-hd.png"
              alt="Gabinete de Seguridad para Inflamables SOGA Ampliado"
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
