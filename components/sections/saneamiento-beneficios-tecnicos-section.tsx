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
  TreePine,
  Microscope,
  Leaf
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
    top: '72%',
    left: '58%',
    label: 'Toma y Muestreo de Suelo y Agua',
    detail: 'Especialista SOGA con indumentaria de biocontención tomando muestras en frascos certificados para análisis de laboratorio.',
    icon: <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 2,
    top: '46%',
    left: '46%',
    label: 'Bióloga y Auditora Sanitaria',
    detail: 'Traje estéril tyvek con respirador N95 de alta eficiencia para inspección de riesgos biológicos y químicos.',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 3,
    top: '52%',
    left: '75%',
    label: 'Recuperación y Reforestación de Ecosistemas',
    detail: 'Equipo técnico en siembra de especies nativas para biorremediación y protección de cuencas hídricas.',
    icon: <TreePine className="w-3.5 h-3.5 text-emerald-400" />,
  },
  {
    id: 4,
    top: '25%',
    left: '25%',
    label: 'Monitoreo de Impacto en Plataformas y Costas',
    detail: 'Vigilancia continua del entorno marítimo e industrial para mitigar contingencias ecológicas y sanitarias.',
    icon: <Microscope className="w-3.5 h-3.5 text-emerald-400" />,
  },
];

interface BeneficioItem {
  boldTitle: string;
  description: string;
}

const BENEFICIOS_TECNICOS: BeneficioItem[] = [
  {
    boldTitle: 'Diagnóstico Sanitario Inicial:',
    description: 'Evaluación del estado actual de las instalaciones frente a los requisitos legales.',
  },
  {
    boldTitle: 'Elaboración de Protocolos de Limpieza y Desinfección:',
    description: 'Creación de guías paso a paso para cada área crítica.',
  },
  {
    boldTitle: 'Gestión Integral de Residuos:',
    description: 'Clasificación y disposición final de desechos ordinarios, reciclables y peligrosos.',
  },
  {
    boldTitle: 'Plan de Manejo de Plagas (Manejo Integrado):',
    description: 'Prevención y control de vectores sin afectar la salud del personal.',
  },
  {
    boldTitle: 'Capacitación del Personal:',
    description: 'Formación técnica en buenas prácticas de higiene y manipulación.',
  },
  {
    boldTitle: 'Auditoría de Cumplimiento:',
    description: 'Verificación periódica para asegurar que lo diseñado se esté ejecutando.',
  },
  {
    boldTitle: 'Actualización Normativa:',
    description: 'Ajuste constante del plan ante cambios en las leyes sanitarias y ambientales.',
  },
];

export function SaneamientoBeneficiosTecnicosSection() {
  const [isInspecting, setIsInspecting] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="saneamiento-beneficios-tecnicos" className="py-16 sm:py-20 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Columna Izquierda: Fotografía Ovalada Interactiva y Nítida */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white group cursor-pointer select-none transition-all duration-300 hover:shadow-emerald-900/25 hover:-translate-y-1 bg-gray-50"
              onClick={() => setIsInspecting(!isInspecting)}
              title="Haz clic para alternar vista interactiva"
            >
              <Image
                src="/images/saneamiento-beneficios-oval-hd.png"
                alt="Diagnóstico Sanitario Inicial y Manejo de Ecosistemas SOGA"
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
                className="absolute top-4 right-8 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-lg group-hover:scale-110"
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

                  <div className="absolute bottom-6 left-6 right-6 z-10 pointer-events-none">
                    <div className="bg-black/60 backdrop-blur-md text-white text-[11px] font-medium py-1.5 px-3 rounded-xl border border-white/20 text-center flex items-center justify-center gap-1.5 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Toca la imagen para explorar puntos clave</span>
                    </div>
                  </div>
                </>
              )}

              {/* Capa de Inspección Interactiva Activa */}
              {isInspecting && (
                <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-6 flex flex-col justify-between text-white animate-in fade-in duration-300 z-20">
                  <div className="space-y-3 pt-6">
                    <div className="flex items-center justify-between border-b border-white/20 pb-3">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-extrabold text-emerald-400 tracking-wide uppercase">
                          Diagnóstico & Biocontrol
                        </span>
                      </div>
                      <span className="text-[11px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                        SOGA Certificado
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed">
                      Muestreos de suelo, agua y control de patógenos en ambientes críticos, garantizando total inocuidad y cumplimiento normativo.
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                        Controles Sanitarios Clave:
                      </div>
                      <div className="grid grid-cols-1 gap-1 text-[11px] text-gray-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Toma de muestras certificadas en recipientes estériles</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Biorremediación y reforestación de zonas sensibles</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Prevención de patógenos sin alterar el bienestar laboral</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/20 flex items-center justify-between pb-6">
                    <span className="text-[10px] text-gray-400">Toca para volver</span>
                    <span className="text-[11px] font-bold text-emerald-400 hover:underline">Cerrar vista ✕</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Columna Derecha: Beneficios Técnicos con Hojas Verdes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Beneficios Técnicos:
              </h2>
            </div>

            {/* Lista de 7 Beneficios Técnicos con Viñeta de Hoja Verde SVG */}
            <div className="space-y-4 pt-1">
              {BENEFICIOS_TECNICOS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-emerald-600 fill-emerald-600" viewBox="0 0 24 24">
                      <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                    </svg>
                  </span>
                  <p>
                    <strong className="font-extrabold text-gray-900 pr-1">{item.boldTitle}</strong>
                    <span className="font-normal text-gray-600">{item.description}</span>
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
              <span>Punto de Beneficio Técnico</span>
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
              src="/images/saneamiento-beneficios-oval-hd.png"
              alt="Diagnóstico Sanitario Inicial SOGA Ampliado"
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
