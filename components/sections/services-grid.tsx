'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Trees,
  Scissors,
  Droplets,
  ShieldCheck,
  Layers,
  Sparkles,
  ArrowRight,
  Check,
  Clock,
  Info,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { SERVICES_DATA, ServiceItem } from '@/lib/data/initial-data';
import { formatCurrency } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Trees,
  Scissors,
  Droplets,
  ShieldCheck,
  Layers,
  Sparkles,
};

export function ServicesGridSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-24 bg-[#142314] relative overflow-hidden">
      {/* Decorative dark organic glow / accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3 bg-brand-gold/20 text-brand-gold border-brand-gold/30">
            Portafolio Técnico & Sostenibilidad
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Línea de Servicios SOGA
          </h2>
          <p className="mt-4 text-base text-gray-300 leading-relaxed">
            Soluciones para la gestión ambiental, biofilia arquitectónica, energía solar, tratamiento de aguas y seguridad laboral con rigor agronómico y normativo.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = iconMap[service.icon] || Trees;
            return (
              <Card
                key={service.id}
                className="group flex flex-col justify-between h-full border border-white/10 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-950/50 bg-[#1c2e1c]/90 backdrop-blur-sm rounded-2xl overflow-hidden"
              >
                <div>
                  {/* Image with icon pill */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c2e1c] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        {service.category}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors font-display mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-white/10">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with actions (sin tarifa estimada) */}
                <div className="p-6 pt-0 border-t border-white/10 flex items-center justify-between mt-4">
                  <span className="text-xs font-semibold text-emerald-400">
                    Asesoría Especializada SOGA
                  </span>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/servicios/${service.slug}`}
                      className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                      aria-label={`Ver información de ${service.title}`}
                      title="Ver información completa"
                    >
                      <Info className="w-5 h-5" />
                    </Link>
                    <Link href={`/servicios/${service.slug}`}>
                      <Button variant="primary" size="sm" className="gap-1 font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-md">
                        <span>Ver Servicio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Modal with Service Details */}
      {selectedService && (
        <Modal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={selectedService.title}
          description={`Categoría: ${selectedService.category}`}
          maxWidth="lg"
        >
          <div className="space-y-5">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden">
              <Image
                src={selectedService.imageUrl}
                alt={selectedService.title}
                fill
                className="object-cover"
              />
            </div>

            <p className="text-sm text-gray-700 leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-forest mb-2">
                Alcance y Especificaciones Incluidas:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                {selectedService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-brand-cream p-2.5 rounded-xl border border-brand-100">
                    <Check className="w-4 h-4 text-brand-emerald shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl text-xs">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4 text-brand-leaf" />
                <span>Tiempo de Ejecución: <strong>{selectedService.duration}</strong></span>
              </div>
              <div>
                <span className="text-brand-forest font-bold text-sm">
                  Desde {formatCurrency(selectedService.basePrice)}
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" size="md" onClick={() => setSelectedService(null)}>
                Cerrar
              </Button>
              <a href="#contact" onClick={() => setSelectedService(null)}>
                <Button variant="gold" size="md" className="gap-2 font-bold">
                  <span>Solicitar Presupuesto para este Servicio</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
