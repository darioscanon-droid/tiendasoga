'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  Trash2,
  Package,
  Recycle,
  ClipboardCheck,
  Signpost,
  Warehouse,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ReciclajeServiceCard {
  id: number;
  title: string;
  badgeEmoji: string;
  badgeText: string;
  imageSrc: string;
  iconType: 'trash' | 'package' | 'recycle' | 'clipboard' | 'signpost' | 'warehouse';
  description: string;
  expandedDetails: string[];
}

const RECICLAJE_CAROUSEL_CARDS: ReciclajeServiceCard[] = [
  {
    id: 1,
    title: 'Canecas en acero inoxidable',
    badgeEmoji: '🗑️',
    badgeText: 'Alta Durabilidad',
    imageSrc: '/images/eco-reciclaje-1.jpg',
    iconType: 'trash',
    description:
      'Suministro de canecas resistentes y funcionales para la recolección y clasificación de residuos en oficinas, empresas, instituciones y espacios públicos.',
    expandedDetails: [
      'Acero inoxidable de alta resistencia a la corrosión y uso intensivo.',
      'Diseño moderno con tapas codificadas por color para separación en la fuente.',
      'Ideales para edificios corporativos, clínicas, hoteles y centros comerciales.',
      'Disponibles en módulos individuales, dobles, triples y cuádruples.',
    ],
  },
  {
    id: 2,
    title: 'Canecas plásticas y contenedores',
    badgeEmoji: '📦',
    badgeText: 'Múltiples Capacidades',
    imageSrc: '/images/eco-reciclaje-2.jpg',
    iconType: 'package',
    description:
      'Soluciones para almacenamiento y recolección de residuos aprovechables, ordinarios y orgánicos en diferentes capacidades.',
    expandedDetails: [
      'Contenedores con ruedas de alta resistencia (120 L, 240 L, 360 L, 660 L y 1100 L).',
      'Polietileno de alta densidad (HDPE) con protección UV para exterior.',
      'Código de colores conforme a la Resolución 2184 de 2019.',
      'Fácil lavado, desinfección y traslado en áreas operativas.',
    ],
  },
  {
    id: 3,
    title: 'Puntos ecológicos',
    badgeEmoji: '♻️',
    badgeText: 'Estaciones de Reciclaje',
    imageSrc: '/images/eco-reciclaje-3.jpg',
    iconType: 'recycle',
    description:
      'Diseño y suministro de estaciones de reciclaje para facilitar la separación de residuos desde el lugar donde se generan.',
    expandedDetails: [
      'Estaciones modulares cubiertas o interiores con señalética integrada.',
      'Configuraciones adaptadas al flujo de usuarios y tipo de residuo.',
      'Fomentan la cultura de separación en la fuente en empresas y campus.',
      'Materiales durables de bajo mantenimiento para interiores y exteriores.',
    ],
  },
  {
    id: 4,
    title: 'Gestión integral de residuos',
    badgeEmoji: '📋',
    badgeText: 'Asesoría Especializada',
    imageSrc: '/images/eco-reciclaje-4.jpg',
    iconType: 'clipboard',
    description:
      'Asesoría para la clasificación, almacenamiento, aprovechamiento y disposición adecuada de residuos sólidos.',
    expandedDetails: [
      'Diagnóstico de generación y caracterización de residuos sólidos.',
      'Valorización de subproductos aprovechables y economía circular.',
      'Articulación con gestores autorizados y trazabilidad documental.',
      'Cumplimiento normativo PGIRS y reportes ambientales vigentes.',
    ],
  },
  {
    id: 5,
    title: 'Señalización y clasificación de residuos',
    badgeEmoji: '🪧',
    badgeText: 'Cultura del Reciclaje',
    imageSrc: '/images/eco-reciclaje-5.jpg',
    iconType: 'signpost',
    description:
      'Suministro de elementos visuales para identificar recipientes, orientar la separación y fortalecer la cultura del reciclaje.',
    expandedDetails: [
      'Vinilos, tableros informativos y pictogramas claros por tipo de residuo.',
      'Alineación con el código de colores nacional (blanco, negro y verde).',
      'Material educativo para jornadas de sensibilización a colaboradores.',
      'Diseño personalizado con la identidad visual de tu organización.',
    ],
  },
  {
    id: 6,
    title: 'Diseño de áreas de almacenamiento de residuos',
    badgeEmoji: '🏭',
    badgeText: 'Centros de Acopio',
    imageSrc: '/images/eco-reciclaje-6.jpg',
    iconType: 'warehouse',
    description:
      'Recomendaciones para organizar espacios de almacenamiento temporal, mejorar las condiciones de separación y facilitar el manejo de materiales.',
    expandedDetails: [
      'Distribución funcional por corrientes de residuos aprovechables, orgánicos y ordinarios.',
      'Criterios de ventilación, lavado, drenaje y señalización de seguridad.',
      'Optimización de rutas internas de recolección y evacuación.',
      'Cumplimiento de requisitos sanitarios y ambientales en cuartos de acopio.',
    ],
  },
];

export function ReciclajeCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeModalCard, setActiveModalCard] = useState<ReciclajeServiceCard | null>(null);

  const totalCards = RECICLAJE_CAROUSEL_CARDS.length;
  const displayCards = [...RECICLAJE_CAROUSEL_CARDS, ...RECICLAJE_CAROUSEL_CARDS];

  useEffect(() => {
    if (isPaused || activeModalCard !== null) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalCards);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, activeModalCard, totalCards]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalCards - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  };

  const renderBadgeIcon = (iconType: ReciclajeServiceCard['iconType']) => {
    switch (iconType) {
      case 'trash':
        return <Trash2 className="w-6 h-6 text-white" />;
      case 'package':
        return <Package className="w-6 h-6 text-white" />;
      case 'recycle':
        return <Recycle className="w-6 h-6 text-white" />;
      case 'clipboard':
        return <ClipboardCheck className="w-6 h-6 text-white" />;
      case 'signpost':
        return <Signpost className="w-6 h-6 text-white" />;
      case 'warehouse':
        return <Warehouse className="w-6 h-6 text-white" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section
      id="soluciones-reciclaje-bioingenieria"
      className="relative py-20 bg-[#0f291e] overflow-hidden select-none border-t border-emerald-900/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.3) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-[#10b981]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
              </svg>
              <span className="text-xs sm:text-sm font-black tracking-widest text-emerald-400 uppercase">
                NUESTRA LISTA DE SERVICIOS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Servicios Especializados que Ofrecemos
            </h2>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Reanudar movimiento' : 'Pausar movimiento'}
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/50 bg-emerald-950/40 hover:bg-emerald-800/60 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md"
              title={isPaused ? 'Reanudar movimiento automático' : 'Pausar movimiento automático'}
            >
              {isPaused ? <Play className="w-4 h-4 fill-current ml-0.5" /> : <Pause className="w-4 h-4 fill-current" />}
            </button>
            <button
              onClick={handlePrev}
              aria-label="Anterior"
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/70 hover:border-emerald-400 bg-emerald-950/50 hover:bg-emerald-800/80 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Siguiente"
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/70 hover:border-emerald-400 bg-emerald-950/50 hover:bg-emerald-800/80 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          {/* Desktop View */}
          <div className="hidden lg:block">
            <div
              className="flex gap-6 transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * ((100% + 24px) / 3)))`,
              }}
            >
              {displayCards.map((card, idx) => (
                <div
                  key={`${card.id}-desktop-${idx}`}
                  onClick={() => setActiveModalCard(card)}
                  className="w-[calc(33.333%-16px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        unoptimized
                        priority={idx < 4}
                        quality={100}
                        sizes="33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 contrast-[1.03]"
                      />
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5 group-hover:scale-110 transition-transform duration-300">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-inner">
                            {renderBadgeIcon(card.iconType)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-10 pb-6 px-6 sm:px-7 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h3>
                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          <span>{card.badgeEmoji}</span>
                          <span className="line-clamp-1">{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-4 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalCard(card);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 hover:border-emerald-500 font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm group-hover:bg-emerald-600 group-hover:text-white"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet View */}
          <div className="hidden sm:block lg:hidden">
            <div
              className="flex gap-6 transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * ((100% + 24px) / 2)))`,
              }}
            >
              {displayCards.map((card, idx) => (
                <div
                  key={`${card.id}-tablet-${idx}`}
                  onClick={() => setActiveModalCard(card)}
                  className="w-[calc(50%-12px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        unoptimized
                        quality={100}
                        sizes="50vw"
                        className="object-cover"
                      />
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-inner">
                            {renderBadgeIcon(card.iconType)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-10 pb-6 px-6 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-4 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalCard(card);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 font-bold text-xs flex items-center justify-between"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile View */}
          <div className="block sm:hidden">
            <div
              className="flex gap-4 transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% + 16px)))`,
              }}
            >
              {displayCards.map((card, idx) => (
                <div
                  key={`${card.id}-mobile-${idx}`}
                  onClick={() => setActiveModalCard(card)}
                  className="w-full flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        unoptimized
                        quality={100}
                        sizes="100vw"
                        className="object-cover"
                      />
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-inner">
                            {renderBadgeIcon(card.iconType)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-10 pb-6 px-6 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-4 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalCard(card);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 font-bold text-xs flex items-center justify-between"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicadores de Posición */}
        <div className="mt-10 flex justify-center items-center gap-2">
          {RECICLAJE_CAROUSEL_CARDS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir a la tarjeta ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-8 bg-emerald-400'
                  : 'w-2 bg-emerald-700/50 hover:bg-emerald-500'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Modal Técnico */}
      {activeModalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setActiveModalCard(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative p-6 sm:p-8 bg-gradient-to-r from-emerald-950 to-brand-dark text-white flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold block">
                  {activeModalCard.badgeEmoji} {activeModalCard.badgeText}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                  {activeModalCard.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalCard(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-emerald-700">
                  Descripción y Alcance
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  {activeModalCard.description}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-gray-900">
                  Beneficios y Especificaciones
                </h4>
                <div className="space-y-2.5">
                  {activeModalCard.expandedDetails.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Reciclaje &amp; Bioingeniería SOGA
                </span>
                <a href="#contact" onClick={() => setActiveModalCard(null)} className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full gap-2 font-bold shadow-md bg-emerald-600 hover:bg-emerald-500 text-white">
                    <span>Solicitar Cotización</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
