'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export interface AsesoriaBlockItem {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  bullets: string[];
}

export function DynamicAsesoriaBlocks() {
  const pathname = usePathname();
  const [blocks, setBlocks] = useState<AsesoriaBlockItem[]>([]);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_asesoria_blocks');
        const map = (entry?.value || {}) as Record<string, AsesoriaBlockItem[]>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (Array.isArray(found)) {
          setBlocks(found.filter((b) => b && b.title));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (!blocks.length) return null;

  return (
    <>
      {blocks.map((block, idx) => (
        <section
          key={`${block.title}-${idx}`}
          className="py-20 bg-brand-cream/60 relative overflow-hidden border-b border-gray-100"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Image */}
              <div className={`lg:col-span-6 relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative mx-auto max-w-sm">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] w-full border-4 border-white group">
                    <Image
                      src={block.image || '/images/pgirs-ingeniero-planta.png'}
                      alt={block.title}
                      fill
                      unoptimized
                      quality={100}
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative */}
              <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 text-lg">🌱</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                      {(block.eyebrow || 'ASESORÍA TIENDA SOGA')
                        .replace(/\bASESORIA\b/g, 'ASESORÍA')
                        .replace(/\bAsesoria\b/g, 'Asesoría')
                        .replace(/\bCONSULTORIA\b/g, 'CONSULTORÍA')
                        .replace(/\bConsultoria\b/g, 'Consultoría')
                        .replace(/\bENERGIAS\b/g, 'ENERGÍAS')
                        .replace(/\bEnergias\b/g, 'Energías')}
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight flex items-start gap-2.5">
                    <span className="text-amber-500 text-2xl sm:text-3xl shrink-0 mt-0.5">☀️</span>
                    <span>{block.title}</span>
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                  <p>{block.description}</p>
                </div>

                <div className="rounded-2xl p-5 sm:p-6 border border-emerald-300/60 bg-emerald-50/60 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <ul className="space-y-2.5 w-full sm:w-auto">
                    {(block.bullets || [])
                      .filter(Boolean)
                      .map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800"
                        >
                          <span className="text-emerald-600 text-base">🍃</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                  </ul>

                  <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border border-emerald-400 bg-white shadow-sm shrink-0 min-w-[130px]">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex flex-col items-center justify-center text-emerald-700 text-center p-1">
                      <span className="text-[9px] font-black tracking-tighter uppercase leading-tight">
                        QUALITY
                      </span>
                      <div className="flex gap-0.5 text-amber-500 text-[8px]">★★★</div>
                      <span className="text-[7px] font-semibold tracking-tighter uppercase">
                        GUARANTEED
                      </span>
                    </div>
                    <span className="text-xs font-black text-gray-800 text-center mt-2 leading-tight">
                      Calidad de
                      <br />
                      servicio
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
