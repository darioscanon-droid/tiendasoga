'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, FileSearch, AlertTriangle, FileCheck, Users } from 'lucide-react';

interface FuncCard {
  id: number;
  title: string;
  desc: string;
  iconSrc: string;
  modalDetail: string;
}

const AUDITOR_FUNCTIONS: FuncCard[] = [
  {
    id: 1,
    title: 'Evaluación de Cumplimiento Legal',
    desc: 'Verificar el cumplimiento de leyes locales, nacionales e internacionales.',
    iconSrc: '/images/auditoria-func-icon-1.png',
    modalDetail: 'Revisión exhaustiva y sistemática de matrices legales, licencias, permisos de vertimientos, emisiones, captaciones y resoluciones ambientales obligatorias ante las autoridades.',
  },
  {
    id: 2,
    title: 'Identificación de Pasivos Ambientales',
    desc: 'Detectar daños o deudas ecológicas ocultas en sitios de operación.',
    iconSrc: '/images/auditoria-func-icon-2.png',
    modalDetail: 'Diagnóstico en campo para identificar impactos no remediados en suelos, aguas subterráneas y residuos históricos, mitigando contingencias económicas y legales.',
  },
  {
    id: 3,
    title: 'Control de Riesgos Operativos',
    desc: 'Prevenir accidentes químicos, derrames o fugas mediante el análisis de procesos.',
    iconSrc: '/images/auditoria-func-icon-3.png',
    modalDetail: 'Evaluación de protocolos de seguridad química, planes de contingencia, diques de contención y almacenamiento seguro de sustancias peligrosas.',
  },
  {
    id: 4,
    title: 'Validación de Sistemas de Gestión',
    desc: 'Auditar bajo estándares internacionales como la ISO 14001:2015.',
    iconSrc: '/images/auditoria-func-icon-4.png',
    modalDetail: 'Comprobación de conformidad de procesos, metas ambientales, políticas corporativas y preparación previa para auditorías de entes certificadores oficiales.',
  },
  {
    id: 5,
    title: 'Capacitación de Personal',
    desc: 'Elevar la cultura ecológica y la preparación del equipo ante inspecciones normativas.',
    iconSrc: '/images/auditoria-func-icon-5.png',
    modalDetail: 'Entrenamiento técnico a brigadas, comités ambientales y líderes operativos en respuesta ante incidentes, normativa legal vigente y mejores prácticas sostenibles.',
  },
];

export function AuditoriaFuncionesSection() {
  const [selectedFunc, setSelectedFunc] = React.useState<FuncCard | null>(null);

  return (
    <section className="py-20 bg-[#f4f7f4]/80 relative overflow-hidden">
      {/* Background soft ambient accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="relative w-6 h-6">
              <Image
                src="/images/futuro-verde-badge.png"
                alt="Icono hojas"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <p className="text-xs sm:text-sm font-extrabold text-emerald-800 uppercase tracking-widest font-display">
            EL PAPEL DEL AUDITOR VA MÁS ALLÁ DE &ldquo;REVISAR PAPELES&rdquo;; SOMOS LOS OJOS TÉCNICOS DE LA ALTA DIRECCIÓN
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display tracking-tight leading-tight">
            Funciones Críticas del Auditor Ambiental
          </h2>
        </div>

        {/* 5 Cards Grid: 4 en la primera fila, 1 centrada en la segunda fila */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {AUDITOR_FUNCTIONS.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 sm:p-8 flex flex-col justify-between text-center relative group"
            >
              {/* Top Circular Icon with Dashed Border */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center p-2 bg-emerald-50/50 group-hover:scale-105 group-hover:bg-emerald-50 transition-all duration-300">
                  <div className="relative w-14 h-14">
                    <Image
                      src={item.iconSrc}
                      alt={item.title}
                      fill
                      quality={100}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-3 mb-6">
                <h3 className="text-lg sm:text-xl font-black text-brand-dark font-display leading-snug group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Botón Leer Más */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedFunc(item)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-100/80 hover:bg-emerald-600 text-gray-700 hover:text-white font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm"
                >
                  <span>Leer Más</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Fila Inferior con la 5ta tarjeta (Capacitación de Personal) centrada */}
        <div className="mt-8 flex justify-center">
          <div className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
            {AUDITOR_FUNCTIONS.slice(4, 5).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 sm:p-8 flex flex-col justify-between text-center relative group"
              >
                {/* Top Circular Icon with Dashed Border */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center p-2 bg-emerald-50/50 group-hover:scale-105 group-hover:bg-emerald-50 transition-all duration-300">
                    <div className="relative w-14 h-14">
                      <Image
                        src={item.iconSrc}
                        alt={item.title}
                        fill
                        quality={100}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-3 mb-6">
                  <h3 className="text-lg sm:text-xl font-black text-brand-dark font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Botón Leer Más */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedFunc(item)}
                    className="w-full py-2.5 px-4 rounded-xl bg-gray-100/80 hover:bg-emerald-600 text-gray-700 hover:text-white font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm"
                  >
                    <span>Leer Más</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal interactivo al hacer click en "Leer Más" */}
      {selectedFunc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedFunc(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center p-2 shrink-0 bg-emerald-50">
                <div className="relative w-11 h-11">
                  <Image
                    src={selectedFunc.iconSrc}
                    alt={selectedFunc.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
                  Función Especializada
                </span>
                <h4 className="text-xl font-black text-brand-dark font-display">
                  {selectedFunc.title}
                </h4>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed font-normal pt-2">
              {selectedFunc.modalDetail}
            </p>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedFunc(null)}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors shadow-md"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
