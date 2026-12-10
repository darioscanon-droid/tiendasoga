'use client';

import React from 'react';
import Image from 'next/image';
import { Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SgaPresentationSection() {
  return (
    <section id="sga-about" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Imagen idéntica en proporción, tamaño, borde y sombra a Tienda SOGA */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group">
                <Image
                  src="/images/sga-presentation-hd.png"
                  alt="Diseño e implementación de sistemas de gestión ambiental SOGA"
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
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Diseño e implementación de sistemas de gestión ambiental
              </h2>
            </div>

            {/* Párrafos descriptivos */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              <p>
                En un mercado global cada vez más consciente del impacto ecológico, la gestión ambiental ha dejado de ser una obligación legal para convertirse en una ventaja competitiva estratégica. Como expertos en auditoría y consultoría, facilitamos la transición de las organizaciones hacia modelos de negocio sostenibles.
              </p>
              <p>
                El Diseño e Implementación de Sistemas de Gestión Ambiental (SGA) —basados en estándares internacionales como la ISO 14001— permite a las empresas optimizar el uso de recursos, mitigar riesgos operativos y fortalecer su reputación ante inversionistas y consumidores. No solo implementamos procesos; construimos una cultura de cumplimiento y mejora continua que garantiza la viabilidad de su empresa a largo plazo.
              </p>
            </div>

            {/* Badges / Bloque Destacado Imagina un futuro verde */}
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

            {/* Bullet points con icono de hoja */}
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
