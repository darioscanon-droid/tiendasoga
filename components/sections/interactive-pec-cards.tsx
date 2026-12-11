'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { AlertTriangle, ShieldCheck, ShoppingCart } from 'lucide-react';

interface PecCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  badgePosition: string;
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
}

const PEC_CARDS_DATA: PecCardInfo[] = [
  {
    id: 1,
    title: 'Identificación de Escenarios de Riesgo',
    badgeLines: ['Identificación de', 'Escenarios de Riesgo'],
    badgePosition: 'bottom-0 left-0 rounded-tr-[32px]',
    frontImage: '/images/pec-crisp-1.png',
    frontAlt: 'Identificación de Escenarios de Riesgo y Barreras de Contención',
    badgeIcon: '/images/pec-badge-icon-1.png',
    desc: 'Inspección técnica de zonas vulnerables, cálculo de volúmenes de posible derrame y modelación de rutas de dispersión en suelo y cuerpos hídricos según Decreto 1076/321.',
  },
  {
    id: 2,
    title: 'Análisis de Vulnerabilidad',
    badgeLines: ['Análisis de', 'Vulnerabilidad'],
    badgePosition: 'bottom-0 left-0 right-0 sm:right-6 rounded-tr-[32px]',
    frontImage: '/images/pec-crisp-2.png',
    frontAlt: 'Análisis de Vulnerabilidad y Brigadas de Respuesta en Bodega',
    badgeIcon: '/images/pec-badge-icon-2.png',
    desc: 'Evaluación del nivel de exposición de instalaciones y recursos naturales. Estructuración de niveles de respuesta Tier 1, 2 y 3, tiempos de despliegue y protocolos operativos normalizados (PON).',
  },
  {
    id: 3,
    title: 'Asesoría en Compras Técnicas',
    badgeLines: ['Asesoría en Compras', 'Técnicas'],
    badgePosition: 'bottom-0 left-0 sm:left-auto sm:right-0 rounded-tr-[32px] sm:rounded-tr-none sm:rounded-tl-[32px]',
    frontImage: '/images/pec-crisp-3.png',
    frontAlt: 'Asesoría en Compras Técnicas y Pruebas de Absorbentes SOGA',
    badgeIcon: '/images/pec-badge-icon-3.png',
    desc: 'Dimensionamiento exacto de kits de derrame, cordones oleofílicos, paños absorbentes y equipos de protección adecuados, optimizando su presupuesto sin sobrecostos innecesarios.',
  },
];

export function InteractivePecCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(PEC_CARDS_DATA);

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
              <div className="relative aspect-[280/355] w-full overflow-hidden">
                {/* Imagen de fondo en alta resolución 100% limpia sin el botón verde impreso */}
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
                        {card.id === 1 && <AlertTriangle className="w-6 h-6 text-emerald-400" />}
                        {card.id === 2 && <ShieldCheck className="w-6 h-6 text-emerald-400" />}
                        {card.id === 3 && <ShoppingCart className="w-6 h-6 text-emerald-400" />}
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
                  /* Botón Verde HTML/CSS Nativo Nítido y Cristalino */
                  <div
                    className={`absolute z-10 ${card.badgePosition} bg-[#1fa33f] text-white py-2.5 px-4 sm:px-5 flex items-center gap-3 shadow-2xl transition-all duration-300 group-hover:bg-[#198d36] group-hover:shadow-emerald-900/40`}
                  >
                    <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center shrink-0 p-1.5 shadow-md">
                      <Image
                        src={card.badgeIcon}
                        alt="Icono del servicio"
                        fill
                        quality={100}
                        className="object-contain p-1"
                      />
                    </div>

                    <div className="font-extrabold text-xs sm:text-sm leading-tight text-white font-display tracking-tight pr-2">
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