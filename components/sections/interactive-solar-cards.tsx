'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sprout, SunMedium, ShieldCheck } from 'lucide-react';

interface CardInfo {
  id: number;
  title: string;
  frontImage: string;
  frontAlt: string;
  activeImage?: string;
  desc: string;
}

const CARDS_DATA: CardInfo[] = [
  {
    id: 1,
    title: 'Instalación de sistemas solares',
    frontImage: '/images/kits-carrusel-3.png',
    frontAlt: 'Instalación de sistemas solares fotovoltaicos SOGA',
    desc: 'Realizamos el montaje y conexión de sistemas fotovoltaicos, considerando las condiciones del lugar, la seguridad y el rendimiento esperado de la instalación.',
  },
  {
    id: 2,
    title: 'Soluciones de respaldo energético',
    frontImage: '/images/kits-carrusel-4.png',
    frontAlt: 'Soluciones de respaldo energético con baterías LiFePO4 e inversor solar',
    desc: 'Asesoramos en la selección de baterías y equipos para contar con energía de respaldo durante interrupciones del suministro eléctrico, según la capacidad del sistema.',
  },
  {
    id: 3,
    title: 'Puesta en marcha y acompañamiento',
    frontImage: '/images/kits-carrusel-5.png',
    frontAlt: 'Puesta en marcha y acompañamiento técnico SOGA',
    desc: 'Apoyamos la verificación y configuración de los componentes, brindando recomendaciones para el uso adecuado, mantenimiento y cuidado del sistema solar.',
  },
];

export function InteractiveSolarCards() {
  // If card 1 is open by default or toggleable
  const [activeCardId, setActiveCardId] = useState<number | null>(1);

  const handleCardClick = (id: number) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {CARDS_DATA.map((card) => {
          const isActive = activeCardId === card.id;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 border border-emerald-900/15 bg-black cursor-pointer select-none"
            >
              <div className="relative aspect-[246/365] w-full overflow-hidden">
                {/* When active, show the dark active state with title and description */}
                {isActive ? (
                  <div className="relative w-full h-full">
                    {/* Background image dimmed */}
                    <Image
                      src={card.activeImage || card.frontImage}
                      alt={card.title}
                      fill
                      quality={100}
                      className="object-cover"
                    />
                    {/* Dark gradient overlay for extreme readability */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity duration-300" />

                    {/* Content inside the card */}
                    <div className="relative z-10 p-6 sm:p-8 h-full flex flex-col justify-start space-y-4 text-white">
                      {/* Top icon and Title */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                          {card.id === 1 && <Sprout className="w-6 h-6 text-emerald-400" />}
                          {card.id === 2 && <SunMedium className="w-6 h-6 text-emerald-400" />}
                          {card.id === 3 && <ShieldCheck className="w-6 h-6 text-emerald-400" />}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white leading-tight">
                          {card.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-normal pt-2">
                        {card.desc}
                      </p>

                      {/* Floating circular active indicator */}
                      <div className="absolute right-5 top-1/2 -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-emerald-950/40">
                          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-sm" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard / Inactive Front view */
                  <div className="relative w-full h-full">
                    <Image
                      src={card.frontImage}
                      alt={card.frontAlt}
                      fill
                      quality={100}
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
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
