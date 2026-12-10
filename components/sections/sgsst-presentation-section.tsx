'use client';

import React from 'react';
import Image from 'next/image';
import { Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SGSST_SPECS = [
  'Diagnóstico Inicial',
  'Identificación de Peligros',
  'Diseño de Políticas',
  'Planificación Anual',
  'Capacitación y Entrenamiento',
  'Gestión de Comités',
  'Preparación ante Emergencias',
  'Auditoría Interna',
];

export function SgSstPresentationSection() {
  return (
    <section id="sgsst-about" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Imagen idéntica en proporción, tamaño, borde y sombra */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group">
                <Image
                  src="/images/sgsst-presentation-hd.png"
                  alt="Taller de Identificación de Peligros y Evaluación de Riesgos SG-SST SOGA"
                  fill
                  priority
                  quality={100}
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Columna Derecha: Narrativa exacta con tipografías y estructura de referencia */}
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
                CONSULTORIA SOGA
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display leading-tight">
                Diseño e Implementación del SG-SST
              </h2>
            </div>

            {/* Párrafo descriptivo exacto */}
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              El Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST) es un proceso lógico y por etapas, basado en la mejora continua (ciclo PHVA: Planificar, Hacer, Verificar y Actuar). Nuestro servicio se centra en estructurar este sistema desde cero, adaptándolo a la medida de cada organización, sin importar su tamaño o nivel de riesgo. El objetivo principal es la anticipación, el reconocimiento, la evaluación y el control de los riesgos que puedan afectar la seguridad y la salud en los espacios laborales. Al implementar este sistema, no solo evitamos sanciones administrativas, sino que reducimos el ausentismo, mejoramos el clima organizacional y optimizamos la productividad.
            </p>

            {/* Cuadro de Especificaciones Técnicas (8 ítems con hoja verde) */}
            <div className="rounded-2xl border border-gray-200 bg-white/90 p-5 sm:p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SGSST_SPECS.map((spec, index) => (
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
                  <span>Contactenos</span>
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
    </section>
  );
}
