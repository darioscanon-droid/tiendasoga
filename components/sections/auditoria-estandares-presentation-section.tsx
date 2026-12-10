'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Leaf, ArrowRight, ShieldCheck, CheckCircle2, Maximize2, X, Sparkles, FileSearch, HardHat, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AUDITORIA_ESTANDARES_SPECS = [
  'Verificación según Resolución 0312 de 2019',
  'Evaluación de Estándares según Nivel de Riesgo',
  'Diagnóstico Exhaustivo de Conformidad Legal',
  'Matriz de Identificación de No Conformidades',
  'Estructuración del Plan de Mejoramiento Anual',
  'Análisis de Indicadores de Severidad y Frecuencia',
  'Preparación Técnica para Inspecciones Oficiales',
  'Dictamen Pericial con Respaldo de Especialistas',
];

interface Hotspot {
  id: number;
  top: string;
  left: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '34%',
    left: '58%',
    label: 'EPP & Casco Certificado',
    detail: 'Inspección de elementos de protección personal bajo estándares ANSI / OSHA.',
    icon: <HardHat className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '73%',
    left: '50%',
    label: 'Tablet & Reporte Digital',
    detail: 'Levantamiento in situ de evidencias y registro en tiempo real de no conformidades.',
    icon: <Tablet className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '43%',
    left: '26%',
    label: 'Supervisión en Campo',
    detail: 'Auditoría en frentes de trabajo y verificación de protocolos de alto riesgo.',
    icon: <FileSearch className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

export function AuditoriaEstandaresPresentationSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="auditoria-estandares-presentation" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Imagen Interactiva con Hotspots y Vista de Inspección */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              {/* Tarjeta Principal Interactiva */}
              <div
                onClick={() => setIsInspecting(!isInspecting)}
                className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/20 hover:-translate-y-1"
                title="Haz clic para alternar vista interactiva"
              >
                {/* Imagen Fotográfica HD */}
                <Image
                  src="/images/auditoria-estandares-presentation-clean-hd.png"
                  alt="Auditoría de Estándares Mínimos del SG-SST SOGA"
                  fill
                  priority
                  quality={100}
                  className={`object-cover object-center transition-all duration-700 ease-out ${
                    isInspecting ? 'scale-105 blur-[2px]' : 'group-hover:scale-105'
                  }`}
                />

                {/* Botón de Zoom / Lightbox en la esquina superior derecha */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLightboxOpen(true);
                  }}
                  className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg group-hover:scale-110"
                  aria-label="Ver en pantalla completa"
                  title="Ampliar imagen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Hotspots interactivos flotantes (visibles en modo normal) */}
                {!isInspecting && (
                  <>
                    {HOTSPOTS.map((hotspot) => {
                      const isOpen = activeHotspot?.id === hotspot.id;
                      return (
                        <div
                          key={hotspot.id}
                          style={{ top: hotspot.top, left: hotspot.left }}
                          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveHotspot(isOpen ? null : hotspot);
                          }}
                          onMouseEnter={() => setActiveHotspot(hotspot)}
                          onMouseLeave={() => setActiveHotspot(null)}
                        >
                          {/* Pulsing Dot */}
                          <div className="relative flex items-center justify-center">
                            <span className="absolute animate-ping w-7 h-7 rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative w-5 h-5 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center shadow-lg transition-transform hover:scale-125">
                              <span className="w-2 h-2 rounded-full bg-white" />
                            </span>
                          </div>

                          {/* Tooltip flotante */}
                          {isOpen && (
                            <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-48 sm:w-56 bg-brand-dark/95 backdrop-blur-md text-white p-3 rounded-xl shadow-2xl border border-emerald-500/30 text-left pointer-events-none z-30 animate-in fade-in zoom-in-95 duration-200">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
                                {hotspot.icon}
                                <span>{hotspot.label}</span>
                              </div>
                              <p className="text-[11px] text-gray-200 leading-tight">
                                {hotspot.detail}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Insignia interactiva inferior: Invita al clic */}
                    <div className="absolute bottom-3 inset-x-3 z-10">
                      <div className="bg-brand-dark/85 backdrop-blur-md border border-white/20 text-white py-2 px-3.5 rounded-2xl flex items-center justify-between text-xs font-bold shadow-lg transition-all group-hover:bg-emerald-900/90">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="tracking-tight">Auditoría en Campo</span>
                        </div>
                        <span className="text-[10px] text-emerald-300 uppercase tracking-wider font-extrabold flex items-center gap-1">
                          <span>Ver Ficha</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* Vista Activa de Inspección (Al hacer clic en la imagen) */}
                {isInspecting && (
                  <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between text-white animate-in fade-in duration-300 z-20">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-white/15 pb-3">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Auditoría Técnica en Campo</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-semibold">Clic para volver</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black font-display text-white leading-snug">
                        Verificación Directa en Centros de Trabajo
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                        Nuestros auditores con licencia SST realizan inspecciones in situ para validar la efectividad real de los controles de seguridad, el uso de EPP y el cumplimiento documental.
                      </p>

                      <div className="space-y-2 pt-1">
                        <div className="flex items-start gap-2 text-xs text-emerald-200 bg-white/5 p-2 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>Inspección de tareas críticas y protocolos de rescate.</span>
                        </div>
                        <div className="flex items-start gap-2 text-xs text-emerald-200 bg-white/5 p-2 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>Constatación del cumplimiento de la Res. 0312 de 2019.</span>
                        </div>
                        <div className="flex items-start gap-2 text-xs text-emerald-200 bg-white/5 p-2 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>Dictamen pericial con plan de cierre de no conformidades.</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 text-center">
                      <span className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider block">
                        Haz clic en cualquier parte para volver a la foto
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Narrativa Institucional */}
          <div className="lg:col-span-6 space-y-6">
            {/* Logo SOGA by Electromanfer */}
            <div className="relative w-48 sm:w-56 h-16 sm:h-20">
              <Image
                src="/images/soga-electromanfer-logo.png"
                alt="SOGA By Electromanfer"
                fill
                className="object-contain object-left"
                priority
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest block">
                CONSULTORIA TIENDA SOGA
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display leading-tight">
                Auditoría de Estándares Mínimos del SG-SST
              </h2>
            </div>

            {/* Frase destacada en verde esmeralda */}
            <p className="text-base sm:text-lg font-bold text-emerald-700 leading-snug">
              &ldquo;La excelencia en SST no es un destino, es un proceso de verificación constante.&rdquo;
            </p>

            {/* Descripción técnica redactada de forma profesional */}
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              Nuestro servicio de auditoría proporciona una evaluación técnica rigurosa e imparcial del grado de implementación del SG-SST. Analizamos el cumplimiento integral de los estándares legales vigentes, identificamos brechas operativas críticas y estructuramos planes de mejoramiento orientados a resguardar la seguridad laboral de los trabajadores y proteger jurídicamente a la alta dirección.
            </p>

            {/* Especificaciones Técnicas */}
            <div className="rounded-2xl border border-gray-200 bg-white/90 p-5 sm:p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AUDITORIA_ESTANDARES_SPECS.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2.5">
                    <Leaf className="w-4 h-4 text-emerald-600 fill-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-gray-800 leading-tight">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Fila Inferior: Botón Contactenos + Firma Harvey Cano - CEO */}
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <a href="#contact">
                <Button variant="primary" size="md" className="gap-2 font-bold shadow-md bg-[#1fa33f] hover:bg-[#188332] text-white">
                  <span>Contáctenos</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>

              {/* Firma Harvey Cano - CEO */}
              <div className="flex flex-col items-start sm:items-end">
                <div className="relative w-36 h-12">
                  <Image
                    src="/images/harvey-cano-signature.png"
                    alt="Firma Harvey Cano - CEO"
                    fill
                    className="object-contain object-left sm:object-right"
                  />
                </div>
                <span className="text-xs font-bold text-gray-700 tracking-tight mt-1">
                  Harvey Cano - CEO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal de Pantalla Completa para ver la foto en máxima resolución */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full aspect-[3/4] max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
              aria-label="Cerrar vista completa"
            >
              <X className="w-5 h-5" />
            </button>
            <Image
              src="/images/auditoria-estandares-presentation-clean-hd.png"
              alt="Auditoría de Estándares Mínimos del SG-SST SOGA - Alta Definición"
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
