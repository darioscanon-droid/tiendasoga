'use client';

import React from 'react';
import Image from 'next/image';

interface SgaActionItem {
  boldTitle: string;
  description: string;
}

const SGA_SPEC_ACTIONS: SgaActionItem[] = [
  {
    boldTitle: 'Diagnóstico Situacional:',
    description: 'Evaluación inicial (Gap Analysis) para medir la distancia entre el estado actual de la empresa y los requisitos normativos.',
  },
  {
    boldTitle: 'Identificación de Aspectos e Impactos:',
    description: 'Determinación técnica de cómo las actividades de la empresa interactúan con el medio ambiente.',
  },
  {
    boldTitle: 'Interpretación Normativa:',
    description: 'Asegurar el cumplimiento de la legislación ambiental vigente a nivel local, nacional e internacional.',
  },
  {
    boldTitle: 'Diseño de Matriz de Riesgos:',
    description: 'Prevención de incidentes ambientales mediante el análisis de riesgos y oportunidades.',
  },
  {
    boldTitle: 'Establecimiento de Objetivos y Metas:',
    description: 'Definición de indicadores clave de desempeño (KPIs) ambientales medibles y alcanzables.',
  },
  {
    boldTitle: 'Capacitación Especializada:',
    description: 'Formación del personal en buenas prácticas y sensibilización ambiental.',
  },
  {
    boldTitle: 'Auditoría Interna:',
    description: 'Evaluación crítica y objetiva del sistema para detectar desviaciones antes de la certificación oficial.',
  },
];

export function SgaTechnicalSpecsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna Izquierda: Fotografía Ovalada Nítida */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white/80 group">
              <Image
                src="/images/sga-oval-specs-hd.png"
                alt="Taller y Auditoría Interna del Sistema de Gestión Ambiental SOGA"
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
          </div>

          {/* Columna Derecha: Especificaciones Técnicas y Acciones Clave */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Especificaciones Técnicas:
              </h2>
            </div>

            {/* Lista de 7 Acciones Clave con Viñeta de Hoja Verde */}
            <div className="space-y-3.5 pt-2">
              {SGA_SPEC_ACTIONS.map((action, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <span className="text-emerald-600 text-base shrink-0 mt-0.5">🍃</span>
                  <p>
                    <strong className="font-extrabold text-gray-900 pr-1">{action.boldTitle}</strong>
                    <span className="font-medium text-gray-600">{action.description}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
