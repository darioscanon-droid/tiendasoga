'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ArrowLeftRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ComparisonCase {
  id: string;
  title: string;
  location: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImg: string;
  afterImg: string;
  description: string;
}

const COMPARISON_CASES: ComparisonCase[] = [
  {
    id: 'case-1',
    title: 'Transformación Paisajística Residencial',
    location: 'La Calera, Cundinamarca',
    beforeLabel: 'Antes: Terreno erosionado con maleza y suelo arcilloso',
    afterLabel: 'Después: Jardín escalonado con especies nativas y riego tecnificado',
    beforeImg: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    afterImg: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
    description: 'Control de escorrentía mediante terrazas de contención en piedra y siembra de agapantos, hortensias y grama japonesa de bajo corte.',
  },
  {
    id: 'case-2',
    title: 'Cubierta Verde & Terraza Corporativa',
    location: 'El Poblado, Medellín',
    beforeLabel: 'Antes: Placa de concreto estéril con radiación solar alta',
    afterLabel: 'Después: Terraza biofílica con microclima fresco y senderos',
    beforeImg: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1200&q=80',
    afterImg: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
    description: 'Instalación de membrana drenante ultraliviana, sustrato volcánico mineralizado y especies xerófitas que redujeron la temperatura interior en 4°C.',
  },
];

export function BeforeAfterSection() {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = COMPARISON_CASES[activeCaseIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="gold" className="mb-3">
            Resultados Comprobables
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight font-display">
            El poder de la transformación: Antes y Después
          </h2>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            Desliza el control interactivo para apreciar el impacto de nuestro diseño paisajístico y la regeneración del suelo.
          </p>

          {/* Case Selector Tabs */}
          <div className="mt-6 inline-flex p-1.5 rounded-full bg-gray-100 border border-gray-200">
            {COMPARISON_CASES.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveCaseIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCaseIndex === idx
                    ? 'bg-brand-forest text-white shadow-sm'
                    : 'text-gray-600 hover:text-brand-forest'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Viewer Container */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[380px] sm:h-[480px] md:h-[540px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white cursor-ew-resize select-none"
          >
            {/* After Image (Full Background) */}
            <div className="absolute inset-0">
              <Image
                src={activeCase.afterImg}
                alt={activeCase.afterLabel}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute bottom-5 right-5 bg-brand-forest/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg border border-white/20">
                DESPUÉS (GARDON)
              </div>
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative h-full w-[1000px] max-w-none">
                <Image
                  src={activeCase.beforeImg}
                  alt={activeCase.beforeLabel}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-5 left-5 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg border border-white/20">
                ESTADO ANTERIOR
              </div>
            </div>

            {/* Divider Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-20 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center shadow-xl border-2 border-white -ml-5">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Description Card */}
          <div className="mt-8 bg-brand-cream/80 border border-brand-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold text-brand-leaf uppercase tracking-wider block">
                {activeCase.location}
              </span>
              <h4 className="text-lg font-bold text-brand-dark font-display">
                {activeCase.title}
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 max-w-2xl">
                {activeCase.description}
              </p>
            </div>
            <a href="#contact" className="shrink-0">
              <button className="px-5 py-2.5 rounded-full bg-brand-forest text-white text-xs font-bold hover:bg-brand-dark transition-colors shadow-md">
                Quiero una transformación similar
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
