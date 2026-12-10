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
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface EstibaCard {
  id: number;
  title: string;
  subtitle: string;
  imageSrc: string;
  badge: string;
  description: string;
  specs: string[];
}

const ESTIBA_CARDS: EstibaCard[] = [
  {
    id: 1,
    title: 'Contención de derrames',
    subtitle: 'Estibas, cubetos y bandejas de seguridad',
    imageSrc: '/images/estiba-carrusel-1.png',
    badge: 'Contención Secundaria',
    description:
      'Estibas antiderrame, cubetos y bandejas para prevenir fugas y proteger el medio ambiente.',
    specs: [
      'Capacidad para 1, 2 y 4 tambores de 55 galones y tanques IBC / tote',
      'Fabricadas en polietileno de alta densidad (HDPE) 100% virgen',
      'Rejillas antideslizantes desmontables de fácil limpieza y tapón de drenaje',
      'Cumplimiento normativo estricto EPA 40 CFR 264.175 y estándares SPCC',
    ],
  },
  {
    id: 2,
    title: 'Atención de derrames',
    subtitle: 'Kits de emergencia y absorbentes industriales',
    imageSrc: '/images/estiba-carrusel-2.png',
    badge: 'Respuesta Inmediata',
    description:
      'Kits de emergencia, absorbentes y elementos para controlar derrames industriales.',
    specs: [
      'Kits de emergencia móviles en contenedor rodante para rápida intervención',
      'Paños, rollos, cordones oleofílicos y almohadillas de absorción instantánea',
      'Material hidrófobo de alto rendimiento que repele el agua y atrapa hidrocarburos',
      'Incluye bolsas especiales de bioseguridad para disposición final de RESPEL',
    ],
  },
  {
    id: 3,
    title: 'Almacenamiento seguro',
    subtitle: 'Soluciones para sustancias químicas y peligrosas',
    imageSrc: '/images/estiba-carrusel-3.png',
    badge: 'Seguridad Operativa',
    description:
      'Soluciones para el almacenamiento adecuado de sustancias químicas y peligrosas.',
    specs: [
      'Plataformas modulares encajables para optimización de espacio en planta',
      'Diseño para manipulación segura con transpaleta manual y montacargas',
      'Compatibilidad química certificada ante ácidos corrosivos, bases y solventes',
      'Respaldo técnico, trazabilidad de lote y asesoría normativa ambiental',
    ],
  },
];

export function EstibasCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedCard, setSelectedCard] = useState<EstibaCard | null>(null);

  const total = ESTIBA_CARDS.length;

  useEffect(() => {
    if (isPaused || selectedCard !== null) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, selectedCard, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const orderedCards = Array.from({ length: total }, (_, offset) => ESTIBA_CARDS[(activeIndex + offset) % total]);

  return (
    <section
      id="soluciones-estibas-antiderrame"
      className="py-16 sm:py-24 bg-[#0e271a] relative overflow-hidden select-none border-t border-emerald-900/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Glow ambiental verde oscuro suave */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none rounded-full blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, rgba(5, 150, 105, 0.1) 70%, transparent 100%)',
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

        {/* Grid / Carrusel Dinámico de 3 Tarjetas con fondo oscuro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {orderedCards.map((card, idx) => {
            const isHighlighted = idx === 0;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={`bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm cursor-pointer ${
                  isHighlighted ? 'ring-2 ring-emerald-500/30' : ''
                }`}
              >
                <div>
                  {/* Top Image Box */}
                  <div className="relative aspect-square w-full overflow-hidden bg-emerald-950/60 p-4 border-b border-emerald-800/30">
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        unoptimized
                        priority
                        quality={100}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                        {card.badge}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-black/65 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>Ver ficha</span>
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="pt-6 pb-4 px-6 sm:px-7 space-y-2.5">
                    <h3 className="text-xl font-black text-white font-display leading-snug group-hover:text-emerald-300 transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-emerald-100/70 font-normal leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-6 pt-2">
                  <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 group-hover:bg-emerald-600 text-emerald-300 group-hover:text-white border border-emerald-700/40 group-hover:border-emerald-500 font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm">
                    <span>Ver especificaciones técnicas</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indicadores de Posición */}
        <div className="mt-8 flex justify-center items-center gap-2">
          {ESTIBA_CARDS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ir a la diapositiva ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 bg-emerald-400'
                  : 'w-2 bg-emerald-700/50 hover:bg-emerald-500'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Modal Técnico con Especificaciones Completas */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del Modal */}
            <div className="relative p-6 sm:p-8 bg-gradient-to-r from-emerald-950 to-brand-dark text-white flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold block">
                  {selectedCard.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black font-display leading-tight">
                  {selectedCard.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300">
                  {selectedCard.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Cerrar ventana"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 ml-4"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contenido del Modal */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative w-44 h-44 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0 p-3 shadow-sm">
                  <Image
                    src={selectedCard.imageSrc}
                    alt={selectedCard.title}
                    fill
                    unoptimized
                    quality={100}
                    className="object-contain p-2"
                  />
                </div>
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                    {selectedCard.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Cumplimiento Normativo EPA 40 CFR 264.175 & OSHA</span>
                  </div>
                </div>
              </div>

              {/* Especificaciones Técnicas */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Especificaciones y Ventajas Técnicas</span>
                </h4>
                <ul className="grid grid-cols-1 gap-2.5">
                  {selectedCard.specs.map((spec, sIdx) => (
                    <li
                      key={sIdx}
                      className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-start gap-2.5 text-xs sm:text-sm text-gray-700"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botón de Cotización Directa */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100">
                <span className="text-xs text-gray-500 font-medium">
                  Disponibilidad inmediata para despachos a nivel nacional.
                </span>
                <a href="#contact" onClick={() => setSelectedCard(null)} className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
                    <span>Cotizar este producto</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
