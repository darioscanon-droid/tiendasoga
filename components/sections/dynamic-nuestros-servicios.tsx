'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

export interface NuestrosServiciosCard {
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface NuestrosServiciosConfig {
  heading?: string;
  subheading?: string;
  bgTheme?: 'light' | 'dark';
  fontSize?: 'sm' | 'md' | 'lg' | 'xl';
  cards: NuestrosServiciosCard[];
}

export function DynamicNuestrosServicios() {
  const pathname = usePathname();
  const [config, setConfig] = useState<NuestrosServiciosConfig | null>(null);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_nuestros_servicios');
        const map = (entry?.value || {}) as Record<string, NuestrosServiciosConfig>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (found && Array.isArray(found.cards) && found.cards.some((c) => c.title)) {
          setConfig({
            heading: found.heading || 'Nuestros servicios',
            subheading: found.subheading || 'Servicios de Asesoría a nuestros clientes',
            bgTheme: found.bgTheme === 'dark' ? 'dark' : 'light',
            fontSize: found.fontSize || 'md',
            cards: found.cards.filter((c) => c && c.title),
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (!config || !config.cards.length) return null;

  const isDark = config.bgTheme === 'dark';
  const sizeClass =
    config.fontSize === 'sm'
      ? 'text-sm'
      : config.fontSize === 'lg'
        ? 'text-lg'
        : config.fontSize === 'xl'
          ? 'text-xl'
          : 'text-base';

  return (
    <section
      className={`py-16 sm:py-20 border-b ${sizeClass} ${
        isDark ? 'bg-[#142314] border-white/10 text-white' : 'bg-white border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display flex items-center justify-center gap-2.5">
            <span className="text-amber-500 text-2xl sm:text-3xl">☀️</span>
            <span>{config.heading}</span>
          </h2>
          {config.subheading && (
            <p className="text-base sm:text-lg font-bold text-emerald-700">
              {config.subheading}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.cards.map((card, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={`${card.title}-${idx}`}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl border border-gray-200 transition-all flex flex-col"
              >
                <div className="relative h-60 w-full bg-gray-100">
                  <Image
                    src={card.image || '/images/asesoria-service-1.png'}
                    alt={card.title}
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between text-center space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-brand-dark font-display">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {isExpanded && card.details.length > 0 && (
                    <ul className="text-left text-xs text-gray-700 bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200 space-y-1.5">
                      {card.details.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {card.details.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 pt-1"
                    >
                      <span>{isExpanded ? 'Ocultar detalles' : 'Ver alcance técnico'}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
