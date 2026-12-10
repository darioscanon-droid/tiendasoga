'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface BenefitCard {
  id: number;
  title: string;
  subtitle: string;
  iconSrc: string;
  hasPill?: boolean;
  actionHref?: string;
  actionText?: string;
}

const BENEFIT_CARDS: BenefitCard[] = [
  {
    id: 1,
    title: 'Escríbenos Online',
    subtitle: 'Resolvemos tu inquietud',
    iconSrc: '/images/icon-card-escribenos.png',
    actionHref: 'https://wa.me/573105742204?text=Hola%2C%20solicito%20asesor%C3%ADa%20sobre%20los%20servicios%20de%20SOGA',
    actionText: 'Escribir ahora',
  },
  {
    id: 2,
    title: 'Equipo de expertos',
    subtitle: 'Acompañamos a tu empresa',
    iconSrc: '/images/icon-card-expertos.png',
    actionHref: '#contact',
    actionText: 'Conocer equipo',
  },
  {
    id: 3,
    title: 'Herramientas modernas',
    subtitle: 'Tecnología y precisión',
    iconSrc: '/images/icon-card-herramientas.png',
    actionHref: '#contact',
    actionText: 'Ver metodología',
  },
  {
    id: 4,
    title: 'Sostenibilidad empresarial',
    subtitle: 'Comprometidos con el medio Ambiente',
    iconSrc: '/images/icon-card-sostenibilidad.png',
    hasPill: true,
    actionHref: '#contact',
    actionText: 'Impacto ambiental',
  },
];

export function PgirsBenefitsCards() {
  return (
    <section className="py-12 sm:py-16 bg-white relative overflow-hidden border-t border-gray-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BENEFIT_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.actionHref || '#contact'}
              target={card.actionHref?.startsWith('http') ? '_blank' : '_self'}
              rel={card.actionHref?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] border border-gray-100 bg-white p-6 sm:p-8 shadow-md hover:shadow-2xl hover:border-emerald-300 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[220px] overflow-hidden cursor-pointer select-none"
            >
              {/* Soft horizontal highlight bar behind icon with hover glow */}
              <div className="absolute top-8 left-0 right-0 h-14 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent group-hover:via-emerald-500/20 transition-all duration-300 pointer-events-none" />

              {/* Card Header with Icon & Optional dot badge */}
              <div className="relative z-10 flex items-start justify-between mb-6">
                <div className="relative w-14 h-14 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300">
                  <Image
                    src={card.iconSrc}
                    alt={card.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {card.hasPill ? (
                  <div className="w-5 h-5 rounded-full border-2 border-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="relative z-10 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-black text-gray-900 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    {card.title}
                  </h3>
                </div>
                {card.subtitle && (
                  <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed group-hover:text-gray-700 transition-colors">
                    {card.subtitle}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
