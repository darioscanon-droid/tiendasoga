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

interface CabinetCard {
  id: number;
  title: string;
  subtitle: string;
  imageSrc: string;
  badgeColor: string;
  description: string;
  specs: string[];
}

const CABINET_CARDS: CabinetCard[] = [
  {
    id: 1,
    title: 'Amarillo Inflamables.',
    subtitle: 'Líquidos y solventes inflamables',
    imageSrc: '/images/gabinete-amarillo-hd.png',
    badgeColor: 'bg-amber-400 text-amber-950',
    description:
      'Gabinete de seguridad amarillo de alta visibilidad diseñado bajo normas OSHA 1910.106 y NFPA 30 para el almacenamiento seguro de alcoholes, solventes, pinturas y líquidos inflamables.',
    specs: [
      'Doble pared en acero calibre 18 con cámara térmica de 38 mm',
      'Cierre automático de tres puntos con llave de seguridad',
      'Bandejas galvanizadas ajustables con sumidero antiderrame',
      'Ventilación lateral dual con malla arrestallamas',
    ],
  },
  {
    id: 2,
    title: 'Azul Químicos',
    subtitle: 'Ácidos, bases y sustancias corrosivas',
    imageSrc: '/images/gabinete-azul-hd.png',
    badgeColor: 'bg-blue-600 text-white',
    description:
      'Gabinete azul anticorrosivo especializado para almacenamiento de ácidos, álcalis y reactivos químicos agresivos, equipado con recubrimiento interior resistente al ataque químico.',
    specs: [
      'Recubrimiento epóxico electrostático de alta resistencia química',
      'Cubetas interiores en polietileno de alta densidad para ácidos',
      'Rotulación normativa SGA de peligro corrosivo',
      'Formato compacto o torre vertical según necesidad de planta',
    ],
  },
  {
    id: 3,
    title: 'Rojo Combustibles.',
    subtitle: 'Combustibles, aceites y aerosoles',
    imageSrc: '/images/gabinete-rojo-hd.png',
    badgeColor: 'bg-red-600 text-white',
    description:
      'Gabinete rojo certificado para resguardo de combustibles líquidos, aceites industriales, lubricantes y aerosoles presurizados con aislamiento térmico contra fuego.',
    specs: [
      'Señalización reflectiva trilingüe (Flammable / Inflamable)',
      'Conexión integrada de puesta a tierra antiestática',
      'Bisagra tipo piano continua de uso pesado',
      'Contención certificada ante derrames accidentales',
    ],
  },
  {
    id: 4,
    title: 'Nuestra linea',
    subtitle: 'Soluciones integrales por código de color',
    imageSrc: '/images/gabinete-linea-hd.png',
    badgeColor: 'bg-emerald-600 text-white',
    description:
      'Catálogo completo de gabinetes de seguridad industrial en diversas capacidades (4, 12, 30, 45, 60 y 90 galones), configurables por color normativo según su matriz química.',
    specs: [
      'Capacidades desde 4 galones (bajo mesón) hasta 90 galones',
      'Cumplimiento estricto FM Approved, OSHA y NFPA 30',
      'Asesoría técnica en clasificación e inventario químico',
      'Entrega inmediata y garantía oficial SOGA',
    ],
  },
];

export function GabinetesCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CabinetCard | null>(null);

  const total = CABINET_CARDS.length;

  // Auto-play suave cada 3.5 segundos con pausa en hover o modal
  useEffect(() => {
    if (isPaused || selectedCard !== null) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, selectedCard, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const [cards, setCards] = useState<CabinetCard[]>(CABINET_CARDS);
  const [heading, setHeading] = useState('Marcación Reflectiva');
  const [bgTheme, setBgTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const rows = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
        const entry = rows.find((s: { key?: string }) => s.key === 'gabinetes_carousel');
        const val = entry?.value as { heading?: string; bgTheme?: 'light' | 'dark'; cards?: { title: string; subtitle: string; imageSrc: string }[] } | undefined;
        if (val?.heading) setHeading(val.heading);
        if (val?.bgTheme === 'dark' || val?.bgTheme === 'light') setBgTheme(val.bgTheme);
        if (Array.isArray(val?.cards) && val.cards.length > 0) {
          setCards(
            val.cards.map((c, idx) => ({
              ...(CABINET_CARDS[idx % CABINET_CARDS.length] || CABINET_CARDS[0]),
              id: idx + 1,
              title: c.title || '',
              subtitle: c.subtitle || '',
              imageSrc: c.imageSrc || CABINET_CARDS[idx % CABINET_CARDS.length]?.imageSrc || '/images/banner-gabinetes-seguridad.jpg',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const total = cards.length;
  const orderedCards = Array.from({ length: total }, (_, offset) => cards[(activeIndex + offset) % total]);

  return (
    <section
      id="gabinetes-marcacion-reflectiva"
      className={`py-16 sm:py-20 relative overflow-hidden select-none border-t ${
        bgTheme === 'dark'
          ? 'bg-[#142314] border-white/10 text-white'
          : 'bg-[#e8efe5] border-emerald-900/10'
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado Centrado Fiel a la Imagen */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2 relative">
          <div className="flex flex-col items-center justify-center gap-1">
            {/* Hojas Verdes SOGA */}
            <svg className="w-7 h-7 text-[#1fb844]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
            </svg>
            <span className="text-[11px] font-bold tracking-[0.22em] text-gray-500 uppercase">
              TIENDA SOGA
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display tracking-tight">
            {heading}
          </h2>

          {/* Controles del Carrusel Dinámico */}
          <div className="pt-3 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
              className="w-9 h-9 rounded-full border border-dashed border-emerald-600/50 bg-white/80 hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-sm"
              title={isPaused ? 'Reanudar movimiento' : 'Pausar movimiento'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current ml-0.5" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Anterior"
              className="w-9 h-9 rounded-full border border-dashed border-emerald-600/60 bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente"
              className="w-9 h-9 rounded-full border border-dashed border-emerald-600/60 bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Grid / Carrusel Dinámico de 4 Tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {orderedCards.map((card, idx) => {
            const isHighlighted = idx === 0;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer group flex flex-col justify-between border ${
                  isHighlighted
                    ? 'border-emerald-500/70 shadow-xl -translate-y-1.5 ring-2 ring-emerald-500/20'
                    : 'border-white hover:border-emerald-400/60 hover:-translate-y-1.5'
                }`}
              >
                <div>
                  {/* Fotografía Ultra Nítida sin botón verde encima */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      priority
                      quality={100}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-black/65 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>Ver ficha</span>
                      </span>
                    </div>
                  </div>

                  {/* Título y Subtítulo */}
                  <div className="p-5 sm:p-6 pb-3 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-black text-brand-dark font-display leading-snug group-hover:text-emerald-700 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium line-clamp-1">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                {/* Pie con Botón Flecha Circular Punteada */}
                <div className="px-5 sm:px-6 pb-5 pt-1 flex items-center justify-between">
                  <span className="w-9 h-9 rounded-full border border-dashed border-gray-300 group-hover:border-emerald-500 bg-white group-hover:bg-emerald-500 text-gray-500 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <span className="text-[11px] font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Especificaciones
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indicadores de Posición */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {CABINET_CARDS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Ir a ${c.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'w-7 bg-emerald-600' : 'w-2 bg-emerald-600/30 hover:bg-emerald-600/60'
              }`}
            />
          ))}
        </div>

      </div>

      {/* Modal Interactivo de Especificaciones al hacer clic en un Gabinete */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              className="absolute top-4 right-4 z-20 text-white hover:text-emerald-300 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-56 w-full bg-gray-100">
              <Image
                src={selectedCard.imageSrc}
                alt={selectedCard.title}
                fill
                quality={100}
                className="object-cover object-center"
              />
              <div className="absolute bottom-3 left-4">
                <span className={`text-xs font-extrabold px-3 py-1 rounded-full shadow-md ${selectedCard.badgeColor}`}>
                  {selectedCard.subtitle}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 text-xs font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Marcación Reflectiva SOGA</span>
              </div>

              <h3 className="text-2xl font-black text-brand-dark font-display leading-tight">
                {selectedCard.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {selectedCard.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-gray-100">
                <div className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                  Especificaciones Clave:
                </div>
                <ul className="space-y-1.5">
                  {selectedCard.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setSelectedCard(null)}
                  className="w-full py-3 px-5 rounded-xl bg-[#1fa33f] hover:bg-[#188332] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Cotizar este Gabinete</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
