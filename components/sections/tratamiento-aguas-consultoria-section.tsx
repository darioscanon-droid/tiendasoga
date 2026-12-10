'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Maximize2,
  X,
  Sparkles,
  CheckCircle2,
  Droplets,
  Factory,
  Home,
  Sprout,
  Monitor,
  FlaskConical,
  HardHat,
  ShieldCheck,
  ArrowRight,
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

const AGUAS_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '52%',
    left: '40%',
    label: 'Monitor de Analítica Hídrica',
    detail: 'Monitoreo continuo de pH, turbidez, DQO, DBO5 y dosificación automatizada en planta.',
    icon: <Monitor className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '36%',
    left: '64%',
    label: 'Ingenieros Especialistas SOGA',
    detail: 'Equipo multidisciplinario en optimización de procesos fisicoquímicos, biológicos y cumplimiento de vertimientos.',
    icon: <HardHat className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '76%',
    left: '47%',
    label: 'Pruebas de Tratabilidad y Jarras',
    detail: 'Ensayos de laboratorio in-situ para prescribir la dosis exacta de coagulantes, floculantes y bioaditivos.',
    icon: <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

interface IncludedService {
  id: string;
  title: string;
  detail: string;
  icon: React.ReactNode;
}

const INCLUDED_SERVICES: IncludedService[] = [
  {
    id: 'potable',
    title: 'Agua Potable',
    detail: 'Optimización de PTAP, clarificación, filtración y desinfección bajo Resolución 2115 de 2007.',
    icon: <Sprout className="w-7 h-7 text-emerald-500 stroke-[2]" />,
  },
  {
    id: 'industrial',
    title: 'Agua Residual Industrial',
    detail: 'Estabilización fisicoquímica y biológica de PTARI para cumplimiento estricto de la Resolución 0631 de 2015.',
    icon: <Factory className="w-7 h-7 text-emerald-500 stroke-[2]" />,
  },
  {
    id: 'domestica',
    title: 'Agua Residual Domestica',
    detail: 'Mantenimiento biológico, reducción de olores y control de lodos en sistemas PTARD y pozos sépticos.',
    icon: <Home className="w-7 h-7 text-emerald-500 stroke-[2]" />,
  },
];

export function TratamientoAguasConsultoriaSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [activeService, setActiveService] = useState<IncludedService | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="tratamiento-aguas-consultoria" className="py-16 sm:py-20 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Columna Derecha: Narrativa + Servicios Incluidos */}
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display tracking-tight leading-tight">
                Consultoria Tratamiento de Aguas
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-justify">
                Convertimos el desafío de la normativa ambiental en una ventaja competitiva. Nuestro servicio de consultoría en tratamiento de aguas está diseñado para asegurar que sus vertimientos cumplan rigurosamente con la legislación vigente, protegiendo su operación de sanciones y al medio ambiente de contaminantes. A través de un análisis técnico detallado, implementamos programas químicos de{' '}
                <strong className="font-bold text-gray-900">
                  clarificación, desinfección y acondicionamiento
                </strong>{' '}
                que estabilizan sus sistemas de tratamiento.
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-[#1fb844] leading-snug pt-1">
                Consultoría especializada en la selección y optimización de productos para el tratamiento de aguas residuales y potables.
              </h3>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-justify">
                Nuestra consultoría se enfoca en el{' '}
                <strong className="font-bold text-gray-900">diagnóstico y optimización</strong>{' '}
                de sus procesos fisicoquímicos y biológicos. No nos limitamos a suministrar insumos; analizamos sus variables operativas para prescribir la combinación exacta de coagulantes, floculantes y aditivos biológicos. ¿El objetivo? Garantizar la calidad del vertimiento, reducir la generación de lodos y disminuir drásticamente sus costos operativos químicos.
              </p>
            </div>

            {/* Servicios Incluidos */}
            <div className="pt-2 space-y-4">
              <h4 className="text-2xl font-extrabold text-sky-400 font-display tracking-tight">
                Servicios incluidos
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {INCLUDED_SERVICES.map((item) => {
                  const isSelected = activeService?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveService(isSelected ? null : item)}
                      className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 text-left group border ${
                        isSelected
                          ? 'bg-emerald-50/90 border-emerald-400 shadow-md -translate-y-0.5'
                          : 'bg-white border-transparent hover:bg-emerald-50/50 hover:border-emerald-200'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-xl border-2 border-dashed border-emerald-500 bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                        {item.icon}
                      </div>
                      <span className="text-sm font-extrabold text-gray-900 leading-tight group-hover:text-emerald-700 transition-colors">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detalle interactivo al hacer clic en uno de los 3 servicios */}
              {activeService && (
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 text-xs sm:text-sm text-gray-700 flex items-start justify-between gap-3 animate-in fade-in duration-200">
                  <div className="flex items-start gap-2.5">
                    <Droplets className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold text-brand-dark">{activeService.title}:</strong>{' '}
                      <span>{activeService.detail}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="text-gray-400 hover:text-gray-700 shrink-0"
                    aria-label="Cerrar detalle"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Columna Izquierda: Imagen Nítida Interactiva */}
          <div className="lg:col-span-6 lg:order-1 relative">
            <div
              onClick={() => setIsInspecting(!isInspecting)}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[1200/630] w-full border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/20 hover:-translate-y-1 bg-slate-900"
              title="Haz clic para alternar vista técnica"
            >
              <Image
                src="/images/tratamiento-aguas-consultoria-hd.png"
                alt="Equipo de Consultoría en Tratamiento de Aguas SOGA"
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 620px"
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
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/55 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg group-hover:scale-110"
                aria-label="Ver en pantalla completa"
                title="Ampliar imagen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Hotspots Interactivos Flotantes */}
              {!isInspecting && (
                <>
                  {AGUAS_HOTSPOTS.map((spot) => (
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

                  <div className="absolute bottom-3.5 left-4 right-4 z-10 pointer-events-none">
                    <div className="bg-black/60 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-xl border border-white/20 text-center flex items-center justify-center gap-1.5 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Toca la imagen o los puntos para explorar la consultoría hídrica</span>
                    </div>
                  </div>
                </>
              )}

              {/* Capa de Inspección Interactiva Activa */}
              {isInspecting && (
                <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-6 flex flex-col justify-between text-white animate-in fade-in duration-300 z-20">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-white/20 pb-2.5">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <span className="text-xs sm:text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                          Optimización Química &amp; Biológica
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        Resolución 0631 / 2115
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Diagnóstico técnico de PTAP y PTAR para dosificación precisa de coagulantes, floculantes y aditivos biológicos, reduciendo lodos y costos químicos.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-gray-300 pt-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Clarificación y desinfección</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Reducción de lodos residuales</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Cumplimiento ante autoridades</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Ahorro en insumos químicos</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/20 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400">Toca para volver a la imagen</span>
                    <span className="text-[11px] font-bold text-emerald-400 hover:underline">Cerrar vista ✕</span>
                  </div>
                </div>
              )}
            </div>

            {/* Botón de acción debajo de la foto */}
            <div className="mt-6 flex justify-end">
              <a href="#contact">
                <Button variant="primary" size="md" className="gap-2 font-bold shadow-md bg-[#1fa33f] hover:bg-[#188332] text-white">
                  <span>Solicitar Diagnóstico Hídrico</span>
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
              <span>Control Técnico Hídrico</span>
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
            className="relative max-w-5xl w-full aspect-[1200/630] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/tratamiento-aguas-consultoria-hd.png"
              alt="Equipo de Consultoría en Tratamiento de Aguas SOGA Ampliado"
              fill
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
