'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { Sun, Compass, Layers, Check } from 'lucide-react';

interface PanelesKitsFeatureCard {
  id: number;
  title: string;
  image: string;
  description: string;
  details: string[];
  icon: React.ElementType;
}

const PANELES_KITS_FEATURE_CARDS: PanelesKitsFeatureCard[] = [
  {
    id: 1,
    title: 'Asesoría y consultoría en energía solar',
    image: '/images/paneles-kits-carrusel-1.png',
    icon: Sun,
    description:
      'Brindamos orientación técnica para identificar las mejores alternativas de energía solar según las necesidades de consumo, ubicación y características de cada proyecto.',
    details: [
      'Análisis de necesidades energéticas y perfil de consumo.',
      'Evaluación de alternativas On-Grid, Off-Grid e Híbridas.',
      'Proyección de ahorro energético y retorno de inversión.',
    ],
  },
  {
    id: 2,
    title: 'Estudio y evaluación del sitio',
    image: '/images/paneles-kits-carrusel-2.png',
    icon: Compass,
    description:
      'Realizamos una evaluación previa del lugar de instalación, considerando la radiación solar, orientación, inclinación, sombras, condiciones del terreno e infraestructura.',
    details: [
      'Medición de radiación solar, orientación e inclinación óptima.',
      'Análisis de sombras cercanas en cubierta o terreno.',
      'Estimación realista de generación energética anual.',
    ],
  },
  {
    id: 3,
    title: 'Diseño y dimensionamiento de sistemas fotovoltaicos',
    image: '/images/paneles-kits-carrusel-3.png',
    icon: Layers,
    description:
      'Diseñamos sistemas solares adaptados al consumo energético de hogares, empresas, industrias y zonas rurales, definiendo la capacidad y componentes necesarios.',
    details: [
      'Cálculo exacto de potencia pico (kWp) y banco de baterías.',
      'Selección de inversores, controladores MPPT y protecciones.',
      'Planos unifilares y diseño estructural bajo normativa RETIE.',
    ],
  },
];

export function InteractivePanelesKitsCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(PANELES_KITS_FEATURE_CARDS);

  const toggleCard = (id: number) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            const isActive = activeCardId === card.id;

            return (
              <div
                key={card.id}
                onClick={() => toggleCard(card.id)}
                className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group aspect-[4/4.3] bg-gray-900 border border-gray-100 select-none"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  unoptimized
                  priority
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover object-center transition-all duration-500 ${
                    isActive ? 'scale-105 blur-[2px] brightness-[0.22]' : 'group-hover:scale-105'
                  }`}
                />

                {!isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Green Pill Badge at Bottom Left */}
                    <div className="absolute bottom-3 left-3 right-10 sm:right-12 z-10">
                      <div className="bg-[#0d9448] group-hover:bg-[#0a7a3b] text-white rounded-r-2xl rounded-tl-2xl rounded-bl-md p-3 sm:p-3.5 shadow-lg flex items-center gap-3 transition-colors duration-300">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-inner">
                          <Icon className="w-5 h-5 text-[#0d9448]" />
                        </div>
                        <h3 className="font-bold text-sm sm:text-base leading-snug text-white font-display">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </>
                )}

                {/* In-card Dark Interactive Overlay when clicked */}
                {isActive && (
                  <div className="absolute inset-0 z-20 p-6 sm:p-7 flex flex-col justify-between bg-black/75 backdrop-blur-sm text-white animate-in fade-in duration-200">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-emerald-950/90 border border-emerald-500/40 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-emerald-400" />
                        </div>
                        <h3 className="font-bold text-lg sm:text-xl leading-snug text-white font-display">
                          {card.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                        {card.description}
                      </p>

                      <div className="border-t border-white/15 pt-3.5 space-y-2">
                        {card.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-100">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                        HAZ CLIC PARA VOLVER
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
