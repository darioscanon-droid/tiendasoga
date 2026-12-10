'use client';

import React, { useState } from 'react';
import { CalendarCheck, Users2, FlaskConical, ShieldCheck, ArrowRight, Droplets } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface WaterFeature {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  highlight: string;
  title: string;
  desc: string;
  extra: string;
}

const WATER_FEATURES: WaterFeature[] = [
  {
    id: 1,
    icon: CalendarCheck,
    highlight: 'RESPUESTA EN < 24H',
    title: 'Diagnóstico Hídrico In-Situ',
    desc: 'Agenda de inmediato la inspección técnica de su PTAP o PTAR con levantamiento de variables críticas en campo.',
    extra: 'Evaluación presencial de caudales, pH, turbidez y puntos de dosificación.',
  },
  {
    id: 2,
    icon: Users2,
    highlight: 'EQUIPO ESPECIALIZADO',
    title: 'Ingenieros Químicos y Sanitarios',
    desc: 'Especialistas certificados en procesos fisicoquímicos, biológicos y gestión integral de vertimientos.',
    extra: 'Acompañamiento técnico continuo ante autoridades ambientales y Secretarías de Salud.',
  },
  {
    id: 3,
    icon: FlaskConical,
    highlight: 'TECNOLOGÍA APLICADA',
    title: 'Pruebas de Jarras y Biotecnología',
    desc: 'Dosificación exacta de coagulantes, floculantes y bioaditivos para reducir lodos y costos operativos.',
    extra: 'Eliminación biológica de olores ofensivos, grasas y carga orgánica compleja.',
  },
  {
    id: 4,
    icon: ShieldCheck,
    highlight: 'RES. 0631 Y RES. 2115',
    title: 'Cumplimiento Normativo Garantizado',
    desc: 'Estabilización de parámetros DBO5, DQO, SST y calidad potable con trazabilidad y soporte de laboratorio.',
    extra: 'Proteja su operación frente a sanciones y optimice la vida útil de su infraestructura.',
  },
];

export function TratamientoAguasFeaturesSection() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="tratamiento-aguas-features" className="py-12 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WATER_FEATURES.map((feat) => {
            const Icon = feat.icon;
            const isSelected = selectedId === feat.id;

            return (
              <Card
                key={feat.id}
                onClick={() => setSelectedId(isSelected ? null : feat.id)}
                className={`p-6 border transition-all duration-300 group cursor-pointer select-none relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'border-emerald-500 shadow-xl shadow-emerald-900/10 -translate-y-1.5 bg-emerald-50/30'
                    : 'border-gray-100 hover:border-emerald-400/60 hover:-translate-y-1.5 bg-white shadow-soft hover:shadow-xl'
                }`}
              >
                {/* Brillo decorativo superior */}
                <div className="absolute top-0 right-0 w-24 h-20 bg-gradient-to-bl from-emerald-100/60 to-transparent pointer-events-none rounded-bl-3xl opacity-70 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-[#1fa33f] group-hover:text-white flex items-center justify-center transition-all duration-300 mb-4 shadow-sm group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-extrabold text-emerald-600 tracking-wider uppercase mb-1.5">
                    {feat.highlight}
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark mb-2 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                {isSelected ? (
                  <div className="mt-4 pt-3 border-t border-emerald-200/80 text-[11px] text-emerald-800 font-medium leading-relaxed animate-in fade-in duration-200 flex items-start gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat.extra}</span>
                  </div>
                ) : (
                  <div className="mt-4 pt-2 flex items-center text-[11px] font-bold text-emerald-600 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <span>Ver detalle técnico</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
