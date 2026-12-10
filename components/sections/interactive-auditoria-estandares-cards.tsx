'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { ShieldCheck, AlertTriangle, BarChart3, ArrowRight } from 'lucide-react';

interface AuditoriaEstandaresCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
  highlights: string[];
}

const AUDITORIA_ESTANDARES_CARDS: AuditoriaEstandaresCardInfo[] = [
  {
    id: 1,
    title: 'Evaluación de Cumplimiento Legal',
    badgeLines: ['Evaluación de', 'Cumplimiento Legal'],
    frontImage: '/images/auditoria-estandares-pristine-1.png',
    frontAlt: 'Evaluación de Cumplimiento Legal SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-1.png',
    desc: 'Auditoría exhaustiva del cumplimiento de la normatividad laboral y estándares mínimos de la Resolución 0312 de 2019 y Decreto 1072 de 2015, verificando matrices legales y asegurando blindaje jurídico total ante el Ministerio del Trabajo.',
    highlights: [
      'Verificación de estándares según tamaño y nivel de riesgo (I a V).',
      'Revisión documental de afiliaciones, COPASST y comités.',
      'Prevención de multas y contingencias sancionatorias.',
    ],
  },
  {
    id: 2,
    title: 'Identificación de No Conformidades',
    badgeLines: ['Identificación de No', 'Conformidades'],
    frontImage: '/images/auditoria-estandares-pristine-2.png',
    frontAlt: 'Identificación de No Conformidades SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-2.png',
    desc: 'Inspección técnica sistemática para detectar brechas operativas, desviaciones documentales y condiciones de riesgo laboral no mitigadas, clasificando los hallazgos en mayores o menores para priorizar su cierre inmediato.',
    highlights: [
      'Inspección in situ de áreas operativas y puestos de trabajo.',
      'Clasificación técnica de no conformidades reales y potenciales.',
      'Matriz de hallazgos con orden de prioridad y análisis de causa raíz.',
    ],
  },
  {
    id: 3,
    title: 'Elaboración de Informes Técnicos',
    badgeLines: ['Elaboración de', 'Informes Técnicos'],
    frontImage: '/images/auditoria-estandares-pristine-3.png',
    frontAlt: 'Elaboración de Informes Técnicos SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-3.png',
    desc: 'Generación formal del dictamen pericial de auditoría con indicadores cuantitativos de accidentalidad, ausentismo y cumplimiento, entregando el Plan de Mejoramiento exigido por las autoridades y la ARL.',
    highlights: [
      'Gráficas estadísticas de evolución de indicadores y severidad.',
      'Plan de mejoramiento con cronograma y responsables asignados.',
      'Sustentación ejecutiva ante la Gerencia General y el COPASST.',
    ],
  },
];

export function InteractiveAuditoriaEstandaresCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(AUDITORIA_ESTANDARES_CARDS);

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
                        {card.id === 2 && <AlertTriangle className="w-6 h-6 text-emerald-400" />}
                        {card.id === 3 && <BarChart3 className="w-6 h-6 text-emerald-400" />}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black font-display tracking-tight text-white leading-tight">
                        {card.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal pt-1">
                      {card.desc}
                    </p>

                    <div className="pt-2 space-y-1.5 border-t border-white/10">
                      {card.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-emerald-200">
                          <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="absolute right-5 top-1/2 -translate-y-1/2">
                      <div className="w-7 h-7 rounded-full border-2 border-emerald-400 flex items-center justify-center bg-emerald-950/40">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm" />
                      </div>
                    </div>

                    <span className="text-[11px] text-emerald-300/80 font-bold uppercase tracking-wider pt-2 block">
                      Haz clic para volver
                    </span>
                  </div>
                ) : (
                  /* Botón Verde HTML/CSS Nativo e Interactivo: limpio y nítido */
                  <div className="absolute z-10 bottom-0 right-0 left-8 sm:left-10 bg-[#1fa33f] text-white py-3 px-3.5 sm:px-4 flex items-center gap-3 rounded-tl-[32px] shadow-2xl transition-all duration-300 group-hover:bg-[#198d36] group-hover:shadow-emerald-900/40">
                    <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center shrink-0 p-1 shadow-md">
                      <Image
                        src={card.badgeIcon}
                        alt="Icono del servicio"
                        fill
                        quality={100}
                        className="object-contain p-0.5"
                      />
                    </div>

                    <div className="font-extrabold text-xs sm:text-sm leading-tight text-white font-display tracking-tight pr-1">
                      {card.badgeLines.map((line, lIdx) => (
                        <div key={lIdx}>{line}</div>
                      ))}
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
