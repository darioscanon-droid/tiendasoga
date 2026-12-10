import React from 'react';
import { PhoneCall, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CtaBannerSection() {
  return (
    <section className="py-20 bg-brand-forest relative overflow-hidden">
      {/* Decorative floral/botanical subtle pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e9c46a_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-brand-dark/60 backdrop-blur-md border border-brand-emerald/30 rounded-3xl p-8 sm:p-14 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
              <span>☀️ ¡TRANSFORMA TU ENERGÍA CON SOLUCIONES SOLARES!</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight leading-snug">
              En SOGA te ofrecemos asesoría especializada, diseño e instalación de paneles solares, acompañándote en cada etapa de tu proyecto.
            </h2>

            <div className="space-y-2.5 text-sm sm:text-base text-gray-200 leading-relaxed pt-1">
              <p className="flex items-start gap-2.5">
                <span className="shrink-0 text-lg">👷‍♂️</span>
                <span>Cuenta con nuestros expertos para encontrar la mejor solución energética para tus necesidades.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <span className="shrink-0 text-lg">🌱</span>
                <span>Aprovecha la energía del sol, optimiza tus recursos y apuesta por un futuro sostenible.</span>
              </p>
              <p className="text-amber-300 font-bold pt-1 text-base">
                ¡Contáctanos y haz realidad tu proyecto solar!
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <a href="#contact" className="w-full">
              <Button variant="gold" size="lg" className="w-full justify-center font-bold shadow-lg">
                <span>Agendar Inspección Técnica</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <a href="tel:+573165321122" className="w-full">
              <Button variant="outline" size="lg" className="w-full justify-center text-white border-white/60 hover:bg-white hover:text-brand-dark">
                <PhoneCall className="w-4 h-4 mr-2 text-brand-gold" />
                <span>316 5321122 / 601 9142100</span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
