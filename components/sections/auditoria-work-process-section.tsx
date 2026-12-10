'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { RefreshCw, Leaf, ArrowRight } from 'lucide-react';

interface WorkProcessStep {
  number: string;
  badgeDirection: 'up' | 'down';
  badgePosition: string;
  title: string;
  titleEmoji?: string;
  subtitle: string;
  subtitleEmoji?: string;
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
    imageSrc: '/images/proceso-step-4.png',
  },
];

export function AuditoriaWorkProcessSection() {
  return (
    <div className="w-full bg-[#f6f9f5] border-t border-emerald-100/60 pt-10 sm:pt-14 pb-0 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner CTA superior: "Tu respaldo técnico, tu compromiso con el futuro" */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-12 sm:mb-16 border border-emerald-950/30 group">
          {/* Proporción exacta 904:164 para nitidez 1:1 sin deformar ni recortar */}
          <div className="relative w-full aspect-[904/164]">
            <Image
              src="/images/banner-auditoria-respaldo-hd.png"
              alt="Tu respaldo técnico, tu compromiso con el futuro. Contactenos"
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
                left: '73.2%',
                top: '25.6%',
                width: '18.8%',
                height: '42.6%',
              }}
              className="absolute z-10 rounded-lg sm:rounded-xl cursor-pointer hover:ring-2 hover:ring-emerald-400 hover:ring-offset-2 hover:ring-offset-black/50 transition-all flex items-center justify-center group/btn"
              aria-label="Contactar para asesoría en auditoría ambiental"
            >
              <div className="w-full h-full rounded-lg sm:rounded-xl bg-white/0 group-hover/btn:bg-white/10 transition-colors" />
            </a>
          </div>
        </div>

        {/* Header: NUESTRO PROCESO DE TRABAJO */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-emerald-700 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            <span className="text-gray-400 font-semibold tracking-wider">CONSULTORIA</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-600 shrink-0">
              <RefreshCw className="w-5 h-5 text-sky-600 animate-spin-slow" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1a2e22] font-display tracking-tight">
              Nuestro proceso de trabajo en 4 pasos claros y efectivos
            </h2>
          </div>
        </div>

        {/* 4 Pasos Circulares con Dotted Circles & Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-16 relative">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center group">
              {/* Círculo Principal con Borde Doblado / Discontinuo */}
              <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
                {/* SVG Animated/Dashed Ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-45" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    className="opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                </svg>

                {/* Soft glow inner circle */}
                <div className="w-36 h-36 rounded-full bg-emerald-50/70 border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  {/* Icono de Personas en Mesa / Discusión */}
                  <div className="relative w-16 h-16">
                    <Image
                      src={step.imageSrc}
                      alt={step.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Badge Numerado Negro con Flecha en dirección exacta */}
                <div
                  className={`absolute ${step.badgePosition} z-10 transition-transform duration-300 group-hover:scale-110`}
                >
                  <div className="relative flex items-center">
                    <div className="bg-emerald-950 text-white text-[11px] font-black px-2 py-0.5 rounded shadow-lg flex items-center gap-1 border border-emerald-700/50">
                      <span>{step.number}</span>
                      <span className="text-[10px] text-emerald-400">
                        {step.badgeDirection === 'up' ? '▲' : '▼'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Título y Subtítulo con Emoji */}
              <div className="space-y-1.5 max-w-[220px]">
                <h3 className="font-extrabold text-gray-900 text-base sm:text-lg flex items-center justify-center gap-1.5 font-display leading-tight group-hover:text-emerald-700 transition-colors">
                  {step.titleEmoji && <span className="text-sm">{step.titleEmoji}</span>}
                  <span>{step.title}</span>
                </h3>

                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed flex items-center justify-center gap-1">
                  {step.subtitleEmoji && <span className="text-xs">{step.subtitleEmoji}</span>}
                  <span>{step.subtitle}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tarjeta Flotante Inferior: Asesoria Experta su medida */}
        <div className="relative z-20 max-w-4xl mx-auto -mb-6">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600" />
              </div>
              <span className="text-base sm:text-lg font-extrabold text-gray-900 font-display">
                Asesoria Experta su medida
              </span>
            </div>

            <a href="#contact" className="w-full sm:w-auto">
              <button
                type="button"
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#1fa33f] hover:bg-[#188332] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Contactenos</span>
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Grass Footer Decorativo en la parte inferior */}
      <div className="relative w-full h-24 sm:h-28 mt-2 pointer-events-none z-10">
        <Image
          src="/images/grass-footer.png"
          alt="Decoración pasto verde SOGA"
          fill
          quality={100}
          className="object-cover object-bottom"
        />
      </div>
    </div>
  );
}
