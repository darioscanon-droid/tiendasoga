'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  FileText,
  UserCheck,
  ShieldCheck,
  Activity,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Users2,
  ArrowRight,
  CheckCircle2,
  X,
  PhoneCall,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Scale,
  Award,
} from 'lucide-react';

interface AsesoriaService {
  id: number;
  title: string;
  shortDesc: string;
  category: 'implementacion' | 'auditoria' | 'salud';
  normative: string;
  fullDesc: string;
  deliverables: string[];
  businessBenefits: string[];
  icon: React.ReactNode;
}

const ASESORIA_SERVICES: AsesoriaService[] = [
  {
    id: 1,
    title: 'Diseño a la Medida del SG-SST',
    shortDesc: 'Creación de toda la estructura documental y operativa desde cero.',
    category: 'implementacion',
    normative: 'Decreto 1072 de 2015 & Res. 0312 de 2019',
    fullDesc:
      'Estructuración metodológica y personalizada del Sistema de Gestión de Seguridad y Salud en el Trabajo, ajustado rigurosamente al nivel de riesgo y número de colaboradores de su organización.',
    deliverables: [
      'Diagnóstico inicial de estándares mínimos y evaluación de línea base.',
      'Política de SST firmada, objetivos medibles y metas anuales.',
      'Matriz de Identificación de Peligros, Evaluación y Valoración de Riesgos (GTC 45).',
      'Plan de Trabajo Anual con presupuesto y asignación formal de responsabilidades.',
    ],
    businessBenefits: [
      'Cumplimiento legal del 100% ante el Ministerio del Trabajo.',
      'Protección jurídica integral para directivos y representantes legales.',
      'Estructura documental ordenada y lista para auditorías oficiales.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Ejecución y Acompañamiento',
    shortDesc: 'No te dejamos solo con los papeles; implementamos las actividades mes a mes.',
    category: 'implementacion',
    normative: 'Ciclo PHVA & Estándares Mínimos',
    fullDesc:
      'Asesoría técnica continua en campo y administrativa. Nos convertimos en el brazo ejecutor de su área de SST, garantizando la vivencia real de las políticas preventivas y el cumplimiento de cronogramas.',
    deliverables: [
      'Despliegue operativo mensual del Plan de Trabajo y Cronograma de Capacitaciones.',
      'Asesoría técnica y secretaría en reuniones mensuales del COPASST o Vigía SST.',
      'Seguimiento a indicadores de accidentalidad, severidad y ausentismo laboral.',
      'Auditorías periódicas de campo e inspecciones planeadas de puestos de trabajo.',
    ],
    businessBenefits: [
      'Reducción comprobada de la tasa de accidentabilidad y días perdidos.',
      'Acompañamiento profesional sin sobrecargar la nómina interna.',
      'Mantenimiento continuo de los estándares exigidos por la ARL.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Auditorías de Cumplimiento Legal',
    shortDesc: 'Verificación exhaustiva del cumplimiento de la normatividad laboral y estándares mínimos.',
    category: 'auditoria',
    normative: 'Art. 2.2.4.6.29 Decreto 1072 & Res. 0312',
    fullDesc:
      'Evaluación técnica sistemática e independiente para medir la conformidad de su SG-SST frente a la legislación colombiana vigente, previniendo sanciones administrativas y multas de hasta 500 SMLMV.',
    deliverables: [
      'Informe detallado de auditoría de cumplimiento con matriz de hallazgos.',
      'Evaluación porcentual de estándares mínimos oficiales ante el MinTrabajo.',
      'Revisión documental de actas, inducciones, EPP y exámenes ocupacionales.',
      'Plan de acción preventivo, correctivo y de mejora continua con fechas de cierre.',
    ],
    businessBenefits: [
      'Identificación temprana de no conformidades antes de visitas de inspectores.',
      'Cero multas y contingencias laborales o parafiscales.',
      'Tranquilidad para accionistas y gerencia general con respaldo técnico idóneo.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Mediciones Higiénicas',
    shortDesc: 'Evaluación de ruido, iluminación y material particulado en los puestos de trabajo.',
    category: 'salud',
    normative: 'Resolución 2400 de 1979 & Res. 1792 de 1990',
    fullDesc:
      'Estudios cuantitativos de higiene industrial con equipos calibrados de alta precisión para cuantificar la exposición a factores de riesgo físicos y químicos en los ambientes laborales.',
    deliverables: [
      'Sonometrías ambientales y dosimetrías de ruido continuo/intermitente.',
      'Estudios de luxometría e iluminación en oficinas y plantas industriales.',
      'Monitoreo ambiental de material particulado y vapores orgánicos.',
      'Informe técnico certificado con curvas de atenuación y recomendaciones de control.',
    ],
    businessBenefits: [
      'Prevención de enfermedades laborales (hipoacusia, fatiga visual, etc.).',
      'Definición precisa del tipo de EPP requerido según la exposición real.',
      'Soporte técnico probatorio ante requerimientos de EPS y ARL.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Batería de Riesgo Psicosocial',
    shortDesc: 'Aplicación y análisis de los instrumentos para evaluar el estrés y bienestar mental.',
    category: 'salud',
    normative: 'Resolución 2646 de 2008 & Res. 2764 de 2022',
    fullDesc:
      'Diagnóstico formal del riesgo psicosocial intra y extralaboral liderado por psicólogos especialistas con licencia en SST, aplicando los cuestionarios validados oficialmente por el Ministerio de Trabajo.',
    deliverables: [
      'Aplicación de fichas de datos generales y cuestionarios intralaborales (Formas A y B).',
      'Evaluación del estrés laboral y factores extralaborales de los colaboradores.',
      'Informe epidemiológico confidencial con baremos de riesgo por áreas.',
      'Programa de intervención y vigilancia epidemiológica psicosocial.',
    ],
    businessBenefits: [
      'Mejora sustancial en el clima laboral, motivación y retención de talento.',
      'Disminución del ausentismo asociado a estrés, burnout y ansiedad laboral.',
      'Cumplimiento estricto de la exigencia obligatoria bienal o anual del Ministerio.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Gestión de Contratistas',
    shortDesc: 'Aseguramos que tus proveedores cumplan con los mismos estándares de seguridad que tu empresa.',
    category: 'auditoria',
    normative: 'Art. 2.2.4.6.28 Decreto 1072 & Responsabilidad Solidaria',
    fullDesc:
      'Control y vigilancia técnica sobre contratistas, proveedores y personal en misión para blindar a su empresa frente a accidentes de terceros y reclamaciones de responsabilidad solidaria.',
    deliverables: [
      'Manual y procedimiento estandarizado para la selección y evaluación de contratistas en SST.',
      'Verificación previa de planillas de aportes a PILA y exámenes médicos vigentes.',
      'Control de permisos de trabajo seguro en tareas críticas (alturas, confinados, caliente).',
      'Auditorías de campo inopinadas al personal contratista en sus instalaciones.',
    ],
    businessBenefits: [
      'Protección y blindaje jurídico absoluto ante demandas de responsabilidad civil.',
      'Aseguramiento de que ningún trabajador ingrese a sus instalaciones sin cobertura ARL.',
      'Estandarización de la calidad y seguridad de todos los proveedores externos.',
    ],
    icon: (
      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export function SgSstAsesoriaServicesSection() {
  const [selectedService, setSelectedService] = useState<AsesoriaService | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'implementacion' | 'auditoria' | 'salud'>('all');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const filteredServices = ASESORIA_SERVICES.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  useEffect(() => {
    if (!isPlaying || filteredServices.length <= 1) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % filteredServices.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying, filteredServices.length]);

  const safeStart = filteredServices.length > 0 ? startIndex % filteredServices.length : 0;
  const orderedServices = [
    ...filteredServices.slice(safeStart),
    ...filteredServices.slice(0, safeStart),
  ];

  return (
    <section className="py-20 bg-[#142314] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Play/Prev/Next controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-extrabold text-emerald-400 uppercase tracking-widest font-display">
              AUDITORÍAS DE CUMPLIMIENTO LEGAL
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Servicios que Asesoramos
            </h2>
            <p className="text-sm sm:text-base text-gray-300 font-medium max-w-2xl pt-1">
              Soluciones integrales y acompañamiento especializado para estructurar, auditar y operar con total tranquilidad el Sistema de Gestión de Seguridad y Salud en el Trabajo.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pausar carrusel' : 'Reproducir carrusel'}
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-emerald-400 flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setStartIndex((prev) => (prev - 1 + filteredServices.length) % Math.max(1, filteredServices.length))
              }
              aria-label="Anterior"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setStartIndex((prev) => (prev + 1) % Math.max(1, filteredServices.length))
              }
              aria-label="Siguiente"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Todos los Servicios (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('implementacion')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === 'implementacion'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Diseño & Ejecución
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('auditoria')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === 'auditoria'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Auditorías & Contratistas
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('salud')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === 'salud'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Higiene & Psicosocial
            </button>
          </div>
        </div>

        {/* 6 Cards Interactive Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {orderedServices.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-gray-100/90 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 sm:p-8 flex flex-col justify-between text-center relative group overflow-hidden"
            >
              {/* Top ambient hover line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Number indicator badge */}
              <div className="absolute top-4 right-4">
                <span className="text-[11px] font-black text-gray-400 group-hover:text-emerald-600 transition-colors">
                  0{service.id}
                </span>
              </div>

              <div>
                {/* Circular Icon with Dashed Border as in user screenshot */}
                <div className="flex justify-center mb-6 pt-1">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-emerald-400/80 p-1 flex items-center justify-center group-hover:scale-105 group-hover:border-emerald-600 transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-600/20 group-hover:bg-emerald-700 transition-colors">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-3 mb-6">
                  <h3 className="text-lg sm:text-xl font-black text-brand-dark font-display leading-snug group-hover:text-emerald-700 transition-colors min-h-[54px] flex items-center justify-center">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Button: Ver Alcance & Normativa */}
              <div className="pt-3 border-t border-gray-100/80">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-100/90 hover:bg-emerald-600 text-gray-700 hover:text-white font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm group/btn"
                >
                  <span className="group-hover/btn:translate-x-0.5 transition-transform">Ver Alcance y Normativa</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel / Navigation Indicators like the dot in the screenshot */}
        <div className="mt-12 flex items-center justify-center gap-2">
          {filteredServices.map((_, idx) => (
            <span
              key={idx}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeSlideIndex === idx
                  ? 'w-8 bg-emerald-600'
                  : 'w-2.5 bg-emerald-200 hover:bg-emerald-400 cursor-pointer'
              }`}
              onClick={() => setActiveSlideIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all duration-300 animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 p-6 sm:p-8 text-white relative">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{selectedService.normative}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
                  {selectedService.icon}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
                    {selectedService.title}
                  </h3>
                  <p className="text-emerald-100 text-xs sm:text-sm mt-1">
                    Asesoría Técnica y Legal Especializada SOGA
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2">
                  Descripción Especializada
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  {selectedService.fullDesc}
                </p>
              </div>

              {/* Deliverables */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Entregables y Alcance Técnico</span>
                </h4>
                <ul className="grid grid-cols-1 gap-2.5">
                  {selectedService.deliverables.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100"
                    >
                      <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business Benefits */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Beneficios para su Empresa</span>
                </h4>
                <ul className="space-y-2">
                  {selectedService.businessBenefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors"
                >
                  Cerrar
                </button>
                <a
                  href={`https://wa.me/573105742204?text=${encodeURIComponent(
                    `Hola, requiero información y cotización especializada sobre el servicio de SG-SST: ${selectedService.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all duration-300"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Solicitar Asesoría por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
