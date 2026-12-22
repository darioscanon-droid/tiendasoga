'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface AsesoriaCard {
  id: number;
  title: string;
  badgeText: string;
  badgeEmoji: string;
  imageSrc: string;
  iconSrc: string;
  description: string;
  expandedDetails: string[];
}

const ASESORIA_CARDS: AsesoriaCard[] = [
  {
    id: 1,
    title: 'Elaboración de PGIRS',
    badgeText: 'Diseño a medida del Plan de Gestión Integral de Residuos Sólidos.',
    badgeEmoji: '🌍',
    imageSrc: '/images/asesoria-service-1.png',
    iconSrc: '/images/asesoria-icon-1.png',
    description:
      'Formulación estratégica y cuantitativa del plan adaptado a los procesos operativos de su compañía, asegurando el cumplimiento legal y minimización de huella ambiental.',
    expandedDetails: [
      'Línea base y diagnóstico inicial de corrientes generadas.',
      'Definición de metas de aprovechamiento y valorización.',
      'Planes de contingencia y protocolos operativos de manejo.',
      'Acompañamiento en radicación ante autoridad ambiental.',
    ],
  },
  {
    id: 2,
    title: 'Caracterización de Residuos',
    badgeText: '',
    badgeEmoji: '',
    imageSrc: '/images/asesoria-service-2.png',
    iconSrc: '/images/asesoria-icon-2.png',
    description:
      'Análisis físico-químico para determinar la peligrosidad y potencial de aprovechamiento de los materiales residuales.',
    expandedDetails: [
      'Muestreo representativo bajo normas técnicas aplicables.',
      'Ensayos de lixiviación, inflamabilidad, reactividad y toxicidad (CRETIB).',
      'Matriz de compatibilidad para almacenamiento seguro.',
      'Identificación de oportunidades de economía circular.',
    ],
  },
  {
    id: 3,
    title: 'Auditoría de Segunda Parte',
    badgeText: 'Inspección técnica a sus proveedores de residuos para evitar sanciones solidarias.',
    badgeEmoji: '♻️',
    imageSrc: '/images/asesoria-service-3.png',
    iconSrc: '/images/asesoria-icon-3.png',
    description:
      'Verificación in situ de licencias, capacidades de tratamiento, transporte y disposición final de gestores ambientales autorizados.',
    expandedDetails: [
      'Auditoría a plantas de incineración, celdas de seguridad y recicladores.',
      'Validación de manifiestos y certificados de disposición final.',
      'Blindaje legal y mitigación de responsabilidad solidaria empresarial.',
      'Emisión de informe técnico y semáforo de proveedores calificados.',
    ],
  },
  {
    id: 4,
    title: 'Gestión de Residuos Peligrosos',
    badgeText: 'Diseño de rutas de evacuación y protocolos de seguridad para sustancias químicas o biológicas.',
    badgeEmoji: '🛠️',
    imageSrc: '/images/asesoria-service-4.png',
    iconSrc: '/images/asesoria-icon-4.png',
    description:
      'Acompañamiento especializado en el manejo integral de RESPEL, almacenamiento bajo norma, rotulado según SGA y planes de contingencia para emergencias.',
    expandedDetails: [
      'Diseño y señalización técnica del centro de acopio temporal.',
      'Elaboración de fichas de datos de seguridad (FDS/HDS) y tarjetas de emergencia.',
      'Capacitación al personal en manipulación segura y kit antiderrame.',
      'Reporte y seguimiento ante el Registro de Generadores de RESPEL.',
    ],
  },
  {
    id: 5,
    title: 'Reportes de Sostenibilidad',
    badgeText: 'Cálculo de indicadores (huella de carbono asociada a residuos y tasas de desvío de vertederos).',
    badgeEmoji: '♻️',
    imageSrc: '/images/asesoria-service-5.png',
    iconSrc: '/images/asesoria-icon-5.png',
    description:
      'Monitoreo ambiental cuantitativo y elaboración de balances de masa para certificar los avances en economía circular y reducción de huella de carbono corporativa.',
    expandedDetails: [
      'Cálculo de la tasa de aprovechamiento y desvío de vertederos (% Landfill Diversion).',
      'Estimación de emisiones evitadas de GEI (Gases de Efecto Invernadero).',
      'Informes alineados con estándares GRI (Global Reporting Initiative).',
      'Certificados de sostenibilidad para auditorías y licitaciones.',
    ],
  },
  {
    id: 6,
    title: 'Outsourcing Ambiental',
    badgeText: 'Gestión interna directa y supervisión del personal de limpieza y mantenimiento.',
    badgeEmoji: '🌱',
    imageSrc: '/images/asesoria-service-6.png',
    iconSrc: '/images/asesoria-icon-6.png',
    description:
      'Delegación técnica de la administración del sistema ambiental a ingenieros residentes SOGA, garantizando el cumplimiento continuo del ciclo PHVA.',
    expandedDetails: [
      'Ingeniero ambiental o tecnólogo asignado a sus instalaciones.',
      'Supervisión y control diario en centros de acopio y separación en la fuente.',
      'Gestión de trámites, permisos y salvoconductos con la autoridad ambiental.',
      'Auditorías internas periódicas de mejora continua y cierre de no conformidades.',
    ],
  },
];

export function AsesoriaServicesSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || ASESORIA_CARDS.length <= 1) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % ASESORIA_CARDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const orderedCards = [
    ...ASESORIA_CARDS.slice(startIndex),
    ...ASESORIA_CARDS.slice(0, startIndex),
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
                setStartIndex((prev) => (prev - 1 + ASESORIA_CARDS.length) % ASESORIA_CARDS.length)
              }
              aria-label="Anterior"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % ASESORIA_CARDS.length)}
              aria-label="Siguiente"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Interactive Dynamic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {orderedCards.slice(0, 3).map((card) => {
            const isExpanded = expandedId === card.id;

            return (
              <div
                key={card.id}
                className="group bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Upper Photo with Floating Circular Icon */}
                <div className="relative aspect-[205/170] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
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
