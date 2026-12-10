'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import { 
  Sparkles, 
  Recycle, 
  ShieldCheck, 
  CheckCircle2, 
  Droplets, 
  Bug, 
  Trash2, 
  FileCheck2 
} from 'lucide-react';

interface SaneamientoCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  badgeIcon: string;
  desc: string;
  highlights: string[];
}

const SANEAMIENTO_CARDS: SaneamientoCardInfo[] = [
  {
    id: 1,
    title: 'Diagnóstico Sanitario Inicial',
    badgeLines: ['Diagnóstico', 'Sanitario Inicial'],
    frontImage: '/images/saneamiento-pristine-1.png',
    frontAlt: 'Diagnóstico Sanitario Inicial SOGA Muestreo de Suelo y Agua',
    badgeIcon: '/images/auditoria-clean-icon-1.png',
    desc: 'Levantamiento de línea base higiénico-sanitaria in situ. Inspeccionamos fuentes de abastecimiento de agua, estado de redes, áreas de almacenamiento y cumplimiento del Decreto 3075 de 1997 / Resolución 2674 de 2013.',
    highlights: [
      'Muestreo fisicoquímico y microbiológico de agua potable.',
      'Inspección de condiciones locativas y focos de contaminación.',
      'Evaluación de cumplimiento sanitario previo a visitas del INVIMA.',
    ],
  },
  {
    id: 2,
    title: 'Gestión Integral de Residuos',
    badgeLines: ['Gestión Integral de', 'Residuos'],
    frontImage: '/images/saneamiento-pristine-2.png',
    frontAlt: 'Gestión Integral de Residuos y PTAR SOGA',
    badgeIcon: '/images/auditoria-clean-icon-2.png',
    desc: 'Estructuración e implementación de los programas de manejo de residuos sólidos y vertimientos líquidos (PTAR / PTARI), optimizando trenes de tratamiento y garantizando el cumplimiento de la Resolución 0631 de vertimientos.',
    highlights: [
      'Caracterización y aforo de vertimientos domésticos e industriales.',
      'Rutas sanitarias de recolección interna y puntos ecológicos.',
      'Control de efluentes, trampas de grasas y pozos sépticos.',
    ],
  },
  {
    id: 3,
    title: 'Auditoría de Cumplimiento',
    badgeLines: ['Auditoría de', 'Cumplimiento'],
    frontImage: '/images/saneamiento-pristine-3.png',
    frontAlt: 'Auditoría de Cumplimiento Sanitario Empresarial SOGA',
    badgeIcon: '/images/auditoria-clean-icon-3.png',
    desc: 'Auditoría técnica rigurosa de los 4 programas obligatorios del Plan de Saneamiento Básico: Limpieza y Desinfección, Control Integral de Plagas (MIP), Manejo de Residuos y Calidad de Agua Potable.',
    highlights: [
      'Verificación documental de fichas técnicas y certificados de fumigación.',
      'Control de registros de lavado y desinfección de tanques de reserva.',
      'Informe pericial con plan de acción correctivo inmediato.',
    ],
  },
];

export function InteractiveSaneamientoCards() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(SANEAMIENTO_CARDS);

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
              <div className="relative aspect-[263/385] w-full overflow-hidden">
                {/* Imagen HD ultra nítida y real sin distorsión */}
                <Image
                  src={card.frontImage}
                  alt={card.frontAlt}
                  fill
                  quality={100}
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />

                {isActive ? (
                  /* Vista Activa Oscura con Texto e Icono */
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-start space-y-3.5 text-white animate-in fade-in duration-300 z-20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        {card.id === 1 && <Droplets className="w-6 h-6 text-emerald-400" />}
                        {card.id === 2 && <Recycle className="w-6 h-6 text-emerald-400" />}
                        {card.id === 3 && <FileCheck2 className="w-6 h-6 text-emerald-400" />}
                      </div>
                      <h4 className="text-base sm:text-lg font-black font-display leading-tight text-emerald-400">
                        {card.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                      {card.desc}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                        Aspectos Destacados:
                      </p>
                      <ul className="space-y-1">
                        {card.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <span className="inline-block py-1.5 px-3 rounded-lg bg-emerald-600/90 text-white font-bold text-[11px] tracking-wide">
                        Click para cerrar
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Botón Verde Asimétrico Nativo (Píldora con Icono y Texto en 2 líneas) */
                  <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
                    <div className="w-full bg-[#1da043] rounded-tl-[32px] pt-3.5 pb-4 px-4 flex items-center gap-3.5 shadow-lg border-t-2 border-r-2 border-emerald-400/30 group-hover:bg-[#188a39] transition-colors duration-300">
                      {/* Círculo Blanco con Ícono */}
                      <div className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 p-1">
                        <div className="relative w-8 h-8">
                          <Image
                            src={card.badgeIcon}
                            alt={card.title}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>

                      {/* Texto del Botón Verde en 2 líneas */}
                      <div className="flex flex-col text-white leading-tight font-extrabold text-[13px] sm:text-[14px] tracking-tight">
                        {card.badgeLines.map((line, i) => (
                          <span key={i}>{line}</span>
                        ))}
                      </div>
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
