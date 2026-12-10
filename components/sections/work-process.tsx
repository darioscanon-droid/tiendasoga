import React from 'react';
import { MessageSquare, Layers, Sprout, CheckCircle2, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { WORK_PROCESS_STEPS } from '@/lib/data/initial-data';

const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  Layers,
  Sprout,
  CheckCircle2,
};

export function WorkProcessSection() {
  return (
    <section id="process" className="py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#52b788_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            Metodología Ágil y Rigor Agronómico
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-white">
            Nuestro proceso en 4 sencillos pasos
          </h2>
          <p className="mt-4 text-base text-gray-300 leading-relaxed">
            Garantizamos predictibilidad en costos, cumplimiento en tiempos y un desarrollo botánico vigoroso sin contratiempos.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {WORK_PROCESS_STEPS.map((step, idx) => {
            const Icon = iconMap[step.icon] || MessageSquare;
            return (
              <div
                key={idx}
                className="relative bg-brand-forest/40 border border-brand-forest/80 rounded-3xl p-7 hover:border-brand-emerald transition-all duration-300 group hover:-translate-y-1"
              >
                {/* Step Number Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-forest text-brand-gold group-hover:bg-brand-emerald group-hover:text-brand-dark flex items-center justify-center transition-colors shadow-lg">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-4xl font-black font-display text-white/20 group-hover:text-brand-emerald/40 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 font-display">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {step.desc}
                </p>

                {/* Arrow indicator between steps for desktop */}
                {idx < WORK_PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-brand-gold/60">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
