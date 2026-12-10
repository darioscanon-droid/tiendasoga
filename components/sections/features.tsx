import React from 'react';
import { CalendarCheck, Users2, Wrench, Sprout } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function FeaturesSection() {
  const features = [
    {
      icon: CalendarCheck,
      title: 'Reserva & Visita Inmediata',
      desc: 'Agenda en 60 segundos la visita de diagnóstico in-situ o por videollamada técnica.',
      highlight: 'Respuesta en < 24h',
    },
    {
      icon: Users2,
      title: 'Equipo Técnico Certificado',
      desc: 'Arquitectos del paisaje, ingenieros agrónomos y cuadrillas con certificación en alturas.',
      highlight: 'Personal propio',
    },
    {
      icon: Wrench,
      title: 'Tecnología & Maquinaria Silenciosa',
      desc: 'Herramientas eléctricas de baja emisión sonora que respetan la tranquilidad de su hogar u oficina.',
      highlight: 'Cero emisiones',
    },
    {
      icon: Sprout,
      title: 'Especies Botánicas Certificadas',
      desc: 'Viveros propios con aclimatación previa y sustratos vivos enriquecidos con micorrizas.',
      highlight: '100% Arraigo asegurado',
    },
  ];

  return (
    <section className="py-12 bg-white relative -mt-8 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card
                key={idx}
                className="p-6 border border-gray-100 hover:border-brand-emerald/40 hover:-translate-y-1 transition-all duration-300 group bg-white shadow-soft"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-forest group-hover:bg-brand-forest group-hover:text-brand-gold flex items-center justify-center transition-colors mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-bold text-brand-leaf tracking-wider uppercase mb-1">
                  {feat.highlight}
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2 font-display">
                  {feat.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {feat.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
