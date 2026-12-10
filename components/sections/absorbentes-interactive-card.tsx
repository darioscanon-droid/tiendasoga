'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Droplets,
  ShieldCheck,
  Sparkles,
  Leaf,
  Headphones,
  Users,
  Maximize2,
  X,
  CheckCircle2,
  Award,
  Info,
} from 'lucide-react';

interface Hotspot {
  id: number;
  top: string;
  left: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: React.ReactNode;
}

const ABSORBENTES_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '19%',
    left: '81%',
    title: 'Paños y Rollos Absorbentes',
    subtitle: 'Hidrocarburos y Aceites',
    detail: 'Fibras de polipropileno de alta tecnología que repelen el agua y absorben selectivamente aceites y combustibles.',
    icon: <Droplets className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '38%',
    left: '81%',
    title: 'Cordones y Barreras',
    subtitle: 'Contención Perimetral',
    detail: 'Elementos flexibles diseñados para rodear y confinar derrames, evitando su dispersión hacia drenajes o maquinaria.',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '57%',
    left: '81%',
    title: 'Material Particulado',
    subtitle: 'Granulado Mineral de Alto Rendimiento',
    detail: 'Compuesto granular absorbente e ignífugo para pisos industriales y contención de derrames densos.',
    icon: <Sparkles className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 4,
    top: '75%',
    left: '81%',
    title: 'Disposición Segura',
    subtitle: 'Bolsas de Residuo Peligroso',
    detail: 'Bolsas amarillas de alto calibre y resistencia química para gestión y disposición final conforme a normativa ambiental.',
    icon: <Leaf className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 5,
    top: '91%',
    left: '81%',
    title: 'Asesoría SOGA',
    subtitle: 'Atención Técnica Especializada',
    detail: 'Acompañamiento profesional para seleccionar los absorbentes y kits adecuados según el tipo de líquido y riesgo operacional.',
    icon: <Headphones className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 6,
    top: '68%',
    left: '32%',
    title: 'Respuesta Operativa',
    subtitle: 'Técnico en Control de Emergencias',
    detail: 'Aplicación segura con guantes de protección química, delimitando y absorbiendo el fluido de forma inmediata.',
    icon: <Users className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

export function AbsorbentesInteractiveCard() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <div className="relative w-full max-w-2xl lg:max-w-none mx-auto">
      {/* Tarjeta Principal Interactiva */}
      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[698/471] border-4 border-white group select-none transition-all duration-300 hover:shadow-emerald-900/20 bg-neutral-900"
      >
        <Image
          src="/images/absorbentes-tienda-soga.png"
          alt="Soluciones y Productos Absorbentes Certificados TIENDA SOGA"
          fill
          unoptimized
          priority
          quality={100}
          sizes="(max-width: 1024px) 100vw, 750px"
          className={`object-cover object-center transition-all duration-700 ease-out contrast-[1.03] saturate-[1.04] ${
            isInspecting ? 'scale-105 blur-[2px]' : 'group-hover:scale-[1.02]'
          }`}
        />

        {/* Botón Flotante Pantalla Completa / Zoom */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(true);
          }}
          className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg hover:scale-110 border border-white/20"
          aria-label="Ver imagen ampliada"
          title="Ampliar imagen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Badge Flotante Superior Derecho */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-black/65 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-bold tracking-wide uppercase text-white">
            Absorbentes Certificados
          </span>
        </div>

        {/* Puntos Interactivos (Hotspots) */}
        {!isInspecting &&
          ABSORBENTES_HOTSPOTS.map((spot) => (
            <div
              key={spot.id}
              style={{ top: spot.top, left: spot.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group/spot"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(activeHotspot?.id === spot.id ? null : spot);
                }}
                className="relative flex h-8 w-8 items-center justify-center cursor-pointer focus:outline-none"
                aria-label={spot.title}
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-7 w-7 bg-emerald-600/90 hover:bg-emerald-500 border-2 border-white shadow-lg text-white items-center justify-center transition-transform duration-300 hover:scale-125">
                  {spot.icon}
                </span>
              </button>

              {/* Tooltip en Hover */}
              <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 hidden group-hover/spot:flex flex-col p-2.5 text-xs text-white bg-black/90 backdrop-blur-md rounded-xl shadow-2xl border border-white/20 w-56 pointer-events-none z-30 transition-all">
                <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">
                  {spot.subtitle}
                </span>
                <span className="font-bold text-white text-xs mt-0.5">
                  {spot.title}
                </span>
                <span className="text-[11px] text-gray-300 mt-1 leading-snug">
                  {spot.detail}
                </span>
              </div>
            </div>
          ))}

        {/* Indicador inferior de interacción */}
        {!isInspecting && (
          <div className="absolute bottom-3 left-3 right-3 z-10 pointer-events-none flex justify-between items-center">
            <div className="bg-black/60 backdrop-blur-md text-white text-[10px] font-medium py-1 px-3 rounded-full border border-white/20 flex items-center gap-1.5 shadow">
              <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span>Toca los puntos para explorar características</span>
            </div>
            <button
              type="button"
              onClick={() => setIsInspecting(true)}
              className="pointer-events-auto bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-bold py-1 px-3 rounded-full shadow transition-all flex items-center gap-1"
            >
              <Info className="w-3 h-3" />
              <span>Ficha Técnica</span>
            </button>
          </div>
        )}

        {/* Modal Popover de Hotspot Activo (Móvil / Clic directo) */}
        {activeHotspot && !isInspecting && (
          <div
            className="absolute inset-x-4 bottom-4 z-30 p-4 rounded-2xl bg-black/95 backdrop-blur-md text-white border border-emerald-500/40 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider">
                  {activeHotspot.subtitle}
                </span>
                <h5 className="text-sm font-bold text-white">
                  {activeHotspot.title}
                </h5>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-gray-200 mt-2 leading-relaxed">
              {activeHotspot.detail}
            </p>
          </div>
        )}

        {/* Capa de Inspección Técnica Interactiva */}
        {isInspecting && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md p-6 flex flex-col justify-between text-white animate-in fade-in duration-300 z-30">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs sm:text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                    Línea Absorbente Industrial SOGA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInspecting(false)}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-200 pt-1">
                <div className="flex items-start gap-2 bg-white/5 p-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Paños & Rollos:</strong> Gran retención de hidrocarburos, aceites y combustibles.</span>
                </div>
                <div className="flex items-start gap-2 bg-white/5 p-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Cordones & Barreras:</strong> Confinamiento rápido perimetral y protección de desagües.</span>
                </div>
                <div className="flex items-start gap-2 bg-white/5 p-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Particulado Mineral:</strong> Absorción rápida en suelos y superficies porosas.</span>
                </div>
                <div className="flex items-start gap-2 bg-white/5 p-2 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Disposición Certificada:</strong> Bolsas y contenedores con rotulado normativo.</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/20 flex items-center justify-between">
              <span className="text-[10px] text-gray-400">Cumplimiento normativo ambiental Decreto 1076</span>
              <button
                type="button"
                onClick={() => setIsInspecting(false)}
                className="text-xs font-bold text-emerald-400 hover:underline"
              >
                Volver a la imagen ✕
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox / Zoom Modal a Pantalla Completa */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Cerrar vista completa"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative w-full max-w-5xl aspect-[698/471] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/absorbentes-tienda-soga.png"
              alt="Soluciones y Productos Absorbentes Certificados TIENDA SOGA - Vista Ampliada"
              fill
              unoptimized
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
