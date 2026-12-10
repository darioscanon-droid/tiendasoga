'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { RefreshCw, Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WorkProcessStep {
  number: string;
  badgeDirection: 'up' | 'down';
  badgePosition: string; // Tailwind positioning
  title: string;
  titleEmoji?: string;
  subtitle: string;
  subtitleEmoji: string;
  imageSrc: string;
}

const PROCESS_STEPS: WorkProcessStep[] = [
  {
    number: '01',
    badgeDirection: 'up',
    badgePosition: 'top-1 -right-1',
    title: 'Habla con experto',
    subtitle: 'Te asesoramos con nuestros expertos',
    subtitleEmoji: '🎯',
    imageSrc: '/images/proceso-step-1.png',
  },
  {
    number: '02',
    badgeDirection: 'down',
    badgePosition: '-bottom-1 right-2',
    title: 'Propuesta de diseño',
    subtitle: 'Diseñamos soluciones a la medida de tus necesidades.',
    subtitleEmoji: '🎯',
    imageSrc: '/images/proceso-step-2.png',
  },
  {
    number: '03',
    badgeDirection: 'up',
    badgePosition: 'top-1 right-2',
    title: 'Resultados confiables',
    titleEmoji: '⚙️',
    subtitle: 'Un método simple para resultados confiables',
    subtitleEmoji: '⚙️',
    imageSrc: '/images/proceso-step-3.png',
  },
  {
    number: '04',
    badgeDirection: 'down',
    badgePosition: '-bottom-1 right-2',
    title: 'Eficiencia y cumplimiento',
    titleEmoji: '🌱',
    subtitle: 'Eficiencia y cumplimiento',
    subtitleEmoji: '🌱',
    imageSrc: '/images/proceso-step-4.png',
  },
];

export function PgirsWorkProcessSection() {
  return (
    <div className="w-full bg-[#f6f9f5] border-t border-emerald-100/60 pt-10 sm:pt-14 pb-0 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner CTA superior: Ingeniería ambiental */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-12 sm:mb-16 border border-emerald-950/30 group">
          {/* Proporción exacta 917:195 (aspect ratio natural del banner) para nitidez 1:1 sin deformar ni recortar */}
          <div className="relative w-full aspect-[917/195]">
            <Image
              src="/images/banner-ingenieria-pgirs-2x.png"
              alt="Ingeniería ambiental para un futuro sin desperdicios: trazabilidad total, riesgo cero."
              fill
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-contain sm:object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
            />

            {/* Zona clickeable interactiva exactamente encima del botón 'Contactenos' del banner */}
            <a
              href="#contact"
              style={{
                left: '76.6%',
                top: '36.9%',
                width: '16.5%',
                height: '21.5%',
              }}
              className="absolute z-10 rounded-lg sm:rounded-xl cursor-pointer hover:ring-2 hover:ring-emerald-400 hover:ring-offset-2 hover:ring-offset-black/50 transition-all flex items-center justify-center group/btn"
              aria-label="Contactar para asesoría en ingeniería ambiental"
            >
              {/* Efecto de brillo al pasar el cursor */}
              <div className="w-full h-full rounded-lg sm:rounded-xl bg-white/0 group-hover/btn:bg-white/10 transition-colors" />
            </a>
          </div>
        </div>

        {/* Header: NUESTRO PROCESO DE TRABAJO */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-emerald-700 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            <span>CONSULTORIA</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-dark font-display leading-tight flex items-center justify-center flex-wrap gap-3">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#2563eb] text-white shadow-md text-base shrink-0">
              <RefreshCw className="w-6 h-6 animate-[spin_12s_linear_infinite]" />
            </span>
            <span>Nuestro proceso de trabajo en 4 pasos claros y efectivos</span>
          </h2>
        </div>

        {/* 4 Pasos Circulares con Diseño Fiel, Grande y Nítido */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative max-w-5xl mx-auto items-start">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center relative group cursor-pointer p-2 transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Contenedor del Círculo Ilustrado Nítido */}
              <div className="relative mb-5 w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
                {/* Imagen del paso con su círculo punteado y flecha original recortada en alta definición */}
                <div className="relative w-full h-full rounded-full transition-transform duration-300 group-hover:scale-105 drop-shadow-md">
                  <Image
                    src={step.imageSrc}
                    alt={step.title}
                    fill
                    quality={100}
                    priority
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Título del Paso */}
              <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-display flex items-center justify-center gap-1.5 leading-snug">
                {step.titleEmoji && <span className="text-sm shrink-0">{step.titleEmoji}</span>}
                <span>{step.title}</span>
              </h3>

              {/* Subtítulo / Descripción */}
              <p className="text-xs sm:text-sm text-gray-600 max-w-[210px] leading-relaxed flex items-center justify-center gap-1.5">
                <span className="text-sm shrink-0">{step.subtitleEmoji}</span>
                <span>{step.subtitle}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Barra Flotante Inferior de Asesoría */}
        <div className="relative z-20 mt-12 sm:mt-16 mb-4 max-w-2xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full px-6 py-3.5 sm:px-8 sm:py-3.5 shadow-xl border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 hover:shadow-emerald-500/15 hover:border-emerald-300">
          <span className="text-xs sm:text-sm md:text-base font-extrabold text-gray-800 text-center sm:text-left">
            Asesoría Experta a su medida
          </span>
          <a href="#contact" className="group shrink-0">
            <Button
              variant="primary"
              size="sm"
              className="font-bold shadow-md shadow-emerald-600/30 rounded-xl sm:rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 sm:py-2.5 transition-all duration-300 transform group-hover:scale-105 active:scale-95 flex items-center gap-2 text-xs sm:text-sm"
            >
              <span>Contactenos</span>
            </Button>
          </a>
        </div>
      </div>

      {/* Pasto decorativo inferior nítido */}
      <div className="relative w-full h-24 sm:h-32 -mt-10 sm:-mt-12 pointer-events-none z-10 overflow-hidden">
        <Image
          src="/images/grass-footer.png"
          alt="Pasto decorativo"
          fill
          quality={100}
          priority
          className="object-cover object-bottom"
        />
      </div>
    </div>
  );
}