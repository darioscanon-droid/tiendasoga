'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  FileCheck2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface ServiceSlide {
  id: string | number;
  image: string;
  imageAlt: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  objectPosition?: string;
  imageFit?: 'cover' | 'contain';
}

interface DynamicServiceHeroProps {
  slides: ServiceSlide[];
  categoryTitle: string;
  breadcrumbCategory?: string;
  autoPlayInterval?: number;
  hideBreadcrumbs?: boolean;
  hideBadge?: boolean;
  hidePhone?: boolean;
  hideCta?: boolean;
  ctaText?: string;
  ctaHref?: string;
  phoneText?: string;
  className?: string;
}

export function DynamicServiceHero({
  slides,
  categoryTitle,
  breadcrumbCategory = 'Servicios Ambientales',
  autoPlayInterval = 5500,
  hideBreadcrumbs = false,
  hideBadge = false,
  hidePhone = false,
  hideCta = false,
  ctaText,
  ctaHref,
  phoneText,
  className,
}: DynamicServiceHeroProps) {
  const pathname = usePathname();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [customBanners, setCustomBanners] = useState<string[]>([]);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'category_banners');
        const map = (entry?.value || {}) as Record<string, string | string[]>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (Array.isArray(found)) {
          setCustomBanners(found.filter((u) => typeof u === 'string' && u.trim()));
        } else if (found && typeof found === 'string' && found.trim()) {
          setCustomBanners([found.trim()]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const effectiveSlides =
    customBanners.length > 0
      ? customBanners.map((url, idx) => ({
          ...(slides[idx % slides.length] || slides[0]),
          id: `custom-${idx}`,
          image: url,
        }))
      : slides;

  useEffect(() => {
    if (isPaused || effectiveSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % effectiveSlides.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [isPaused, effectiveSlides.length, autoPlayInterval]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? effectiveSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % effectiveSlides.length);
  };

  const slide = effectiveSlides[currentSlide] || effectiveSlides[0];

  return (
    <section
      className={
        className ||
        'relative w-full h-[520px] sm:h-[580px] lg:h-[650px] min-h-[500px] flex items-end pb-14 sm:pb-16 pt-24 sm:pt-28 bg-brand-dark text-white overflow-hidden select-none'
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides with smooth fade and sharp rendering */}
      <div className="absolute inset-0 z-0 bg-[#090b0e]">
        {effectiveSlides.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            {s.imageFit === 'contain' && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover blur-3xl opacity-40 scale-110 brightness-75"
                />
              </div>
            )}
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              priority={index === 0}
              unoptimized
              quality={100}
              className={`${s.imageFit === 'contain' ? 'object-contain' : 'object-cover'} ${
                s.objectPosition || 'object-center'
              } contrast-[1.05] saturate-[1.05]`}
              sizes="100vw"
            />
          </div>
        ))}

        {/* Subtle gradient overlays for clean text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none z-10" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        {!hideBreadcrumbs && (
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 mb-6 font-medium">
            <Link href="/" className="hover:text-brand-emerald transition-colors flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" />
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link href="/#services" className="hover:text-brand-emerald transition-colors">
              {breadcrumbCategory}
            </Link>
            <span>/</span>
            <span className="text-brand-gold font-semibold truncate max-w-[200px] sm:max-w-none">
              {categoryTitle}
            </span>
          </nav>
        )}

        <div className="max-w-3xl space-y-4">
          {!hideBadge && (
            <div className="flex items-center gap-2">
              <Badge variant="gold" className="text-xs uppercase tracking-wider font-bold">
                {slide.badge || 'Seguridad y Salud'}
              </Badge>
              {slide.tag && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-gray-200 border border-white/20 font-medium">
                  {slide.tag}
                </span>
              )}
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight drop-shadow-md">
            {slide.title}
          </h1>

          {slide.description && (
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal max-w-2xl drop-shadow">
              {slide.description}
            </p>
          )}

          {(!hideCta || !hidePhone) && (
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              {!hideCta && (
                <a href={ctaHref || '#contact'}>
                  <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                    <span>{ctaText || 'Solicitar Asesoría y Cotización'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              )}
              {!hidePhone && (
                <a href={`tel:+57${(phoneText || '3165321122').replace(/\s+/g, '')}`}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-white border-white/60 hover:bg-white hover:text-brand-dark font-semibold gap-2 backdrop-blur-sm"
                  >
                    <PhoneCall className="w-4 h-4 text-brand-gold" />
                    <span>{phoneText || '316 5321122'}</span>
                  </Button>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls (Arrows & Indicators) Inside Banner Bottom */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Slide Indicators */}
          <div className="flex items-center space-x-3 bg-brand-dark/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/15">
            {slides.map((s, idx) => (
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
              0{currentSlide + 1} / 0{slides.length}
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
      )}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Banner anterior"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-brand-gold hover:text-brand-dark text-white border border-white/30 backdrop-blur-md flex items-center justify-center transition-all shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Banner siguiente"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-brand-gold hover:text-brand-dark text-white border border-white/30 backdrop-blur-md flex items-center justify-center transition-all shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
    </section>
  );
}
