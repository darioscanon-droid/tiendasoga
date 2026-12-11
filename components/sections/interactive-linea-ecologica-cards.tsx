'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Leaf, ClipboardCheck, Sparkles, Recycle, ShieldCheck, Package } from 'lucide-react';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';

interface EcoCardInfo {
  id: number;
  title: string;
  badgeLines: string[];
  frontImage: string;
  frontAlt: string;
  imageFit?: 'cover' | 'contain';
  badgeIcon: string;
  desc: string;
}

const ECO_CARDS: EcoCardInfo[] = [
  {
    id: 1,
    title: 'Productos de mantenimiento verde',
    badgeLines: ['Productos de', 'Mantenimiento Verde'],
    frontImage: '/images/eco-mantenimiento-verde.png',
    frontAlt: 'Productos de mantenimiento verde e insumos eco-eficientes SOGA',
    badgeIcon: 'leaf',
    desc: 'Insumos para tareas de limpieza y mantenimiento preventivo, orientados a promover buenas prácticas y un uso eficiente de los recursos.',
  },
  {
    id: 2,
    title: 'Asesoría en selección de productos',
    badgeLines: ['Asesoría en Selección', 'de Productos'],
    frontImage: '/images/eco-asesoria-seleccion.png',
    frontAlt: 'Asesoría técnica SOGA en selección de productos biodegradables',
    badgeIcon: 'clipboard',
    desc: 'Orientación para elegir los insumos adecuados según el tipo de suciedad, superficie, frecuencia de limpieza y condiciones de uso.',
  },
  {
    id: 3,
    title: 'Servicios de limpieza ecológica',
    badgeLines: ['Servicios de', 'Limpieza Ecológica'],
    frontImage: '/images/eco-servicios-limpieza.png',
    frontAlt: 'Servicios de limpieza ecológica para oficinas e industrias SOGA',
    badgeIcon: 'sparkles',
    desc: 'Soluciones de limpieza para oficinas, instalaciones comerciales, espacios institucionales y áreas industriales, utilizando productos con enfoque ambiental.',
  },
];

const LIMPIEZA_VERDE_CARDS: EcoCardInfo[] = [
  {
    id: 1,
    title: 'Orientación para la gestión de residuos',
    badgeLines: ['Orientación para la', 'Gestión de Residuos'],
    frontImage: '/images/eco-gestion-residuos.png',
    frontAlt: 'Orientación para la gestión de residuos y puntos ecológicos SOGA',
    badgeIcon: 'recycle',
    desc: 'Apoyo en la identificación, separación y disposición responsable de residuos generados durante las actividades de limpieza y mantenimiento.',
  },
  {
    id: 2,
    title: 'Capacitación en uso seguro de productos',
    badgeLines: ['Capacitación en Uso', 'Seguro de Productos'],
    frontImage: '/images/eco-capacitacion-uso-seguro.png',
    frontAlt: 'Capacitación en uso seguro de productos de limpieza y código de colores',
    badgeIcon: 'shield',
    desc: 'Orientación sobre manejo, almacenamiento, etiquetado y uso responsable de los productos de limpieza, siguiendo las recomendaciones de seguridad correspondientes.',
  },
  {
    id: 3,
    title: 'Productos de mantenimiento verde',
    badgeLines: ['Productos de', 'Mantenimiento Verde'],
    frontImage: '/images/eco-mantenimiento-verde.png',
    frontAlt: 'Productos de mantenimiento verde e insumos eco-eficientes SOGA',
    badgeIcon: 'leaf',
    desc: 'Insumos para tareas de limpieza y mantenimiento preventivo, orientados a promover buenas prácticas y un uso eficiente de los recursos.',
  },
];

const RECICLAJE_CARDS: EcoCardInfo[] = [
  {
    id: 1,
    title: 'Canecas plásticas y contenedores',
    badgeLines: ['Canecas Plásticas', 'y Contenedores'],
    frontImage: '/images/eco-reciclaje-2.jpg',
    frontAlt: 'Canecas plásticas y contenedores de reciclaje SOGA en múltiples capacidades',
    badgeIcon: 'package',
    desc: 'Soluciones para almacenamiento y recolección de residuos aprovechables, ordinarios y orgánicos en diferentes capacidades.',
  },
  {
    id: 2,
    title: 'Puntos ecológicos',
    badgeLines: ['Puntos', 'Ecológicos'],
    frontImage: '/images/eco-reciclaje-3.jpg',
    frontAlt: 'Puntos ecológicos y estaciones de reciclaje SOGA',
    badgeIcon: 'recycle',
    desc: 'Diseño y suministro de estaciones de reciclaje para facilitar la separación de residuos desde el lugar donde se generan.',
  },
  {
    id: 3,
    title: 'Gestión integral de residuos',
    badgeLines: ['Gestión Integral', 'de Residuos'],
    frontImage: '/images/eco-reciclaje-4.jpg',
    frontAlt: 'Asesoría en gestión integral y clasificación de residuos sólidos SOGA',
    badgeIcon: 'clipboard',
    desc: 'Asesoría para la clasificación, almacenamiento, aprovechamiento y disposición adecuada de residuos sólidos.',
  },
];

const CANECAS_CARDS: EcoCardInfo[] = [
  {
    id: 1,
    title: 'Suministro de canecas en acero inoxidable',
    badgeLines: ['Canecas en Acero', 'Inoxidable'],
    frontImage: '/images/canecas-card-1.png',
    frontAlt: 'Canecas en acero inoxidable SOGA para oficinas, empresas e instituciones',
    imageFit: 'contain',
    badgeIcon: 'package',
    desc: 'Comercialización de canecas resistentes y modernas para oficinas, empresas, centros comerciales, hoteles e instituciones.',
  },
  {
    id: 2,
    title: 'Canecas para separación de residuos',
    badgeLines: ['Separación de', 'Residuos'],
    frontImage: '/images/canecas-card-2.jpg',
    frontAlt: 'Canecas en acero inoxidable para separación de residuos SOGA',
    imageFit: 'contain',
    badgeIcon: 'recycle',
    desc: 'Soluciones para clasificar residuos aprovechables, orgánicos y no aprovechables, facilitando la separación en la fuente.',
  },
  {
    id: 3,
    title: 'Diseño de estaciones ecológicas',
    badgeLines: ['Estaciones', 'Ecológicas'],
    frontImage: '/images/canecas-card-6.jpg',
    frontAlt: 'Diseño de estaciones ecológicas en acero inoxidable SOGA',
    imageFit: 'cover',
    badgeIcon: 'shield',
    desc: 'Organización de puntos de recolección con diferentes recipientes para mejorar la gestión y separación de residuos.',
  },
];

export function InteractiveLineaEcologicaCards({
  variant = 'default',
}: {
  variant?: 'default' | 'limpieza-verde' | 'reciclaje-bioingenieria' | 'canecas-inoxidables';
}) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const cards =
    variant === 'limpieza-verde'
      ? LIMPIEZA_VERDE_CARDS
      : variant === 'reciclaje-bioingenieria'
      ? RECICLAJE_CARDS
      : variant === 'canecas-inoxidables'
      ? CANECAS_CARDS
      : ECO_CARDS;
  const { applyBlockOverrides } = useServiceBlocks();
  const displayCards = applyBlockOverrides(cards);

  const toggleCard = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case 'leaf':
        return <Leaf className="w-7 h-7 text-[#00a859]" />;
      case 'clipboard':
        return <ClipboardCheck className="w-7 h-7 text-[#00a859]" />;
      case 'sparkles':
        return <Sparkles className="w-7 h-7 text-[#00a859]" />;
      case 'recycle':
        return <Recycle className="w-7 h-7 text-[#00a859]" />;
      case 'shield':
        return <ShieldCheck className="w-7 h-7 text-[#00a859]" />;
      case 'package':
        return <Package className="w-7 h-7 text-[#00a859]" />;
      default:
        return <Leaf className="w-7 h-7 text-[#00a859]" />;
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {displayCards.map((card) => {
            const isFlipped = flippedIds.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => toggleCard(card.id)}
                className="group relative h-[380px] sm:h-[420px] rounded-2xl cursor-pointer perspective-[1200px]"
              >
                <div
                  className={`relative w-full h-full duration-700 transition-transform [transform-style:preserve-3d] ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl shadow-xl border border-gray-100 bg-white overflow-hidden">
                    <div className="relative w-full h-full">
                      <Image
                        src={card.frontImage}
                        alt={card.frontAlt}
                        fill
                        unoptimized
                        quality={100}
                        className={`${
                          card.imageFit === 'contain'
                            ? 'object-contain p-4 pb-20'
                            : 'object-cover object-center'
                        } group-hover:scale-105 transition-transform duration-700`}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="absolute -bottom-0 left-4 right-4 mb-3 bg-[#00a859] rounded-xl p-3.5 sm:p-4 flex items-center gap-3.5 shadow-lg border border-emerald-400/30">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-inner">
                        {renderIcon(card.badgeIcon)}
                      </div>
                      <div className="text-white font-display font-bold text-sm sm:text-base leading-tight">
                        {card.badgeLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl shadow-xl bg-[#004d2b] text-white p-6 sm:p-8 flex flex-col justify-between items-center text-center border-2 border-emerald-400/50">
                    <div className="space-y-4 mt-4">
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto shadow-md">
                        {renderIcon(card.badgeIcon)}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-medium">
                        {card.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                      Haz clic para volver
                    </span>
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
