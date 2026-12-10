'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, X, CheckCircle2, ShieldCheck, Users, FileText, AlertTriangle, ClipboardCheck } from 'lucide-react';

interface CarouselCard {
  id: number;
  title: string;
  badgeEmoji: string;
  badgeText: string;
  imageSrc: string;
  description: string;
  iconType: 'users' | 'search' | 'shield' | 'spill' | 'clipboard';
  expandedDetails: string[];
}

const CAROUSEL_CARDS: CarouselCard[] = [
  {
    id: 1,
    title: 'Capacitación a Copasst / Vigía',
    badgeEmoji: '👥',
    badgeText: 'Asesoría y soluciones efectivas',
    imageSrc: '/images/carousel-auditoria-1.png',
    iconType: 'users',
    description:
      'Formación técnica para que el comité entienda su rol durante el proceso de auditoría y lidere la gestión de riesgos en campo.',
    expandedDetails: [
      'Entrenamiento práctico en funciones y responsabilidades legales del COPASST / Vigía SST.',
      'Identificación de peligros, evaluación y valoración de riesgos bajo GTC 45.',
      'Investigación de accidentes laborales e inspecciones planeadas efectivas.',
      'Acompañamiento en la rendición de cuentas anual ante la alta gerencia.',
    ],
  },
  {
    id: 2,
    title: 'Diseño de Planes de Mejora',
    badgeEmoji: '🔍',
    badgeText: 'Estructuración paso a paso para cerrar brechas',
    imageSrc: '/images/carousel-auditoria-2.png',
    iconType: 'search',
    description:
      'Estructuración paso a paso para cerrar las brechas halladas en las evaluaciones y cumplir con los estándares normativos.',
    expandedDetails: [
      'Formulación de acciones preventivas, correctivas y de mejora según Resolución 0312.',
      'Cronogramas de ejecución, asignación de responsables y presupuesto operativo.',
      'Seguimiento mensual a indicadores de eficacia y avance de las medidas implementadas.',
      'Alineación estratégica con los objetivos del Sistema Integrado de Gestión.',
    ],
  },
  {
    id: 3,
    title: 'Gestión de Reporte a Entidades',
    badgeEmoji: '🛡️',
    badgeText: 'Soporte técnico ante el Ministerio del Trabajo',
    imageSrc: '/images/carousel-auditoria-3.png',
    iconType: 'shield',
    description:
      'Soporte técnico integral para el reporte de autoevaluación y planes de mejora ante el Ministerio del Trabajo y la ARL.',
    expandedDetails: [
      'Carga y verificación técnica en la plataforma oficial del Ministerio del Trabajo.',
      'Consolidación de evidencias documentales requeridas por la circular anual.',
      'Radicación de informes de autoevaluación dentro de los plazos reglamentarios.',
      'Atención jurídica y técnica preventiva frente a requerimientos y visitas oficiales.',
    ],
  },
  {
    id: 4,
    title: 'Planes de Contingencia ante Derrames',
    badgeEmoji: '🛢️',
    badgeText: 'Prevención y respuesta efectiva ante derrames',
    imageSrc: '/images/carousel-auditoria-4.png',
    iconType: 'spill',
    description:
      'Prevención y respuesta efectiva ante derrames de hidrocarburos, sustancias químicas y contingencias operativas industriales.',
    expandedDetails: [
      'Diseño y validación del Plan de Emergencia y Contingencia (Decreto 1076 / 321).',
      'Despliegue operativo de barreras de contención marina, costera y terrestre.',
      'Capacitación y simulacros vivenciales para brigadas de control de derrames.',
      'Dotación técnica de kits de respuesta inmediata con material absorbente certificado.',
    ],
  },
  {
    id: 5,
    title: 'Pre-Auditoría de Diagnóstico',
    badgeEmoji: '♻️',
    badgeText: 'Simulacro completo para identificar fallas',
    imageSrc: '/images/carousel-auditoria-5.png',
    iconType: 'clipboard',
    description:
      'Simulacro completo para identificar fallas y brechas críticas antes de una visita oficial de inspección o certificación.',
    expandedDetails: [
      'Revisión documental exhaustiva del 100% de los estándares mínimos aplicables.',
      'Inspección in situ de condiciones físicas, equipos de protección y señalización.',
      'Entrevistas de prueba con personal de campo, mandos medios y directivos.',
      'Informe ejecutivo inmediato con semaforización de cumplimiento y prioridades.',
    ],
  },
];

export function AuditoriaEstandaresCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeModalCard, setActiveModalCard] = useState<CarouselCard | null>(null);

  // We have 5 cards. Visible per view: 3 on desktop, 2 on tablet, 1 on mobile
  // Maximum step is CAROUSEL_CARDS.length - 3 (which is 2) for desktop, or loop infinitely
  const totalCards = CAROUSEL_CARDS.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalCards - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < totalCards - 1 ? prev + 1 : 0));
  };

  const renderBadgeIcon = (iconType: CarouselCard['iconType']) => {
    switch (iconType) {
      case 'users':
        return <Users className="w-6 h-6 text-white" />;
      case 'search':
        return <CheckCircle2 className="w-6 h-6 text-white" />;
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
    <section className="relative py-20 bg-[#0f291e] overflow-hidden select-none">
      {/* Background texture & lighting overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.25) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row with Title and Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            {/* Leaves Icon + Small Caps Subtitle */}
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

            {/* Main Section Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Servicios Especializados que Ofrecemos
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3 self-end md:self-auto">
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

        {/* Carousel Slider Container */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {/* We can present carousel items grouped or continuous */}
          </div>

          {/* Smooth Desktop/Tablet/Mobile Carousel View */}
          <div className="hidden lg:block">
            {/* Desktop: 3 cards visible at a time with smooth slide */}
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(currentIndex % (totalCards - 2)) * (100 / 3 + 2.5)}%)`,
              }}
            >
              {CAROUSEL_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="w-[calc(33.333%-16px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm"
                >
                  <div>
                    {/* Top Image Box */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes="33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        quality={95}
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
                      onClick={() => setActiveModalCard(card)}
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

          {/* Tablet View: 2 cards visible */}
          <div className="hidden sm:block lg:hidden">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(currentIndex % (totalCards - 1)) * (50 + 2)}%)`,
              }}
            >
              {CAROUSEL_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="w-[calc(50%-12px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes="50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        quality={95}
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
                      onClick={() => setActiveModalCard(card)}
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

          {/* Mobile View: 1 card visible */}
          <div className="sm:hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {CAROUSEL_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl overflow-hidden group">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        quality={95}
                      />
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400 bg-[#0f291e] shadow-xl flex items-center justify-center p-1.5">
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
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
                          <span>{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <div className="p-6 pt-0">
                      <button
                        type="button"
                        onClick={() => setActiveModalCard(card)}
                        className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 font-bold text-xs flex items-center justify-between transition-all duration-300"
                      >
                        <span>Leer más</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {CAROUSEL_CARDS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Ir al servicio ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === i 
                  ? 'w-8 bg-emerald-400' 
                  : 'w-2.5 bg-emerald-900/80 hover:bg-emerald-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Expanded Details Modal */}
      {activeModalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalCard(null)}
        >
          <div
            className="bg-[#0f291e] border border-emerald-600/50 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalCard(null)}
              aria-label="Cerrar"
              className="absolute top-5 right-5 text-emerald-300 hover:text-white w-8 h-8 rounded-full bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                {renderBadgeIcon(activeModalCard.iconType)}
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                  {activeModalCard.badgeEmoji} Servicio Especializado
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-display leading-tight text-white">
                  {activeModalCard.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-emerald-100/80 leading-relaxed">
              {activeModalCard.description}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-emerald-800/60">
              <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                Alcance y Entregables Clave:
              </p>
              <ul className="space-y-2">
                {activeModalCard.expandedDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-100/90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3">
              <a
                href="#contacto"
                onClick={() => setActiveModalCard(null)}
                className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all duration-300"
              >
                <span>Solicitar Asesoría para este Servicio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
