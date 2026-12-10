'use client';

import React from 'react';
import Image from 'next/image';
import { Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PecPresentationSection() {
  return (
    <section id="pec-about" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Imagen idéntica en proporción, tamaño, borde y sombra a Tienda SOGA */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group">
                <Image
                  src="/images/pec-harbor-engineers-hd.png"
                  alt="Ingenieros SOGA en puerto supervisando plan de contingencia por derrames de hidrocarburos"
                  fill
                  priority
                  quality={100}
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Columna Derecha: Narrativa con el mismo margen, tipografías y estructura exacta */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">
                BIENVENIDOS A TIENDA SOGA
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight flex items-start gap-2.5">
                <span className="text-2xl sm:text-3xl shrink-0 mt-0.5">🌍</span>
                <span>Planes de emergencia por derrames de hidrocarburos (PEC)</span>
              </h2>
            </div>

            {/* Párrafos descriptivos */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              <p>
                En el dinámico sector industrial y energético, la excelencia operacional no solo se mide por la productividad, sino por la capacidad de respuesta ante lo inesperado. Un Plan de Emergencia y Contingencia (PEC) no es simplemente un requisito normativo; es la columna vertebral de la resiliencia organizacional.
              </p>
              <p>
                Nuestro servicio de Diseño e Implementación de PEC frente a Pérdidas de Contención garantiza que su empresa esté preparada para prevenir, mitigar y corregir incidentes que involucren hidrocarburos y sustancias peligrosas. Combinamos el rigor técnico de la auditoría ambiental con estrategias tácticas de respuesta, asegurando la protección de la vida, la integridad de los ecosistemas y la sostenibilidad de sus activos.
              </p>
            </div>

            {/* Badges / Bloque Destacado Imagina un futuro verde estilo Tienda SOGA */}
            <div className="pt-2 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm p-3">
                <div className="relative w-full h-full">
                  <Image
                    src="/images/pec-futuro-verde-icon.png"
                    alt="Imagina un futuro verde"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                  Imagina un futuro verde
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Asesoria de alta calidad
                </p>
              </div>
            </div>

            {/* Bullet points con icono de hoja como en Tienda SOGA */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  Ofrecemos soluciones efectivas
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  Nuestro equipo profesional y experto
                </span>
              </div>
            </div>

            {/* Botón de acción */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-6">
              <a href="#contact">
                <Button variant="primary" size="md" className="gap-2 font-bold shadow-md">
                  <span>Contáctenos</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}