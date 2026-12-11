'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useServiceBlocks } from '@/lib/hooks/use-service-blocks';
import {
  Sun,
  BatteryCharging,
  Lightbulb,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SolarFeatureCard {
  id: number;
  title: string;
  image: string;
  badge: string;
  description: string;
  details: string[];
  icon: React.ElementType;
}

const SOLAR_FEATURE_CARDS: SolarFeatureCard[] = [
  {
    id: 1,
    title: 'Paneles solares fotovoltaicos',
    image: '/images/linea-solar-carrusel-1.png',
    badge: 'Generación Fotovoltaica',
    icon: Sun,
    description:
      'Asesoría, suministro e instalación de paneles solares para generar energía eléctrica limpia y eficiente. Evaluamos las condiciones del lugar y las necesidades de consumo para ofrecer soluciones que optimicen el aprovechamiento de la radiación solar.',
    details: [
      'Módulos monocristalinos de alta eficiencia y larga vida útil.',
      'Evaluación de sombras, inclinación y orientación óptima en cubierta o suelo.',
      'Sistemas conectados a la red (On-Grid) para reducción inmediata de factura eléctrica.',
      'Garantía de generación y respaldo técnico especializado SOGA.',
    ],
  },
  {
    id: 2,
    title: 'Kits solares',
    image: '/images/linea-solar-carrusel-2.png',
    badge: 'Autonomía & Respaldo',
    icon: BatteryCharging,
    description:
      'Ofrecemos kits solares modulares con paneles, controladores, inversores y baterías, según la configuración requerida. Son soluciones ideales para viviendas, fincas, zonas rurales y lugares con acceso limitado a la red eléctrica o que necesitan respaldo energético.',
    details: [
      'Configuraciones modulares Off-Grid e Híbridas con baterías LiFePO4 de ciclo profundo.',
      'Inversores cargadores inteligentes con monitoreo digital en tiempo real.',
      'Protecciones eléctricas DC/AC integradas para máxima seguridad operativa.',
      'Ideales para fincas, campamentos, viviendas rurales y respaldo crítico.',
    ],
  },
  {
    id: 3,
    title: 'Lámparas y luminarias solares',
    image: '/images/linea-solar-carrusel-3.png',
    badge: 'Iluminación Autónoma',
    icon: Lightbulb,
    description:
      'Suministro e instalación de luminarias solares para espacios exteriores, vías, parques, zonas comunes, instalaciones industriales y áreas rurales. Soluciones que aprovechan la energía solar para brindar iluminación eficiente, reducir el consumo eléctrico y facilitar la iluminación en lugares sin conexión a la red.',
    details: [
      'Luminarias LED de alta potencia con sensor crepuscular y de movimiento.',
      'Cero consumo de la red eléctrica y fácil instalación sin zanjas ni cableado subterráneo.',
      'Protección IP65/IP66 resistente a lluvia, polvo y condiciones climáticas exigentes.',
      'Aplicaciones en vías, parques, bodegas, perímetros industriales y zonas rurales.',
    ],
  },
];

export function InteractiveLineaSolarCards() {
  const [selectedCard, setSelectedCard] = useState<SolarFeatureCard | null>(null);
  const { applyBlockOverrides } = useServiceBlocks();
  const cards = applyBlockOverrides(SOLAR_FEATURE_CARDS);

  return (
    <section className="py-12 sm:py-16 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group aspect-[4/4.3] bg-gray-100 border border-gray-100"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  unoptimized
                  priority
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Green Pill Badge at Bottom Left */}
                <div className="absolute bottom-3 left-3 right-10 sm:right-12 z-10">
                  <div className="bg-[#0d9448] group-hover:bg-[#0a7a3b] text-white rounded-r-2xl rounded-tl-2xl rounded-bl-md p-3 sm:p-3.5 shadow-lg flex items-center gap-3 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-inner">
                      <Icon className="w-5 h-5 text-[#0d9448]" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base leading-snug text-white font-display">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal con detalles interactivos */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 bg-gradient-to-r from-[#0e271a] to-brand-dark text-white flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold block">
                  {selectedCard.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                  {selectedCard.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {selectedCard.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-gray-100">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-gray-900">
                  Especificaciones y Alcance Técnico
                </h4>
                {selectedCard.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <a href="#contact" onClick={() => setSelectedCard(null)}>
                  <Button
                    variant="primary"
                    size="lg"
                    className="gap-2 font-bold shadow-md bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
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
