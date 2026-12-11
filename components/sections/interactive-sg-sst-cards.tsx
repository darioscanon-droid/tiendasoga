'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { ClipboardList, AlertTriangle, FileText } from 'lucide-react';

interface SgSstCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
}

const SG_SST_CARDS_DATA: SgSstCardInfo[] = [
  {
    id: 1,
    title: 'Diagnóstico Inicial',
    badgeLines: ['Diagnóstico Inicial'],
    frontImage: '/images/sgsst-service-1.png',
    frontAlt: 'Diagnóstico Inicial SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-1.png',
    desc: 'Evaluación técnica inicial del estado de cumplimiento de los estándares mínimos del Sistema de Gestión de Seguridad y Salud en el Trabajo (Resolución 0312 de 2019), identificando brechas y formulando el plan de acción inmediato.',
  },
  {
    id: 2,
    title: 'Identificación de Peligros',
    badgeLines: ['Identificación de', 'Peligros'],
    frontImage: '/images/sgsst-service-2.png',
    frontAlt: 'Identificación de Peligros y Valoración de Riesgos SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-2.png',
    desc: 'Levantamiento minucioso en campo de la matriz de peligros, evaluación y valoración de riesgos laborales bajo metodología GTC 45, estableciendo controles en la fuente, el medio y el trabajador.',
  },
  {
    id: 3,
    title: 'Diseño de Políticas',
    badgeLines: ['Diseño de Políticas'],
    frontImage: '/images/sgsst-service-3.png',
    frontAlt: 'Diseño de Políticas y Capacitación SG-SST SOGA',
    badgeIcon: '/images/sgsst-clean-icon-3.png',
    desc: 'Formulación y estructuración documental de la política de SST, conformación de comités (COPASST, Comité de Convivencia), asignación de responsabilidades y programas de capacitación y entrenamiento continuo.',
  },
];

export function InteractiveSgSstCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(SG_SST_CARDS_DATA);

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
              <div className="relative aspect-[304/463] w-full overflow-hidden">
                {/* Imagen HD nítida sin distorsión */}
                <Image
                  src={card.frontImage}
                  alt={card.frontAlt}
                  fill
                  quality={100}
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />

                {isActive ? (
                  /* Vista Activa Oscura con Texto e Icono */
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-start space-y-3 text-white animate-in fade-in duration-300 z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        {card.id === 1 && <ClipboardList className="w-6 h-6 text-emerald-400" />}
                        {card.id === 2 && <AlertTriangle className="w-6 h-6 text-emerald-400" />}
                        {card.id === 3 && <FileText className="w-6 h-6 text-emerald-400" />}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black font-display tracking-tight text-white leading-tight">
                        {card.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal pt-1">
                      {card.desc}
                    </p>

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
                  /* Botón Verde HTML/CSS Nativo ubicado en la parte inferior derecha con esquina superior izquierda redondeada */
                  <div className="absolute z-10 bottom-0 right-0 left-12 sm:left-14 bg-[#1fa33f] text-white py-2.5 px-3.5 sm:px-4 flex items-center gap-3 rounded-tl-[32px] shadow-2xl transition-all duration-300 group-hover:bg-[#198d36] group-hover:shadow-emerald-900/40">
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
