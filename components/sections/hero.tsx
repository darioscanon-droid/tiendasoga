'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Building2,
  PhoneCall,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Slide {
  id: number;
  badge?: string;
  badgeIcon?: React.ElementType;
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  image: string;
  imageAlt: string;
  statsNumber?: string;
  statsLabel?: string;
  trustPoints?: string[];
  cleanSlide?: boolean; // Without any text/letters over the image
}

const HERO_SLIDES: Slide[] = [
  {
    id: 8,
    titlePrefix: 'Lámparas y Luminarias Solares All-in-One',
    description:
      'Luminarias solares LED autónomas para parqueaderos, perímetros industriales, condominios, vías rurales y parques.',
    primaryCtaText: 'Solicitar Asesoría y Cotización',
    primaryCtaLink: '#contact',
    image: '/images/banner-lamparas-solares.png',
    imageAlt: 'Lámparas y Luminarias Solares All-in-One SOGA',
  },
  {
    id: 1,
    badge: 'Ingeniería Fotovoltaica & Energía Solar SOGA',
    badgeIcon: Sparkles,
    titlePrefix: 'Instalación de paneles solares',
    primaryCtaText: 'Cotice Aquí',
    primaryCtaLink: '#contact',
    image: '/images/banner-soga-solar-nosotros.jpg',
    imageAlt: 'Ingenieros SOGA instalando paneles solares fotovoltaicos',
  },
  {
    id: 2,
    badge: 'Energía Solar & Soluciones Sostenibles SOGA',
    badgeIcon: Sparkles,
    titlePrefix: 'Kits Solares ',
    titleHighlight: 'Autónomos e Híbridos',
    description:
      'Paquetes completos con paneles, inversor cargador híbrido y banco de baterías de litio / ciclo profundo para autogeneración.',
    image: '/images/banner-soga-futuro-verde-v2.jpg',
    imageAlt: 'SOGA Energía Solar, aerogeneración y soluciones sostenibles',
  },
  {
    id: 3,
    badge: 'Seguridad y Salud Laboral & Gestión de Riesgos',
    badgeIcon: Sparkles,
    titlePrefix: 'SG-SST - Seguridad y Salud Laboral',
    description:
      'Implementación, auditoría y administración integral del Sistema de Gestión de Seguridad y Salud en el Trabajo.',
    primaryCtaText: 'Cotice Aquí',
    primaryCtaLink: '#contact',
    image: '/images/sg-sst-collage.jpg',
    imageAlt: 'SOGA SG-SST - Auditoría y gestión de seguridad y salud en el trabajo',
  },
  {
    id: 4,
    badge: 'Control de Derrames & Seguridad Industrial SOGA',
    badgeIcon: Sparkles,
    cleanSlide: true,
    image: '/images/banner-soga-nosotros.png',
    imageAlt: 'Especialistas SOGA realizando inspección técnica y control de derrames en planta',
  },
  {
    id: 5,
    titlePrefix: 'Gabinetes de Seguridad',
    description:
      'Almacenamiento certificado FM / OSHA para sustancias inflamables, corrosivas y químicos peligrosos.',
    primaryCtaText: 'Solicitar Asesoría y Cotización',
    primaryCtaLink: '#contact',
    image: '/images/banner-gabinetes-seguridad.jpg',
    imageAlt: 'Gabinetes de Seguridad Industrial SOGA',
  },
  {
    id: 6,
    titlePrefix: 'Gestión Integral de Residuos (PGIRS)',
    description:
      'Diseño, actualización y ejecución del Plan de Gestión Integral de Residuos Sólidos institucionales y peligrosos.',
    primaryCtaText: 'Solicitar Asesoría y Cotización',
    primaryCtaLink: '#contact',
    image: '/images/banner-pgirs-2.jpg',
    imageAlt: 'Punto de Acopio PGIRS y equipo técnico SOGA en planta industrial',
  },
  {
    id: 7,
    titlePrefix: 'Planes Estratégicos de Seguridad Vial (PESV)',
    description:
      'Diseño, actualización y articulación del PESV bajo la Resolución 40595 de 2022 del Ministerio de Transporte.',
    primaryCtaText: 'Solicitar Asesoría y Cotización',
    primaryCtaLink: '#contact',
    image: '/images/banner-pesv.jpg',
    imageAlt: 'Planes Estratégicos de Seguridad Vial (PESV) SOGA',
  },
  {
    id: 9,
    titlePrefix: 'Planes de Emergencia por Derrames de Hidrocarburos (PEC)',
    description:
      'Planes de Contingencia para el manejo y control de derrames de hidrocarburos y sustancias nocivas (Decreto 1076 / 321).',
    primaryCtaText: 'Cotice Aquí',
    primaryCtaLink: '#contact',
    image: '/images/banner-absorbentes-3.png',
    imageAlt: 'Planes de Emergencia por Derrames de Hidrocarburos (PEC) SOGA',
  },
];

const BOTTOM_OVERLAY_SLIDE_IDS = new Set([1, 3, 5, 6, 7, 8, 9]);

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Check URL hash for direct slide trigger (e.g., #hero?slide=sst)
  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== 'undefined' && window.location.hash.includes('slide=sst')) {
        setCurrentSlide(0); // Slide 0 is the clean SG-SST slide
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Auto-play interval: 6 seconds per slide
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];
  const BadgeIcon = slide.badgeIcon || Sparkles;
  const isBottomOverlaySlide = BOTTOM_OVERLAY_SLIDE_IDS.has(slide.id);

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[620px] sm:h-[680px] lg:h-[750px] min-h-[580px] overflow-hidden select-none bg-brand-dark"
    >
      {/* Background Slides (Full Width & Height with Fade) */}
      <div className="absolute inset-0 w-full h-full">
        {HERO_SLIDES.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{ transition: 'opacity 1s ease-in-out, transform 8s ease' }}
          >
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              priority={index === 0}
              quality={100}
              className={`object-cover object-center ${
                s.cleanSlide || BOTTOM_OVERLAY_SLIDE_IDS.has(s.id) ? 'contrast-[1.05] saturate-[1.06]' : ''
              }`}
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Cinematic Gradient Overlays for High Text Contrast (faded on clean slides) */}
      {!slide.cleanSlide && slide.id !== 2 && !isBottomOverlaySlide && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/40 z-10" />
        </>
      )}
      {isBottomOverlaySlide && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent z-10 pointer-events-none" />
      )}

      {/* Slide Content In Front (Centered / Left Aligned) - Hidden when cleanSlide is true */}
      {!slide.cleanSlide && (
        <div
          className={`relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col ${
            isBottomOverlaySlide ? 'justify-end pb-16 sm:pb-20' : 'justify-center'
          }`}
        >
          <div className="max-w-3xl space-y-6 pt-6 sm:pt-0">
            {/* Dynamic Badge */}
            {slide.badge && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-gold text-xs font-bold uppercase tracking-wider animate-in fade-in duration-300">
                <BadgeIcon className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{slide.badge}</span>
              </div>
            )}

            {/* Dynamic Title Inside Banner */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] font-display drop-shadow-md">
              <span>
                {slide.titlePrefix}
                {slide.titleHighlight && (
                  <span className="text-brand-emerald relative inline-block">
                    {slide.titleHighlight}
                    <span className="absolute bottom-1 left-0 w-full h-3 bg-brand-emerald/20 -z-10 rounded"></span>
                  </span>
                )}
                {slide.titleSuffix}
              </span>
            </h1>

            {/* Dynamic Description Inside Banner */}
            {slide.description && (
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl font-medium drop-shadow">
                {slide.description}
              </p>
            )}

            {/* Action Buttons Inside Banner */}
            {slide.primaryCtaText && (
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <a href={slide.primaryCtaLink} className="w-full sm:w-auto">
                  <Button
                    variant="gold"
                    size="lg"
                    className={`w-full sm:w-auto shadow-2xl hover:shadow-brand-gold/30 font-extrabold text-brand-dark text-base ${
                      isBottomOverlaySlide ? 'rounded-full px-7' : ''
                    }`}
                  >
                    <span>{slide.primaryCtaText}</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
                {slide.secondaryCtaText && (
                  <a href={slide.secondaryCtaLink} className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto border-2 border-white/80 text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-brand-dark font-bold"
                    >
                      <span>{slide.secondaryCtaText}</span>
                    </Button>
                  </a>
                )}
              </div>
            )}

            {/* Trust points Inside Banner */}
            {slide.trustPoints && slide.trustPoints.length > 0 && (
              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-300">
                {slide.trustPoints.map((point, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                    <span className="font-medium text-white/90">{point}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Stat Badge inside banner (Desktop Right) - Hidden when cleanSlide */}
      {!slide.cleanSlide && slide.statsNumber && (
        <div className="hidden lg:flex absolute bottom-12 right-12 z-20 bg-brand-dark/80 backdrop-blur-md border border-white/20 p-5 rounded-2xl shadow-2xl max-w-[260px] items-center gap-3.5 animate-in fade-in duration-500">
          <div className="w-12 h-12 rounded-xl bg-brand-gold flex items-center justify-center text-brand-dark font-black text-xl shrink-0 shadow-lg">
            <Sparkles className="w-6 h-6 text-brand-dark" />
          </div>
          <div>
            <span className="text-2xl font-black block font-display leading-none text-white">
              {slide.statsNumber}
            </span>
            <span className="text-xs text-gray-300 block mt-1 leading-tight font-medium">
              {slide.statsLabel}
            </span>
          </div>
        </div>
      )}

      {/* Navigation Controls (Arrows & Indicators) Inside Banner Bottom */}
      <div className="absolute bottom-6 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Slide Indicators */}
        <div className="flex items-center space-x-3 bg-brand-dark/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Ir a diapositiva ${idx + 1}`}
              className={`transition-all duration-300 rounded-full ${
                idx === currentSlide
                  ? 'w-10 h-2.5 bg-brand-gold shadow'
                  : 'w-2.5 h-2.5 bg-white/40 hover:bg-white'
              }`}
            />
          ))}
          <span className="text-[11px] font-mono text-gray-300 font-bold pl-2 border-l border-white/20">
            0{currentSlide + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>

        {/* Prev & Next Floating Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={prevSlide}
            aria-label="Diapositiva anterior"
            className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-all shadow-lg active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Siguiente diapositiva"
            className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-brand-gold hover:text-brand-dark transition-all shadow-lg active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
