'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Leaf, RefreshCw } from 'lucide-react';

export interface WorkProcessStepInput {
  title: string;
  subtitle: string;
  image?: string;
}

export interface DynamicWorkProcessConfig {
  enabled: boolean;
  eyebrow?: string;
  heading?: string;
  steps: WorkProcessStepInput[];
}

const DEFAULT_IMAGES = [
  '/images/proceso-step-1.png',
  '/images/proceso-step-2.png',
  '/images/proceso-step-3.png',
  '/images/proceso-step-4.png',
];

export function DynamicWorkProcess() {
  const pathname = usePathname();
  const [config, setConfig] = useState<DynamicWorkProcessConfig | null>(null);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_work_process');
        const map = (entry?.value || {}) as Record<string, DynamicWorkProcessConfig>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (found && found.enabled && Array.isArray(found.steps) && found.steps.length > 0) {
          setConfig(found);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (!config || !config.enabled) return null;

  return (
    <section className="w-full bg-[#f6f9f5] border-t border-emerald-100/60 py-14 sm:py-16 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-emerald-700 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            <span>
              {(config.eyebrow || 'CONSULTORÍA')
                .replace(/\bCONSULTORIA\b/g, 'CONSULTORÍA')
                .replace(/\bConsultoria\b/g, 'Consultoría')
                .replace(/\bASESORIA\b/g, 'ASESORÍA')
                .replace(/\bAsesoria\b/g, 'Asesoría')
                .replace(/\bENERGIAS\b/g, 'ENERGÍAS')
                .replace(/\bEnergias\b/g, 'Energías')}
            </span>
          </div>
          <div className="flex justify-center">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
              <RefreshCw className="w-5 h-5" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-dark font-display leading-tight">
            {config.heading || 'Nuestro proceso de trabajo en 4 pasos claros y efectivos'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {config.steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-4">
              <div className="relative w-40 h-40 rounded-2xl bg-white shadow-md border border-gray-100 overflow-hidden flex items-center justify-center p-2">
                <Image
                  src={step.image || DEFAULT_IMAGES[idx] || DEFAULT_IMAGES[0]}
                  alt={step.title || `Paso ${idx + 1}`}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-brand-dark text-white text-[10px] font-black">
                  0{idx + 1}
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-brand-dark font-display">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{step.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
