'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronRight, X } from 'lucide-react';

interface AsesoriaCard {
  id: number;
  title: string;
  badgeEmoji: string;
  badgeText: string;
  imageSrc: string;
  iconSrc: string;
  description: string;
  expandedDetails: string[];
}

const AUDITORIA_ASESORIA_CARDS: AsesoriaCard[] = [
  {
    id: 1,
    title: 'Sistemas de Gestion en Seguridad y Salud en el Trabajo',
    badgeEmoji: '🌍',
    badgeText: 'Expertos en cumplimiento ambiental y Seguridad y Salud en el Trabajo.',
    imageSrc: '/images/auditoria-asesoria-hd-1.png',
    iconSrc: '/images/asesoria-icon-1.png',
    description:
      'Acompañamiento integral en el diseño, implementación y auditoría de estándares mínimos del SG-SST (Resolución 0312), garantizando entornos laborales seguros y cero contingencias legales.',
    expandedDetails: [
      'Evaluación inicial de estándares mínimos y matriz de riesgos (GTC 45).',
      'Elaboración de políticas, comités (COPASST/COPASST) y protocolos de emergencia.',
      'Capacitaciones obligatorias y planes de prevención de accidentalidad.',
      'Auditorías internas previas a inspecciones del Ministerio del Trabajo.',
    ],
  },
  {
    id: 2,
    title: 'Sistema de gestion ambiental',
    badgeEmoji: '🌿',
    badgeText: 'Formulación e implementación en sistemas de implementación ambiental, y auditoria ambiental',
    imageSrc: '/images/auditoria-asesoria-hd-2.png',
    iconSrc: '/images/asesoria-icon-2.png',
    description:
      'Estructuración metodológica del SGA bajo norma ISO 14001:2015, optimizando el uso de recursos energéticos e hídricos y reduciendo el impacto ecológico de la compañía.',
    expandedDetails: [
      'Matriz de identificación y valoración de aspectos e impactos ambientales.',
      'Programas de gestión ambiental para ahorro de agua, energía y materias primas.',
      'Monitoreo de indicadores de desempeño ambiental corporativo.',
      'Acompañamiento en procesos de certificación internacional.',
    ],
  },
  {
    id: 3,
    title: 'Gestión integral de residuos sólidos',
    badgeEmoji: '♻️',
    badgeText: 'Soluciones ambientales inteligentes para empresas responsables.',
    imageSrc: '/images/auditoria-asesoria-hd-3.png',
    iconSrc: '/images/asesoria-icon-3.png',
    description:
      'Diseño e implementación de PGIRS y modelos de economía circular para el aprovechamiento técnico de residuos ordinarios y especiales con certificación.',
    expandedDetails: [
      'Línea base y cuantificación de corrientes generadas en la organización.',
      'Rutas de recolección interna, puntos ecológicos y señalización normativa.',
      'Alianzas con gestores autorizados y trazabilidad de aprovechamiento.',
      'Reporte de indicadores de sostenibilidad y desvío de vertederos.',
    ],
  },
  {
    id: 4,
    title: 'Planes de contingencia contra derrames de hidrocarburos, derivados y sustancias nocivas',
    badgeEmoji: '🛠️',
    badgeText: 'Diseñamos, mejoramos y gestionamos sistemas ambientales y SST.',
    imageSrc: '/images/auditoria-asesoria-hd-4.png',
    iconSrc: '/images/asesoria-icon-4.png',
    description:
      'Formulación estratégica de Planes de Emergencia y Contingencia (PEC) bajo Decreto 1076 / Decreto 321, con protocolos inmediatos de contención y control de derrames.',
    expandedDetails: [
      'Análisis de vulnerabilidad, modelación de dispersión y mapas de riesgo.',
      'Dotación y protocolos de kits antiderrame y barreras de contención marina y terrestre.',
      'Entrenamiento de brigadas especializadas y simulacros de respuesta.',
      'Radicación y aprobación ante la autoridad ambiental y corporaciones autónomas.',
    ],
  },
  {
    id: 5,
    title: 'Tratamiento de agua residual doméstica e industrial',
    badgeEmoji: '♻️',
    badgeText: 'Soluciones ambientales inteligentes para empresas responsables.',
    imageSrc: '/images/auditoria-asesoria-hd-5.png',
    iconSrc: '/images/asesoria-icon-5.png',
    description:
      'Ingeniería, caracterización fisicoquímica y diseño de sistemas PTAR y PTARI para cumplir estrictamente la Resolución 0631 de vertimientos.',
    expandedDetails: [
      'Monitoreo, aforo y caracterización de aguas residuales en laboratorio acreditado.',
      'Optimización de trenes de tratamiento (trampas de grasas, DAF, biológicos y filtración).',
      'Tramitación de permisos de vertimiento ante autoridades ambientales.',
      'Suministro y dosificación de coagulantes, floculantes y bacterias biodegradadoras.',
    ],
  },
  {
    id: 6,
    title: 'Tratamites ambientales',
    badgeEmoji: '🌱',
    badgeText: 'Gestión ambiental y SST con responsabilidad y experiencia.',
    imageSrc: '/images/auditoria-asesoria-hd-6.png',
    iconSrc: '/images/asesoria-icon-6.png',
    description:
      'Gestión integral ante corporaciones autónomas regionales (CAR, SDA, ANLA) de licencias, concesiones de aguas, permisos de emisiones y registros legales.',
    expandedDetails: [
      'Concesión de aguas superficiales y subterráneas.',
      'Permisos de emisiones atmosféricas y fuentes fijas.',
      'Planes de manejo ambiental y seguimiento a requerimientos de la autoridad.',
      'Radicación de informes de cumplimiento ambiental (ICA).',
    ],
  },
  {
    id: 7,
    title: 'Consultoria en productos de tratamientos de aguas',
    badgeEmoji: '🌱',
    badgeText: 'Gestión ambiental y SST con responsabilidad y experiencia.',
    imageSrc: '/images/auditoria-asesoria-hd-7.png',
    iconSrc: '/images/asesoria-icon-5.png',
    description:
      'Asesoría técnica en selección, pruebas de jarras y dosificación de químicos ecológicos para clarificación, desinfección y purificación de aguas.',
    expandedDetails: [
      'Pruebas de jarras in situ para optimización de reactivos químicos.',
      'Polímeros biodegradables y agentes neutralizantes de bajo impacto.',
      'Capacitación al personal técnico de planta en control de parámetros (pH, turbidez).',
      'Protocolos de seguridad química y almacenamiento según SGA.',
    ],
  },
  {
    id: 8,
    title: 'Consultoría de Regeneración de Activos Naturales',
    badgeEmoji: '🌱',
    badgeText: 'Diseño de proyectos de restauración de biodiversidad y servicios ecosistémicos.',
    imageSrc: '/images/auditoria-asesoria-hd-8.png',
    iconSrc: '/images/asesoria-icon-2.png',
    description:
      'Planes de compensación ambiental por pérdida de biodiversidad (1% de inversión obligatoria), restauración ecológica de cuencas y reforestación con especies nativas.',
    expandedDetails: [
      'Diseño y ejecución de planes de compensación por pérdida de biodiversidad.',
      'Cumplimiento de la inversión forzosa del 1% (Decreto 1076 de 2015).',
      'Reforestación protectora y enriquecimiento de coberturas vegetales nativas.',
      'Monitoreo biológico y georreferenciación de áreas restauradas.',
    ],
  },
];

export function AuditoriaAsesoriaSection() {
  const [activeCard, setActiveCard] = useState<AsesoriaCard | null>(null);

  return (
    <section id="auditoria-asesoria" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🌟</span>
            <span className="text-xl sm:text-2xl font-black text-brand-dark font-display tracking-tight">
              Nuestros servicios
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display tracking-tight leading-tight">
            Servicios de Asesoría a nuestros clientes
          </h2>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AUDITORIA_ASESORIA_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Image Box */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    quality={100}
                  />

                  {/* Icon Badge overlapping bottom of image */}
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-10">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 bg-white shadow-md flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-300">
                      <div className="relative w-12 h-12">
                        <Image
                          src={card.iconSrc}
                          alt={card.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="pt-10 pb-6 px-6 sm:px-8 text-center space-y-3">
                  <h3 className="text-lg sm:text-xl font-black text-brand-dark font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    {card.title}
                  </h3>

                  {card.badgeText && (
                    <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500 font-medium">
                      <span>{card.badgeEmoji}</span>
                      <span>{card.badgeText}</span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-100/90 hover:bg-emerald-600 text-gray-700 hover:text-white font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm"
                >
                  <span>Leer más</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expanded Details Modal */}
      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCard(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-emerald-500 bg-emerald-50 flex items-center justify-center shrink-0 p-2">
                <div className="relative w-10 h-10">
                  <Image
                    src={activeCard.iconSrc}
                    alt={activeCard.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="pr-6">
                <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
                  Servicio Especializado
                </span>
                <h4 className="text-lg font-black text-brand-dark font-display leading-tight">
                  {activeCard.title}
                </h4>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal pt-1">
              {activeCard.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-700 block">
                Alcance y entregables:
              </span>
              <ul className="space-y-1.5">
                {activeCard.expandedDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex justify-end">
              <a href="#contact" onClick={() => setActiveCard(null)}>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-md flex items-center gap-2"
                >
                  <span>Cotizar este servicio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
