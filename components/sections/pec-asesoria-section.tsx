'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface PecAsesoriaCard {
  id: number;
  title: string;
  badgeText: string;
  badgeEmoji: string;
  imageSrc: string;
  iconSrc: string;
  description: string;
  expandedDetails: string[];
}

const PEC_ASESORIA_CARDS: PecAsesoriaCard[] = [
  {
    id: 1,
    title: 'Diagnóstico de Línea Base',
    badgeText: 'Evaluación del estado actual de los sistemas de almacenamiento y conducción.',
    badgeEmoji: '🌍',
    imageSrc: '/images/pec-asesoria-1.png',
    iconSrc: '/images/pec-asesoria-icon-1.png',
    description:
      'Inspección técnica in situ para mapear condiciones de contención, integridad de tanques, tuberías y zonas de trasiego de hidrocarburos.',
    expandedDetails: [
      'Levantamiento de inventarios y puntos críticos de fuga potencial.',
      'Verificación de cubetos y sistemas de drenaje aceitoso.',
      'Evaluación de cumplimiento legal con estándares ambientales y de seguridad.',
      'Emisión de matriz de riesgos inicial con recomendaciones inmediatas.',
    ],
  },
  {
    id: 2,
    title: 'Elaboración de Mapas de Riesgo',
    badgeText: '',
    badgeEmoji: '',
    imageSrc: '/images/pec-asesoria-2.png',
    iconSrc: '/images/pec-asesoria-icon-2.png',
    description:
      'Cartografía detallada con radios de afectación y rutas de evacuación ante eventos de pérdida de contención de hidrocarburos.',
    expandedDetails: [
      'Zonificación de áreas de alta sensibilidad ambiental y social circundante.',
      'Modelación de trayectorias de escorrentía y dispersión de producto.',
      'Definición de rutas de escape y puntos de encuentro seguros.',
      'Cartografía georreferenciada lista para presentación a autoridades.',
    ],
  },
  {
    id: 3,
    title: 'Simulacros de Campo y Mesa',
    badgeText: 'Ejecución de ejercicios prácticos para evaluar la efectividad de la respuesta.',
    badgeEmoji: '♻️',
    imageSrc: '/images/pec-asesoria-3.png',
    iconSrc: '/images/pec-asesoria-icon-3.png',
    description:
      'Entrenamiento vivencial para brigadas y comité de emergencias con despliegue de barreras, bombas y material absorbente.',
    expandedDetails: [
      'Diseño del guion y escenarios operacionales imprevistos.',
      'Pruebas de tiempos de respuesta del Comando de Incidentes.',
      'Medición de destreza en manejo de kits de derrames y EPP específico.',
      'Informe de lecciones aprendidas y plan de mejora continua.',
    ],
  },
  {
    id: 4,
    title: 'Planes de contingencia contra derrames de hidrocarburos, derivados y sustancias nocivas',
    badgeText: 'Diseñamos, mejoramos y gestionamos sistemas ambientales y SST.',
    badgeEmoji: '🛠️',
    imageSrc: '/images/pec-asesoria-4.png',
    iconSrc: '/images/pec-asesoria-icon-4.png',
    description:
      'Estructuración metodológica y operativa del Plan de Emergencia y Contingencia (PEC) bajo lineamientos de la normatividad ambiental vigente.',
    expandedDetails: [
      'Definición de Niveles de Emergencia (Nivel 1, 2 y 3).',
      'Protocolos Operativos Normalizados (PON) para cada área crítica.',
      'Organigrama del Sistema de Comando de Incidentes (SCI).',
      'Estrategia de comunicación y notificación a entidades gubernamentales.',
    ],
  },
  {
    id: 5,
    title: 'Auditoría Externa de PEC',
    badgeText: 'Evaluación objetiva de planes ya existentes para identificar brechas de seguridad.',
    badgeEmoji: '♻️',
    imageSrc: '/images/pec-asesoria-5.png',
    iconSrc: '/images/pec-asesoria-icon-5.png',
    description:
      'Revisión experta de planes implementados, validación de vigencia normativa y diagnóstico de capacidad real de respuesta.',
    expandedDetails: [
      'Auditoría a la vigencia de hojas de seguridad y compatibilidad química.',
      'Inspección del estado y suficiencia de los kits antiderrame.',
      'Revisión documental para inspecciones de ANLA, CAR o secretarías de ambiente.',
      'Dictamen técnico de suficiencia operativa con semáforo de prioridades.',
    ],
  },
  {
    id: 6,
    title: 'Trámites ambientales',
    badgeText: 'Gestión ambiental y SST con responsabilidad y experiencia.',
    badgeEmoji: '🌱',
    imageSrc: '/images/pec-asesoria-6.png',
    iconSrc: '/images/pec-asesoria-icon-6.png',
    description:
      'Acompañamiento integral en radicación de planes, respuestas a requerimientos y concertación técnica ante autoridades ambientales.',
    expandedDetails: [
      'Elaboración del expediente técnico completo para radicación.',
      'Atención a visitas técnicas de la autoridad ambiental.',
      'Sustentación de descargos y aclaraciones de requerimientos.',
      'Seguimiento administrativo hasta la obtención de conceptos favorables.',
    ],
  },
];

export function PecAsesoriaSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [rowsLimit, setRowsLimit] = useState<number>(1);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const rows = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
        const entry = rows.find((s: { key?: string }) => s.key === 'service_nuestros_servicios');
        const cfg = entry?.value?.['planes-emergencia-derrames-hidrocarburos-pec'];
        if (typeof cfg?.rows === 'number') setRowsLimit(cfg.rows);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isPlaying || PEC_ASESORIA_CARDS.length <= 1) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % PEC_ASESORIA_CARDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const orderedCards = [
    ...PEC_ASESORIA_CARDS.slice(startIndex),
    ...PEC_ASESORIA_CARDS.slice(0, startIndex),
  ];
  const visibleCards = rowsLimit > 0 ? orderedCards.slice(0, rowsLimit * 3) : orderedCards;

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
                setStartIndex((prev) => (prev - 1 + PEC_ASESORIA_CARDS.length) % PEC_ASESORIA_CARDS.length)
              }
              aria-label="Anterior"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % PEC_ASESORIA_CARDS.length)}
              aria-label="Siguiente"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 6 Interactive Dynamic Cards Grid (3 columns on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCards.map((card) => {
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
