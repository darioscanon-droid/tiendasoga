'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { ShieldCheck, Truck, TrendingUp, CheckCircle2 } from 'lucide-react';

interface PesvCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
  highlights: string[];
}

const PESV_CARDS: PesvCardInfo[] = [
  {
    id: 1,
    title: 'Identificación y Evaluación de Riesgos',
    badgeLines: ['Identificación y', 'Evaluación de Riesgos'],
    frontImage: '/images/pesv-pristine-1-hd.png',
    frontAlt: 'Identificación y Evaluación de Riesgos Viales y Laborales SOGA',
    badgeIcon: '/images/auditoria-clean-icon-1.png',
    desc: 'Diagnóstico exhaustivo y caracterización de factores de riesgo vial según Resolución 40595 de 2022. Evaluamos rutas críticas, condiciones de desplazamiento de los colaboradores y vulnerabilidad en la operación diaria.',
    highlights: [
      'Mapeo de rutas frecuentes y evaluación de entornos viales de alto riesgo.',
      'Caracterización de conductores propios, terceros y desplazamientos en misión.',
      'Matriz de riesgos viales articulada con el Sistema de Gestión SG-SST.',
    ],
  },
  {
    id: 2,
    title: 'Aseguramiento del Cumplimiento Normativo',
    badgeLines: ['Aseguramiento del', 'Cumplimiento Normativo'],
    frontImage: '/images/pesv-pristine-2-hd.png',
    frontAlt: 'Aseguramiento del Cumplimiento Normativo PESV Inspección Flota SOGA',
    badgeIcon: '/images/auditoria-clean-icon-2.png',
    desc: 'Estructuración integral del Plan Estratégico de Seguridad Vial (PESV) por niveles (Básico, Estándar, Avanzado). Implementamos protocolos de inspección preoperacional técnico-mecánica de vehículos y comités de seguridad vial.',
    highlights: [
      'Protocolos digitales y físicos de inspección preoperacional diaria de vehículos.',
      'Planes de mantenimiento preventivo y correctivo para flotas y equipos automotores.',
      'Conformación y acompañamiento al Comité de Seguridad Vial empresarial.',
    ],
  },
  {
    id: 3,
    title: 'Gestión de Planes de Mejora Continua',
    badgeLines: ['Gestión de Planes de', 'Mejora Continua'],
    frontImage: '/images/pesv-pristine-3-hd.png',
    frontAlt: 'Gestión de Planes de Mejora Continua PESV SOGA',
    badgeIcon: '/images/auditoria-clean-icon-3.png',
    desc: 'Diseño e implementación de acciones correctivas, programas de capacitación en manejo defensivo, seguimiento de indicadores de siniestralidad vial y preparación ante auditorías de la Superintendencia de Transporte.',
    highlights: [
      'Capacitación vivencial en conducción preventiva y primeros auxilios viales.',
      'Tablero de control e indicadores de siniestralidad, infracciones y mantenimiento.',
      'Auditorías internas periódicas de seguimiento y planes de acción eficaces.',
    ],
  },
];

export function InteractivePesvCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(PESV_CARDS);

  const handleCardClick = (id: number) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card) => {
          const isActive = activeCardId === card.id;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 border border-gray-200 bg-white cursor-pointer select-none"
            >
              <div className="relative aspect-[263/385] w-full overflow-hidden">
                {/* Imagen HD ultra nítida y real sin distorsión */}
                <Image
                  src={card.frontImage}
                  alt={card.frontAlt}
                  fill
                  quality={100}
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />

                {isActive ? (
                  /* Vista Activa Oscura con Texto e Icono */
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-start space-y-3.5 text-white animate-in fade-in duration-300 z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        {card.id === 1 && <ShieldCheck className="w-6 h-6 text-emerald-400" />}
                        {card.id === 2 && <Truck className="w-6 h-6 text-emerald-400" />}
                        {card.id === 3 && <TrendingUp className="w-6 h-6 text-emerald-400" />}
                      </div>
                      <h4 className="text-base sm:text-lg font-black font-display leading-tight text-emerald-400">
                        {card.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                      {card.desc}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                        Aspectos Destacados:
                      </p>
                      <ul className="space-y-1">
                        {card.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <span className="inline-block py-1.5 px-3 rounded-lg bg-emerald-600/90 text-white font-bold text-[11px] tracking-wide">
                        Click para cerrar
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Botón Verde Asimétrico Nativo (Píldora con Icono y Texto) */
                  <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
                    <div className="w-full bg-[#1da043] rounded-tl-[32px] pt-3.5 pb-4 px-4 flex items-center gap-3.5 shadow-lg border-t-2 border-r-2 border-emerald-400/30 group-hover:bg-[#188a39] transition-colors duration-300">
                      {/* Círculo Blanco con Ícono */}
                      <div className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 p-1">
                        <div className="relative w-8 h-8">
                          <Image
                            src={card.badgeIcon}
                            alt={card.title}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>

                      {/* Texto del Botón Verde en 2 líneas */}
                      <div className="flex flex-col text-white leading-tight font-extrabold text-[13px] sm:text-[14px] tracking-tight">
                        {card.badgeLines.map((line, i) => (
                          <span key={i}>{line}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
