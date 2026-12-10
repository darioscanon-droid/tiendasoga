'use client';

import React, { useState } from 'react';
import { Leaf, ArrowRight, ShieldCheck, CheckCircle2, Award, Zap, PhoneCall, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FultonFeatureCard {
  id: number;
  title: string;
  items: string[];
  iconType: 'house' | 'shield';
  highlightText: string;
}

const FULTON_CARDS: FultonFeatureCard[] = [
  {
    id: 1,
    title: 'Consultoria Profesional',
    iconType: 'house',
    highlightText: 'Asesoría técnica y especificación intrínseca para zonas explosivas.',
    items: [
      'Asesoría Técnica de Alto Nivel',
      'Durabilidad extrema',
      'Máximo Rendimiento Garantizado',
      'Un diseño elegantes y modernos',
    ],
  },
  {
    id: 2,
    title: 'Respaldo Técnico',
    iconType: 'shield',
    highlightText: 'Cumplimiento normativo ATEX, HazLoc y estándares internacionales.',
    items: [
      'Respaldo Técnico y Prestigio',
      'Solidez en cada Vatio',
      'Fácil instalación',
      'Energía como Motor de Desarrollo',
    ],
  },
];

interface FultonDualCardsSectionProps {
  secondCardTitle?: string;
}

export function FultonDualCardsSection({ secondCardTitle }: FultonDualCardsSectionProps = {}) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const cards = FULTON_CARDS.map((card) =>
    card.id === 2 && secondCardTitle ? { ...card, title: secondCardTitle } : card
  );

  return (
    <section className="py-12 sm:py-16 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid de 2 Tarjetas Panorámicas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card) => {
            const isHovered = hoveredCard === card.id;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`relative rounded-3xl overflow-hidden p-7 sm:p-9 transition-all duration-500 shadow-xl border cursor-pointer select-none group flex flex-col justify-between min-h-[290px] ${
                  isHovered
                    ? 'shadow-2xl shadow-emerald-950/20 -translate-y-1.5 border-emerald-500/60'
                    : 'border-emerald-900/20 hover:border-emerald-700/50'
                }`}
                style={{
                  background: 'linear-gradient(135deg, #1c3228 0%, #172c23 45%, #2a3c35 100%)',
                }}
              >
                {/* SVG Decorativo de Fondo: Ondas fluidas como en la imagen */}
                <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
                  <svg
                    viewBox="0 0 500 280"
                    preserveAspectRatio="none"
                    className="w-full h-full object-cover"
                  >
                    <path
                      d="M0,280 C150,220 220,290 350,200 C430,140 480,210 500,160 L500,280 L0,280 Z"
                      fill="rgba(255, 255, 255, 0.08)"
                    />
                    <path
                      d="M0,280 C120,240 280,260 380,170 C440,110 490,150 500,130 L500,280 L0,280 Z"
                      fill="rgba(255, 255, 255, 0.05)"
                    />
                    <circle cx="120" cy="180" r="140" fill="rgba(34, 197, 94, 0.04)" />
                  </svg>
                </div>

                {/* Brillo sutil superior en hover */}
                <div
                  className={`absolute top-0 right-0 w-80 h-40 bg-gradient-to-bl from-emerald-400/10 via-transparent to-transparent pointer-events-none transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Contenido Principal */}
                <div className="relative z-10 space-y-6">
                  {/* Encabezado: Ícono Circular con Borde Punteado + Título */}
                  <div className="flex items-center gap-4">
                    {/* Ícono Circular */}
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400/80 bg-[#142920] flex items-center justify-center p-1.5 shadow-lg group-hover:scale-105 group-hover:border-emerald-300 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                          {card.iconType === 'house' ? (
                            <svg className="w-6 h-6 fill-current text-emerald-400" viewBox="0 0 24 24">
                              <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm4 15h-2v-4h-4v4H8v-7.81l4-3.6 4 3.6V18z" />
                              <circle cx="17" cy="8" r="2.5" fill="currentColor" opacity="0.6" />
                            </svg>
                          ) : (
                            <svg className="w-6 h-6 fill-current text-emerald-400" viewBox="0 0 24 24">
                              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                            </svg>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Título de la Tarjeta */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  {/* Lista de 4 Elementos con Ícono de Hoja Verde */}
                  <div className="space-y-3.5 pt-1">
                    {card.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        {/* Hoja verde estilizada idéntica a la imagen */}
                        <svg className="w-4 h-4 text-emerald-400 fill-emerald-400 shrink-0" viewBox="0 0 24 24">
                          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                        </svg>
                        <span className="text-sm sm:text-base font-semibold text-gray-200 tracking-tight leading-snug group-hover:text-white transition-colors">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pie de Tarjeta con botón de acción expandible */}
                <div className="relative z-10 pt-6 mt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-emerald-300/80 font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span>Garantía & Soporte SOGA</span>
                  </span>

                  <a href="#contact" className="inline-flex">
                    <span className="text-xs font-bold text-white bg-emerald-600/80 hover:bg-emerald-500 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all duration-300 group-hover:shadow-md">
                      <span>Cotizar</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
