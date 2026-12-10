'use client';

import React from 'react';
import Image from 'next/image';

interface ActionItem {
  boldTitle: string;
  description: string;
}

const SPEC_ACTIONS: ActionItem[] = [
  {
    boldTitle: 'Identificación de Escenarios de Riesgo:',
    description: 'Mapeo de puntos críticos donde pueden ocurrir fugas o derrames.',
  },
  {
    boldTitle: 'Análisis de Vulnerabilidad:',
    description: 'Evaluación de la sensibilidad ambiental y social del entorno circundante.',
  },
  {
    boldTitle: 'Modelación de Dispersión:',
    description: 'Simulación técnica del comportamiento de la sustancia ante un evento de pérdida de contención.',
  },
  {
    boldTitle: 'Diseño de Protocolos de Respuesta:',
    description: 'Establecimiento de procedimientos operativos normalizados (PON) para cada nivel de emergencia.',
  },
  {
    boldTitle: 'Inventario de Recursos:',
    description: 'Determinación de la capacidad técnica y humana (kits de derrame, equipos de protección, personal) necesaria.',
  },
  {
    boldTitle: 'Estructuración del Comando de Incidentes:',
    description: 'Organización jerárquica para la toma de decisiones bajo presión.',
  },
  {
    boldTitle: 'Capacitación Táctica:',
    description: 'Formación de brigadas en técnicas de control, contención y limpieza',
  },
  {
    boldTitle: 'Mejora Continua:',
    description: 'Revisión y actualización del plan basada en hallazgos de simulacros y auditorías periódicas.',
  },
];

export function PecTechnicalSpecsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna Izquierda: Fotografía Ovalada Nítida */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[375/525] rounded-[48%] overflow-hidden shadow-2xl border-4 border-white/80 group">
              <Image
                src="/images/pec-tank-containment-oval-hd.png"
                alt="Operarios SOGA en tanque de contención y succión de derrames industriales"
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
              <p className="text-base sm:text-lg font-bold text-emerald-600 leading-snug">
                Para que el cliente entienda nuestro valor añadido, estas son las acciones clave que ejecutamos:
              </p>
            </div>

            {/* Lista de 8 Acciones Clave con Viñeta de Hoja Verde */}
            <div className="space-y-3.5 pt-2">
              {SPEC_ACTIONS.map((action, idx) => (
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