'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Leaf, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Maximize2, 
  X, 
  Sparkles, 
  Truck, 
  HardHat, 
  Tablet, 
  ClipboardCheck, 
  Award,
  Sun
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

const PESV_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    top: '42%',
    left: '60%',
    label: 'Inspectora Certificada',
    detail: 'Especialista en SST y Seguridad Vial con indumentaria reglamentaria y EPP.',
    icon: <HardHat className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '72%',
    left: '56%',
    label: 'Tablet con Telemetría Digital',
    detail: 'Registro digital inmediato de listas de chequeo preoperacional e indicadores de flota.',
    icon: <Tablet className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '75%',
    left: '30%',
    label: 'Inspección de Neumáticos y Frenos',
    detail: 'Medición de profundidad de labrado, calibración de presión y verificación de componentes mecánicos.',
    icon: <Truck className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

const PESV_SCOPE_ITEMS = [
  'Diagnóstico integral inicial',
  'Identificación y evaluación de riesgos',
  'Definición de políticas y objetivos',
  'Diseño de programas de capacitación',
  'Gestión de mantenimiento vehicular',
];

export function PesvPresentationSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="pesv-presentation" className="py-16 sm:py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Columna Izquierda: Imagen Interactiva con Hotspots y Modal de Inspección */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              {/* Tarjeta de Imagen Principal */}
              <div
                onClick={() => setIsInspecting(!isInspecting)}
                className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/20 hover:-translate-y-1 bg-white"
                title="Haz clic para alternar vista interactiva"
              >
                {/* Imagen Fotográfica Ultra Nítida */}
                <Image
                  src="/images/pesv-presentation-clean-hd.png"
                  alt="Diseño e Implementación de Planes Estratégicos de Seguridad Vial (PESV) SOGA"
                  fill
                  priority
                  quality={100}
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
                  className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg group-hover:scale-110"
                  aria-label="Ver en pantalla completa"
                  title="Ampliar imagen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Hotspots Interactivos Flotantes */}
                {!isInspecting && (
                  <>
                    {PESV_HOTSPOTS.map((spot) => (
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

                    <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
                      <div className="bg-black/60 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-xl border border-white/20 text-center flex items-center justify-center gap-1.5 shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                        <span>Toca la imagen o los puntos para explorar la inspección</span>
                      </div>
                    </div>
                  </>
                )}

                {/* Capa de Inspección Interactiva Activa */}
                {isInspecting && (
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-6 flex flex-col justify-between text-white animate-in fade-in duration-300 z-20">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-white/20 pb-3">
                        <div className="flex items-center gap-2">
                          <ClipboardCheck className="w-5 h-5 text-emerald-400" />
                          <span className="text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                            Protocolo Técnico PESV
                          </span>
                        </div>
                        <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                          Resolución 40595
                        </span>
                      </div>

                      <p className="text-xs text-gray-200 leading-relaxed">
                        Inspección preoperacional diaria de flotas y transporte corporativo, verificando sistemas de frenos, neumáticos, luces, fluidos y documentación en regla.
                      </p>

                      <div className="space-y-1.5 pt-1">
                        <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                          Puntos de Control Verificados:
                        </div>
                        <div className="grid grid-cols-1 gap-1 text-[11px] text-gray-300">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Presión y labrado de neumáticos</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Sistemas de frenos y suspensión</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Luces, espejos y equipo de prevención</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Documentación SOAT, RTM y licencias vigentes</span>
                          </div>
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
            </div>
          </div>

          {/* Columna Derecha: Narrativa Fiel a la Imagen Subida */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              {/* Logo / Categoría */}
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                </svg>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">
                  ASESORIA TIENDA SOGA
                </span>
              </div>

              {/* Título Principal con Icono de Sol */}
              <div className="pt-1">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark font-display tracking-tight leading-tight flex items-start gap-3">
                  <span className="text-amber-500 shrink-0 mt-1">
                    <Sun className="w-8 h-8 fill-amber-500 text-amber-500" />
                  </span>
                  <span>
                    Diseño e Implementación de Planes Estratégicos de Seguridad Vial (PESV)
                  </span>
                </h2>
              </div>
            </div>

            {/* Párrafo Narrativo Exacto */}
            <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal text-justify">
              <p>
                El Diseño e Implementación de Planes Estratégicos de Seguridad Vial es una herramienta de gestión fundamental dentro del ecosistema de la Seguridad y Salud en el Trabajo (SST). Más allá de dar cumplimiento a la normatividad vigente, este proceso busca instaurar una verdadera cultura de prevención que salvaguarde la vida de los colaboradores en las vías, ya sea en su rol de peatones, pasajeros o conductores. Mediante este servicio en Soga, estructuramos un sistema de pasos lógicos y medibles enfocados en identificar, evaluar y controlar los riesgos asociados a los desplazamientos laborales. Esto se traduce en operaciones logísticas y de transporte más seguras, una reducción significativa en las tasas de accidentalidad y un blindaje técnico y legal para la organización ante posibles contingencias.
              </p>
            </div>

            {/* Caja de Entregables + Premios de Calidad */}
            <div className="rounded-2xl border border-gray-300/80 bg-white shadow-sm overflow-hidden flex flex-col sm:flex-row">
              {/* Lista Izquierda con Hoja Verde */}
              <div className="p-5 sm:p-6 flex-1 space-y-3">
                {PESV_SCOPE_ITEMS.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Leaf className="w-4 h-4 text-emerald-500 fill-emerald-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-gray-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bloque Derecho: Premios de Calidad */}
              <div className="bg-[#eaf5ef] p-6 sm:w-48 flex flex-col items-center justify-center text-center border-t sm:border-t-0 sm:border-l border-emerald-100">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500/70 bg-white flex items-center justify-center p-2 shadow-sm mb-2">
                  <Award className="w-8 h-8 text-emerald-600 stroke-[1.8]" />
                </div>
                <span className="text-xs font-black text-[#133826] leading-tight font-display uppercase tracking-tight">
                  Premios<br />de calidad
                </span>
              </div>
            </div>

            {/* Botón de Contacto */}
            <div className="pt-2">
              <a href="#contacto">
                <Button variant="primary" size="lg" className="gap-2 font-bold shadow-md hover:shadow-lg">
                  <span>Solicitar Asesoría PESV</span>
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
              <span>Detalle de Control PESV</span>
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
            className="relative max-w-2xl w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/pesv-presentation-clean-hd.png"
              alt="PESV Inspección de Flota SOGA"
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
