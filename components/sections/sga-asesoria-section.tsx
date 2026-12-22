'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface SgaAsesoriaCard {
  id: number;
  title: string;
  badgeText: string;
  badgeEmoji: string;
  imageSrc: string;
  iconSrc: string;
  description: string;
  expandedDetails: string[];
}

const SGA_ASESORIA_CARDS: SgaAsesoriaCard[] = [
  {
    id: 1,
    title: 'Implementación de ISO 14001:2015',
    badgeText: 'Guía completa desde cero hasta la obtención del certificado.',
    badgeEmoji: '🌍',
    imageSrc: '/images/sga-asesoria-1.png',
    iconSrc: '/images/sga-asesoria-icon-1.png',
    description:
      'Acompañamiento integral en el diseño, documentación, despliegue operativo y sensibilización del Sistema de Gestión Ambiental.',
    expandedDetails: [
      'Diagnóstico de brechas inicial (Gap Analysis) y plan de trabajo a medida.',
      'Construcción de política ambiental, objetivos y programas de gestión.',
      'Capacitación al comité líder y brigadas ambientales.',
      'Acompañamiento en la auditoría de certificación oficial.',
    ],
  },
  {
    id: 2,
    title: 'Auditorías de Cumplimiento Legal',
    badgeText: '',
    badgeEmoji: '',
    imageSrc: '/images/sga-asesoria-2.png',
    iconSrc: '/images/sga-asesoria-icon-2.png',
    description:
      'Verificación exhaustiva de permisos, licencias y normativas ambientales aplicables a nivel nacional, regional y local.',
    expandedDetails: [
      'Identificación y parametrización de la matriz de requisitos legales aplicables.',
      'Inspección in situ de evidencias de cumplimiento de vertimientos, emisiones y residuos.',
      'Evaluación del riesgo sancionatorio y cálculo de vulnerabilidad legal.',
      'Emisión de dictamen técnico con plan de acción correctivo inmediato.',
    ],
  },
  {
    id: 3,
    title: 'Gestión Integral de Residuos',
    badgeText: 'Soluciones ambientales inteligentes para empresas responsables.',
    badgeEmoji: '♻️',
    imageSrc: '/images/sga-asesoria-3.png',
    iconSrc: '/images/sga-asesoria-icon-3.png',
    description:
      'Estrategias avanzadas de economía circular, minimización de residuos en fuente y valorización para desvío de vertedero.',
    expandedDetails: [
      'Caracterización cuali-cuantitativa de corrientes aprovechables y peligrosas (RESPEL).',
      'Diseño y estandarización técnica de centros de acopio temporal.',
      'Homologación y auditoría de segunda parte a gestores autorizados.',
      'Monitoreo de metas de aprovechamiento y reducción de huella de carbono.',
    ],
  },
  {
    id: 4,
    title: 'Cálculo de Huella de Carbono e Hídrica',
    badgeText: 'Medición técnica y planes de reducción corporativos.',
    badgeEmoji: '🛠️',
    imageSrc: '/images/sga-asesoria-4.png',
    iconSrc: '/images/sga-asesoria-icon-4.png',
    description:
      'Cuantificación de emisiones directas e indirectas de GEI (Alcances 1, 2 y 3) e inventario del consumo hídrico bajo estándares internacionales ISO 14064 e ISO 14046.',
    expandedDetails: [
      'Delimitación de los límites organizacionales y operacionales de la empresa.',
      'Cálculo de factores de emisión y balance hídrico de los procesos clave.',
      'Estructuración de la hoja de ruta hacia la carbono neutralidad.',
      'Informe técnico verificable para licitaciones y sellos de sostenibilidad.',
    ],
  },
  {
    id: 5,
    title: 'Trámites ambientales',
    badgeText: 'Gestión ambiental y SST con responsabilidad y experiencia.',
    badgeEmoji: '🌱',
    imageSrc: '/images/sga-asesoria-5.png',
    iconSrc: '/images/sga-asesoria-icon-5.png',
    description:
      'Gestión integral ante autoridades ambientales (ANLA, CAR, Secretarías de Ambiente) para permisos de vertimientos, concesiones de aguas, emisiones y planes de manejo.',
    expandedDetails: [
      'Elaboración y radicación del expediente técnico normativo.',
      'Atención especializada a visitas de inspección y control de la autoridad.',
      'Sustentación técnica y respuesta a conceptos o requerimientos oficiales.',
      'Seguimiento legal continuo hasta la obtención de resoluciones favorables.',
    ],
  },
];

export function SgaAsesoriaSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || SGA_ASESORIA_CARDS.length <= 1) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % SGA_ASESORIA_CARDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const orderedCards = [
    ...SGA_ASESORIA_CARDS.slice(startIndex),
    ...SGA_ASESORIA_CARDS.slice(0, startIndex),
  ];

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-20 bg-[#142314] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Play/Prev/Next controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="text-amber-400 text-2xl">☀️</span>
              <span className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-emerald-400">
                Nuestros servicios
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight">
              Servicios de Asesoría a nuestros clientes
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pausar carrusel' : 'Reproducir carrusel'}
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-emerald-400 flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setStartIndex((prev) => (prev - 1 + SGA_ASESORIA_CARDS.length) % SGA_ASESORIA_CARDS.length)
              }
              aria-label="Anterior"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % SGA_ASESORIA_CARDS.length)}
              aria-label="Siguiente"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5 Interactive Dynamic Cards Grid (Responsive Grid 3 cols desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {orderedCards.slice(0, 3).map((card) => {
            const isExpanded = expandedId === card.id;

            return (
              <div
                key={card.id}
                className="group bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Upper Photo with Floating Circular Icon */}
                <div className="relative aspect-[232/175] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={95}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Circular Icon overlapping bottom center */}
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10 w-16 h-16 rounded-full overflow-hidden shadow-lg border-2 border-white bg-white group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={card.iconSrc}
                      alt={card.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="pt-10 pb-6 px-6 sm:px-7 flex-1 flex flex-col justify-between space-y-4 text-center">
                  <div className="space-y-3">
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 font-display group-hover:text-emerald-700 transition-colors">
                      {card.title}
                    </h3>

                    {/* Badge / Short Subtitle if present */}
                    {card.badgeText && (
                      <div className="text-xs text-gray-700 font-semibold flex items-center justify-center gap-1.5 leading-snug">
                        <span>{card.badgeEmoji}</span>
                        <span>{card.badgeText}</span>
                      </div>
                    )}

                    {/* Main Description */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      {card.description}
                    </p>

                    {/* Dynamic Accordion Panel */}
                    {isExpanded && (
                      <div className="pt-3 border-t border-gray-100 text-left space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                        <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                          Entregables y Metodología:
                        </span>
                        <ul className="space-y-1.5">
                          {card.expandedDetails.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-gray-700 font-medium">
                              <span className="text-emerald-600 text-xs shrink-0 mt-0.5">✔</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Interactive Button */}
                  <div className="pt-3">
                    <button
                      onClick={() => toggleExpand(card.id)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-emerald-200/60"
                    >
                      <span>{isExpanded ? 'Ver menos' : 'Leer más'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
