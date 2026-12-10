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
  Droplets,
  ShieldCheck,
  AlertTriangle,
  ClipboardCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AbsorbenteCard {
  id: number;
  title: string;
  badgeEmoji: string;
  badgeText: string;
  imageSrc: string;
  description: string;
  iconType: 'droplets' | 'shield' | 'spill' | 'clipboard';
  expandedDetails: string[];
}

const ABSORBENTES_CAROUSEL_CARDS: AbsorbenteCard[] = [
  {
    id: 1,
    title: 'Absorbentes industriales',
    badgeEmoji: '💧',
    badgeText: 'Aceites & Hidrocarburos',
    imageSrc: '/images/absorbentes-carrusel-1.png',
    iconType: 'droplets',
    description:
      'Productos para absorber aceites, hidrocarburos y líquidos industriales.',
    expandedDetails: [
      'Paños y rollos de microfibra de polipropileno con tecnología de máxima retención.',
      'Capacidad de absorción superior: retienen de 15 a 20 veces su peso en líquidos.',
      'Material oleofílico e hidrófobo: absorbe aceites y combustibles sin saturarse con agua.',
      'Ideal para talleres mecánicos, plantas industriales, muelles y líneas de producción.',
    ],
  },
  {
    id: 2,
    title: 'Control y contención',
    badgeEmoji: '🛡️',
    badgeText: 'Barreras & Cordones',
    imageSrc: '/images/absorbentes-carrusel-2.png',
    iconType: 'shield',
    description:
      'Barreras y cordones absorbentes para evitar la propagación de derrames.',
    expandedDetails: [
      'Cordones absorbentes flexibles para rodear fugas en pisos y bases de maquinaria.',
      'Barreras perimetrales que previenen el ingreso de contaminantes a desagües y sumideros.',
      'Estructura moldeable y de fácil tendido para acordonar zonas críticas en minutos.',
      'Disponibles en medidas estándar para solventes, hidrocarburos y químicos agresivos.',
    ],
  },
  {
    id: 3,
    title: 'Kits para emergencias',
    badgeEmoji: '⚠️',
    badgeText: 'Respuesta Inmediata',
    imageSrc: '/images/absorbentes-carrusel-3.png',
    iconType: 'spill',
    description:
      'Equipos preparados para responder rápidamente ante derrames.',
    expandedDetails: [
      'Estaciones móviles y portátiles en contenedores rodantes de alta durabilidad.',
      'Dotación integral: paños, cordones, material particulado absorbente y bolsas amarillas.',
      'Incluye elementos de protección personal (EPP): guantes de nitrilo y gafas de seguridad.',
      'Conformidad con el Decreto 1076 de 2015 para auditorías y planes de emergencia industrial.',
    ],
  },
  {
    id: 4,
    title: 'Asesoría especializada',
    badgeEmoji: '📋',
    badgeText: 'Ingeniería SOGA',
    imageSrc: '/images/absorbentes-carrusel-4.png',
    iconType: 'clipboard',
    description:
      'Te ayudamos a seleccionar los absorbentes adecuados según el tipo de líquido y las condiciones de tu operación.',
    expandedDetails: [
      'Análisis técnico de matrices de sustancias peligrosas y hojas de datos de seguridad (SDS).',
      'Cálculo de volumen potencial de derrame y dimensionamiento de kits por área.',
      'Entrenamiento práctico y capacitación para brigadas de emergencia en planta.',
      'Acompañamiento profesional continuo para asegurar el cumplimiento normativo ambiental.',
    ],
  },
  {
    id: 5,
    title: 'Prevención y protección de áreas',
    badgeEmoji: '🛡️',
    badgeText: 'Seguridad en Superficies',
    imageSrc: '/images/absorbentes-carrusel-5.png',
    iconType: 'shield',
    description:
      'Productos para proteger superficies, prevenir acumulaciones de líquidos y reducir riesgos de resbalones y contaminación.',
    expandedDetails: [
      'Tapetes y rollos absorbentes para zonas de alto tráfico peatonal y montacargas.',
      'Prevención activa de caídas, resbalones y dispersión de aceites en pasillos y puestos de trabajo.',
      'Respaldo antideslizante que mantiene el material firme sin ondulaciones ni filtraciones.',
      'Optimización de orden y aseo industrial conforme a metodologías 5S y normas de seguridad ocupacional.',
    ],
  },
  {
    id: 6,
    title: 'Asesoría y selección de absorbentes',
    badgeEmoji: '📋',
    badgeText: 'Diagnóstico & Selección',
    imageSrc: '/images/absorbentes-carrusel-6.png',
    iconType: 'clipboard',
    description:
      'Orientación para elegir el producto adecuado según el tipo de líquido, el entorno de trabajo y las necesidades de cada operación.',
    expandedDetails: [
      'Inspección técnica in situ de áreas críticas de almacenamiento, mezcla y trasvase de fluidos.',
      'Clasificación precisa entre absorbentes oleofílicos, universales y para químicos agresivos.',
      'Dimensionamiento del inventario óptimo de seguridad y estaciones de emergencia por planta.',
      'Capacitación vivencial para cuadrillas en uso eficiente y correcta disposición final de absorbentes.',
    ],
  },
];

export function AbsorbentesCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeModalCard, setActiveModalCard] = useState<AbsorbenteCard | null>(null);

  const totalCards = ABSORBENTES_CAROUSEL_CARDS.length;
  // Doble lista para desplazamiento circular infinito sin espacios vacíos
  const displayCards = [...ABSORBENTES_CAROUSEL_CARDS, ...ABSORBENTES_CAROUSEL_CARDS];

  // Auto-play movimiento automático cada 3.5s con animación continua y pausa en hover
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

  const renderBadgeIcon = (iconType: AbsorbenteCard['iconType']) => {
    switch (iconType) {
      case 'droplets':
        return <Droplets className="w-6 h-6 text-white" />;
      case 'shield':
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case 'spill':
        return <AlertTriangle className="w-6 h-6 text-white" />;
      case 'clipboard':
        return <ClipboardCheck className="w-6 h-6 text-white" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section
      id="soluciones-absorbentes"
      className="relative py-20 bg-[#0f291e] overflow-hidden select-none border-t border-emerald-900/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Lighting & Subtle Texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.3) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row with Title and Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            {/* Leaves Icon + Subtitle */}
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#10b981]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
              </svg>
              <span className="text-xs sm:text-sm font-black tracking-widest text-emerald-400 uppercase">
                NUESTRA LISTA DE SERVICIOS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Servicios Especializados que Ofrecemos
            </h2>
          </div>

          {/* Carousel Arrows & Auto-play indicator */}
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

        {/* Carousel Slider Container con animación de desplazamiento suave */}
        <div className="overflow-hidden">
          {/* Desktop View: 3 cards visibles a la vez con desplazamiento suave */}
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
                    {/* Top Image Box */}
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

                      {/* Icon Badge overlapping bottom of image with dashed ring */}
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5 group-hover:scale-110 transition-transform duration-300">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-inner">
                            {renderBadgeIcon(card.iconType)}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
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

                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Button */}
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

          {/* Tablet View: 2 cards visibles a la vez */}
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
                  className="w-[calc(50%-12px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm cursor-pointer"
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
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5 group-hover:scale-110 transition-transform duration-300">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-inner">
                            {renderBadgeIcon(card.iconType)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-10 pb-6 px-6 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h3>
                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          <span>{card.badgeEmoji}</span>
                          <span className="line-clamp-1">{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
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
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 hover:border-emerald-500 font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile View: 1 card visible a la vez */}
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
                  className="w-full flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 flex flex-col justify-between overflow-hidden group backdrop-blur-sm cursor-pointer"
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
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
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
                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          <span>{card.badgeEmoji}</span>
                          <span className="line-clamp-1">{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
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

        {/* Indicadores de Posición en la parte inferior */}
        <div className="mt-10 flex justify-center items-center gap-2">
          {ABSORBENTES_CAROUSEL_CARDS.map((_, idx) => (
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

      {/* Modal Técnico con Especificaciones Completas */}
      {activeModalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setActiveModalCard(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del Modal */}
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

            {/* Contenido del Modal */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-emerald-700">
                  Descripción Técnica y Alcance Operativo
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  {activeModalCard.description}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-gray-900">
                  Especificaciones Técnicas Incluidas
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

              {/* Botón CTA dentro del Modal */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Cumplimiento normativo ambiental Decreto 1076 de 2015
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
