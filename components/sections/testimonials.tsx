'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { TESTIMONIALS_DATA } from '@/lib/data/initial-data';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            Garantía Social & Confianza
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight font-display">
            Lo que opinan quienes confiaron en nosotros
          </h2>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            La satisfacción de nuestros clientes residenciales y corporativos es el mejor aval de nuestro compromiso técnico.
          </p>
        </div>

        {/* Carousel / Cards display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <Card
              key={item.id}
              className={`p-8 flex flex-col justify-between border transition-all duration-300 relative ${
                idx === currentIndex
                  ? 'border-brand-emerald shadow-card bg-brand-cream/30 ring-1 ring-brand-emerald/30'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div>
                {/* Top: Stars and Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-brand-leaf/20" />
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-emerald shrink-0">
                  <Image
                    src={item.avatarUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="text-sm font-bold text-brand-dark leading-tight">
                      {item.name}
                    </h4>
                    {item.verified && (
                      <span title="Cliente Verificado">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald" />
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-brand-leaf font-medium block">
                    {item.role}
                  </span>
                  <span className="text-[11px] text-gray-400 block">
                    {item.companyOrLocation}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Brand Trust Badges */}
        <div className="mt-16 pt-10 border-t border-gray-100 text-center">
          <span className="text-xs uppercase tracking-widest font-semibold text-gray-400 block mb-6">
            Certificaciones y Alianzas del Sector
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-display font-extrabold text-base text-gray-600">ISO 14001 ECO</span>
            <span className="font-display font-extrabold text-base text-gray-600">SOCIETAS BOTÁNICA</span>
            <span className="font-display font-extrabold text-base text-gray-600">LEED GREEN ALLIANCE</span>
            <span className="font-display font-extrabold text-base text-gray-600">COLOMBIA BIO-DESIGN</span>
          </div>
        </div>
      </div>
    </section>
  );
}
