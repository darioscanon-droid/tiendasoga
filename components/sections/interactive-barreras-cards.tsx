'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { Waves, ShieldCheck } from 'lucide-react';

interface BarrerasCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
}

const BARRERAS_CARDS_DATA: BarrerasCardInfo[] = [
  {
    id: 1,
    title: 'Despliegue Rápido en Cuerpos de Agua',
    badgeLines: ['Despliegue Rápido', 'en Cuerpos de Agua'],
    frontImage: '/images/barreras-card-1.png',
    frontAlt: 'Despliegue rápido de barreras flotantes de contención SOGA en cuerpos de agua',
    badgeIcon: '/images/auditoria-clean-icon-1.png',
    desc: 'Respuesta inmediata y tendido estratégico de barreras flotantes de alta flotabilidad con apoyo de embarcaciones y brigadas certificadas para confinar derrames de hidrocarburos en mares, ríos y lagunas.',
  },
  {
    id: 2,
    title: 'Control Portuario y Contención Marina',
    badgeLines: ['Control Portuario', 'y Contención Marina'],
    frontImage: '/images/barreras-card-2.png',
    frontAlt: 'Control portuario y aseguramiento de barreras de contención marina SOGA',
    badgeIcon: '/images/auditoria-clean-icon-2.png',
    desc: 'Protección integral de muelles, terminales marítimas y bocatomas mediante barreras con faldón lastrado y conectores rápidos ASTM, evitando la dispersión de aceites y sustancias contaminantes.',
  },
];

const GEOMEMBRANAS_CARDS_DATA: BarrerasCardInfo[] = [
  {
    id: 1,
    title: 'Reparación de geomembranas',
    badgeLines: ['Reparación de', 'geomembranas'],
    frontImage: '/images/geomembranas-card-1.png',
    frontAlt: 'Reparación técnica y termosoldadura de geomembranas HDPE SOGA',
    badgeIcon: '/images/auditoria-clean-icon-1.png',
    desc: 'Sellado especializado mediante termosoldadura por extrusión y cuña caliente para reparar perforaciones, fisuras o desgarros en geomembranas HDPE y LLDPE, garantizando estanqueidad total.',
  },
  {
    id: 2,
    title: 'Inspección y mantenimiento',
    badgeLines: ['Inspección y', 'mantenimiento'],
    frontImage: '/images/geomembranas-card-2.png',
    frontAlt: 'Inspección técnica y control de calidad en geomembranas SOGA',
    badgeIcon: '/images/auditoria-clean-icon-2.png',
    desc: 'Revisión periódica de instalaciones, pruebas no destructivas (presión de aire, caja de vacío y chispero) y mantenimiento preventivo para conservar la integridad del sistema de impermeabilización.',
  },
];

const CONTENCION_CARDS_DATA: BarrerasCardInfo[] = [
  {
    id: 1,
    title: 'Control de Fugas y Dispersión de Líquidos',
    badgeLines: ['Control de Fugas y', 'Dispersión de Líquidos'],
    frontImage: '/images/contencion-card-1.png',
    frontAlt: 'Soluciones para controlar fugas y evitar la dispersión de líquidos peligrosos en áreas de trabajo',
    badgeIcon: '/images/auditoria-clean-icon-1.png',
    desc: 'Soluciones para controlar fugas y evitar la dispersión de líquidos peligrosos en áreas de trabajo mediante diques portátiles, cubetos flexibles y sistemas de respuesta rápida.',
  },
  {
    id: 2,
    title: 'Asesoría en Sistemas de Contención',
    badgeLines: ['Asesoría en', 'Sistemas de Contención'],
    frontImage: '/images/contencion-card-2.png',
    frontAlt: 'Asesoría profesional en sistemas de contención y control de derrames SOGA',
    badgeIcon: '/images/auditoria-clean-icon-2.png',
    desc: 'Soluciones profesionales para identificar riesgos, seleccionar equipos y optimizar los sistemas de contención de derrames en instalaciones industriales.',
  },
];

interface InteractiveBarrerasCardsProps {
  variant?: 'barreras' | 'geomembranas' | 'contencion';
}

export function InteractiveBarrerasCards({ variant = 'barreras' }: InteractiveBarrerasCardsProps = {}) {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const rawCardsData =
    variant === 'geomembranas'
      ? GEOMEMBRANAS_CARDS_DATA
      : variant === 'contencion'
      ? CONTENCION_CARDS_DATA
      : BARRERAS_CARDS_DATA;
  const cardsData = applyBlockOverrides(rawCardsData);

  const handleCardClick = (id: number) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {cardsData.map((card) => {
          const isActive = activeCardId === card.id;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 border border-gray-200 bg-white cursor-pointer select-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={card.frontImage}
                  alt={card.frontAlt}
                  fill
                  unoptimized
                  quality={100}
                  priority
                  sizes="(max-width: 768px) 100vw, 550px"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out contrast-[1.03] saturate-[1.03]"
                />

                {isActive ? (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-center space-y-4 text-white animate-in fade-in duration-300 z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        {card.id === 1 ? (
                          <Waves className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <ShieldCheck className="w-6 h-6 text-emerald-400" />
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white leading-tight">
                        {card.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-normal pt-1">
                      {card.desc}
                    </p>

                    <div className="absolute right-5 top-1/2 -translate-y-1/2">
                      <div className="w-7 h-7 rounded-full border-2 border-emerald-400 flex items-center justify-center bg-emerald-950/40">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm" />
                      </div>
                    </div>

                    <span className="text-xs text-emerald-300/80 font-bold uppercase tracking-wider pt-2 block">
                      Haz clic para volver
                    </span>
                  </div>
                ) : (
                  /* Botón Verde HTML/CSS Nativo ubicado en la parte inferior derecha con esquina superior izquierda redondeada */
                  <div className="absolute z-10 bottom-0 right-0 left-12 sm:left-16 bg-[#1fa33f] text-white py-3 px-4 sm:px-5 flex items-center gap-3.5 rounded-tl-[32px] shadow-2xl transition-all duration-300 group-hover:bg-[#198d36] group-hover:shadow-emerald-900/40">
                    <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center shrink-0 p-1 shadow-md">
                      <Image
                        src={card.badgeIcon}
                        alt="Icono del servicio"
                        fill
                        quality={100}
                        className="object-contain p-1"
                      />
                    </div>

                    <div className="font-extrabold text-sm sm:text-base leading-tight text-white font-display tracking-tight pr-2">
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
