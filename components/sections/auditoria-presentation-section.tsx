'use client';

import React from 'react';
import Image from 'next/image';
import { Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AuditoriaPresentationSection() {
  return (
    <section id="auditoria-about" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Imagen idéntica en proporción, tamaño, borde y sombra a Tienda SOGA con la barra verde lateral */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg">
              {/* Barra verde vertical decorativa que acompaña a la imagen como en la referencia */}
              <div className="hidden lg:block absolute -right-6 top-8 bottom-8 w-3 bg-[#1fa33f] rounded-full z-10" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group">
                <Image
                  src="/images/auditoria-presentation-hd.png"
                  alt="Auditoría Ambiental Especializada SOGA"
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
              <div className="flex items-center gap-2">
                {/* Logo / icono hoja superior */}
                <div className="relative w-6 h-6">
                  <Image
                    src="/images/futuro-verde-badge.png"
                    alt="Logo Tienda SOGA"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">
                  BIENVENIDOS A TIENDA SOGA
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                Auditoría Ambiental
              </h2>
            </div>

            {/* Párrafos descriptivos exactos de la imagen */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              <p>
                En un ecosistema empresarial cada vez más regulado y vigilado por la opinión pública, la Auditoría Ambiental se ha transformado: ya no es un simple trámite de cumplimiento, sino una herramienta de inteligencia de negocio. Nuestro servicio de Auditoría Ambiental consiste en un examen sistemático, documentado y objetivo de las operaciones de su organización.
              </p>
              <p>
                No solo buscamos asegurar que cumpla con la normativa vigente, sino que identificamos ineficiencias en el uso de recursos y mitigamos riesgos reputacionales y financieros antes de que se conviertan en crisis. En definitiva, transformamos la responsabilidad ambiental en una ventaja competitiva sostenible.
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
                  Evaluaciones rigurosas y diagnósticos certeros
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  Equipo auditor certificado y con amplia trayectoria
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
