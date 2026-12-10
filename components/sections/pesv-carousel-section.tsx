'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  FileText, 
  Truck, 
  ClipboardCheck, 
  AlertTriangle, 
  Navigation, 
  GraduationCap, 
  Search,
  Pause,
  Play
} from 'lucide-react';

interface PesvSpecializedCard {
  id: number;
  title: string;
  badgeEmoji?: string;
  badgeText: string;
  imageSrc: string;
  iconType: 'document' | 'truck' | 'outsourcing' | 'school' | 'investigation' | 'checklist' | 'route';
  description: string;
  expandedDetails: string[];
}

const PESV_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Diseño Documental del PESV',
    badgeEmoji: '🌍',
    badgeText: 'Estructuración completa de los pilares del plan estratégico de acuerdo con la normatividad.',
    imageSrc: '/images/pesv-carousel-1.png',
    iconType: 'document',
    description:
      'Formulación y estructuración metódica de los 24 pasos y pilares del PESV bajo la Resolución 40595 de 2022 del Ministerio de Transporte, adaptado al nivel de la empresa (Básico, Estándar, Avanzado).',
    expandedDetails: [
      'Construcción y formalización de la Política de Seguridad Vial de la alta gerencia.',
      'Manual de funciones y responsabilidades para conductores y coordinadores viales.',
      'Matriz de requisitos legales y normatividad de tránsito vigente en Colombia.',
      'Cronograma anual de actividades y asignación del presupuesto del PESV.',
    ],
  },
  {
    id: 2,
    title: 'Auditoría de Cumplimiento Vial',
    badgeEmoji: '🛡️',
    badgeText: 'Evaluación externa e independiente para medir la efectividad y el estado del PESV.',
    imageSrc: '/images/pesv-carousel-2.png',
    iconType: 'truck',
    description:
      'Evaluación técnica independiente para auditar la conformidad de las prácticas viales, inspecciones preoperacionales y programas de mantenimiento preventivo de la flota.',
    expandedDetails: [
      'Inspección in situ de vehículos propios, arrendados y de colaboradores en misión.',
      'Auditoría a hojas de vida de conductores, comparendos y exámenes médicos ocupacionales.',
      'Revisión de carpetas técnicas de mantenimiento preventivo y correctivo.',
      'Informe ejecutivo de brechas con semaforización de cumplimiento normativo.',
    ],
  },
  {
    id: 3,
    title: 'Tercerización (Outsourcing) del Comité de Seguridad Vial',
    badgeEmoji: '👥',
    badgeText: 'Acompañamiento especializado para liderar y gestionar las decisiones del comité.',
    imageSrc: '/images/pesv-carousel-3.png',
    iconType: 'outsourcing',
    description:
      'Asesoría técnica y secretaría técnica especializada para presidir, documentar y hacer seguimiento efectivo a las reuniones periódicas del Comité de Seguridad Vial.',
    expandedDetails: [
      'Actas oficiales de comités periódicos con soporte legal y técnico.',
      'Seguimiento mensual al cumplimiento de indicadores de gestión y accidentalidad.',
      'Planificación de campañas de sensibilización vial y semanas de la seguridad.',
      'Rendición de cuentas anual ante la Gerencia General y el SG-SST.',
    ],
  },
  {
    id: 4,
    title: 'Escuela de Prevención y Manejo Defensivo',
    badgeEmoji: '🛠️',
    badgeText: 'Capacitación teórico-práctica y certificación para actores viales de la organización.',
    imageSrc: '/images/pesv-carousel-4.png',
    iconType: 'school',
    description:
      'Programas vivenciales de formación técnica y sensibilización en hábitos de conducción preventiva, normas de tránsito, velocidad segura y mitigación de factores de distracción.',
    expandedDetails: [
      'Talleres prácticos de técnicas de manejo defensivo y ergonomía al volante.',
      'Sensibilización sobre fatiga, microsueño, alcohol y sustancias psicoactivas.',
      'Entrenamiento en primeros auxilios básicos ante siniestros viales.',
      'Certificados de asistencia y aprobación válidos ante el Ministerio de Transporte.',
    ],
  },
  {
    id: 5,
    title: 'Investigación Especializada de Siniestros Viales',
    badgeEmoji: '🔍',
    badgeText: 'Análisis pericial de causas raíz para implementar acciones correctivas eficaces.',
    imageSrc: '/images/pesv-carousel-5.png',
    iconType: 'investigation',
    description:
      'Metodología técnica de investigación forense y análisis reconstructivo de accidentes viales para identificar factores humanos, mecánicos y de infraestructura.',
    expandedDetails: [
      'Levantamiento planimétrico y registro fotográfico en el punto del incidente.',
      'Análisis de causa raíz bajo metodologías de árbol de causas y diagrama de Ishikawa.',
      'Definición de acciones correctivas inmediatas para evitar la recurrencia.',
      'Soporte técnico ante aseguradoras y requerimientos de la Superintendencia de Transporte.',
    ],
  },
  {
    id: 6,
    title: 'Gestión de Inspecciones Preoperacionales',
    badgeEmoji: '🌱',
    badgeText: 'Implementación de herramientas (físicas o digitales) para el control diario del estado de los vehículos.',
    imageSrc: '/images/pesv-carousel-6.png',
    iconType: 'checklist',
    description:
      'Implementación de listas de chequeo preoperacional digital y física para verificar el estado técnico-mecánico antes de cada viaje (neumáticos, frenos, fluidos y equipo de carretera).',
    expandedDetails: [
      'Digitalización en tiempo real de formularios de inspección preoperacional móvil.',
      'Alertas automáticas de defectos críticos que inhabilitan la salida del vehículo.',
      'Trazabilidad histórica de fallas mecánicas para el plan de mantenimiento.',
      'Capacitación a conductores en verificación de componentes clave de seguridad.',
    ],
  },
  {
    id: 7,
    title: 'Asesoría en Planes de Rutas Seguras',
    badgeEmoji: '🌱',
    badgeText: 'Trazado y análisis de rutas para operaciones logísticas, minimizando la exposición a factores de riesgo en la vía.',
    imageSrc: '/images/pesv-carousel-7.png',
    iconType: 'route',
    description:
      'Estudio topográfico y análisis de riesgos viales por tramos (puntos ciegos, zonas escolares, iluminación, estado de la calzada) para diseñar hojas de ruta seguras para la flota.',
    expandedDetails: [
      'Mapeo georreferenciado de rutas críticas y puntos de alta siniestralidad.',
      'Definición de velocidades máximas recomendadas y zonas de parada segura.',
      'Instrucciones de contingencia ante bloqueos viales, clima adverso o varadas.',
      'Optimización de tiempos de traslado con reducción del estrés al volante.',
    ],
  },
];

const SANEAMIENTO_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Diseño de Manuales de Saneamiento',
    badgeText: 'Documentación completa de los 4 programas básicos (Agua, Residuos, Limpieza y Plagas).',
    imageSrc: '/images/pesv-carousel-1.png',
    iconType: 'document',
    description:
      'Estructuración técnica de manuales y procedimientos operativos estandarizados de saneamiento básico según normativa sanitaria vigente, adaptado a cada área de la empresa.',
    expandedDetails: [
      'Programa de Limpieza y Desinfección de superficies y áreas operativas.',
      'Programa de Manejo Integral de Residuos Sólidos y Peligrosos.',
      'Programa de Abastecimiento y Control de Calidad del Agua Potable.',
      'Programa de Control Integral de Plagas y Vectores (MIP).',
    ],
  },
  {
    id: 2,
    title: 'Auditorías de Tercera Parte',
    badgeText: 'Evaluación independiente a sus proveedores de limpieza o control de plagas.',
    imageSrc: '/images/pesv-carousel-2.png',
    iconType: 'truck',
    description:
      'Auditoría externa e imparcial para fiscalizar y verificar el estricto cumplimiento técnico, ambiental y sanitario de los proveedores de servicios de saneamiento.',
    expandedDetails: [
      'Inspección in situ de protocolos de aplicación química y fichas técnicas.',
      'Verificación de licencias sanitarias y certificaciones del personal aplicador.',
      'Auditoría a registros de disposición de residuos y trampas de grasa.',
      'Emisión de informe de hallazgos y plan de acciones correctivas.',
    ],
  },
  {
    id: 3,
    title: 'Trámite de Conceptos Sanitarios',
    badgeText: 'Apoyo técnico para visitas de entes reguladores (Secretarías de Salud).',
    imageSrc: '/images/pesv-carousel-3.png',
    iconType: 'outsourcing',
    description:
      'Acompañamiento integral antes, durante y después de las visitas de inspección, vigilancia y control de las Secretarías de Salud para asegurar el Concepto Favorable.',
    expandedDetails: [
      'Diagnóstico de brechas previo a la visita oficial de la Secretaría de Salud.',
      'Acompañamiento presencial durante la diligencia de inspección.',
      'Subsanación y respuesta técnica a requerimientos sanitarios.',
      'Seguimiento hasta la obtención y ratificación del Concepto Favorable.',
    ],
  },
  {
    id: 4,
    title: 'Implementación de Puntos Ecológicos',
    badgeText: 'Diseño de estaciones de clasificación de residuos según normativa de colores.',
    imageSrc: '/images/pesv-carousel-4.png',
    iconType: 'school',
    description:
      'Diseño, dimensionamiento y ubicación estratégica de estaciones de clasificación y separación en la fuente bajo el código de colores de la Resolución 2184.',
    expandedDetails: [
      'Cálculo de capacidad y volumen de generación por área de trabajo.',
      'Señalización técnica y rotulado normativo según el Sistema Globalmente Armonizado.',
      'Capacitación vivencial al personal en separación correcta de residuos.',
      'Trazabilidad y registro de pesaje para indicadores de aprovechamiento.',
    ],
  },
];

const BARRERAS_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Suministro de barreras de contención',
    badgeEmoji: '🌊',
    badgeText: 'Barreras flotantes para controlar y evitar la propagación de hidrocarburos y contaminantes en cuerpos de agua.',
    imageSrc: '/images/barreras-carrusel-1.png',
    iconType: 'route',
    description:
      'Barreras flotantes para controlar y evitar la propagación de hidrocarburos y contaminantes en cuerpos de agua.',
    expandedDetails: [
      'Flotadores cilíndricos de espuma de célula cerrada con alta flotabilidad.',
      'Tejido de poliéster recubierto en PVC resistente a hidrocarburos y rayos UV.',
      'Faldón lastrado con cadena de acero galvanizado para estabilidad en corriente.',
      'Conectores rápidos de aluminio tipo ASTM en secciones de 15 y 30 metros.',
    ],
  },
  {
    id: 2,
    title: 'Barreras absorbentes',
    badgeEmoji: '🛡️',
    badgeText: 'Soluciones para absorber aceites e hidrocarburos en superficies acuáticas e industriales.',
    imageSrc: '/images/barreras-carrusel-2.png',
    iconType: 'checklist',
    description:
      'Soluciones para absorber aceites e hidrocarburos en superficies acuáticas e industriales.',
    expandedDetails: [
      'Cordones y barreras oleofílicas de polipropileno 100% hidrófobo (repelen el agua).',
      'Alta retención de aceites, combustibles y derivados de petróleo en superficie.',
      'Malla externa reforzada con ganchos y argollas para acople continuo.',
      'Ideales para ríos, lagunas, canales industriales, muelles y trampas de grasa.',
    ],
  },
  {
    id: 3,
    title: 'Control de derrames ambientales',
    badgeEmoji: '⚠️',
    badgeText: 'Suministro de elementos para controlar derrames y minimizar la dispersión de sustancias contaminantes.',
    imageSrc: '/images/barreras-carrusel-3.png',
    iconType: 'investigation',
    description:
      'Suministro de elementos para controlar derrames y minimizar la dispersión de sustancias contaminantes.',
    expandedDetails: [
      'Kits de respuesta con paños, almohadillas, cordones absorbentes y barreras.',
      'Insumos certificados para contención desde embarcación o zona ribereña.',
      'Bolsas de disposición de residuos peligrosos (RESPEL) y EPP especializado.',
      'Cumplimiento normativo para Planes de Contingencia (PEC) y auditorías.',
    ],
  },
  {
    id: 4,
    title: 'Instalación de barreras de contención',
    badgeEmoji: '🛠️',
    badgeText: 'Apoyo en la instalación y disposición de barreras para proteger zonas de riesgo y áreas sensibles.',
    imageSrc: '/images/barreras-carrusel-4.png',
    iconType: 'truck',
    description:
      'Apoyo en la instalación y disposición de barreras para proteger zonas de riesgo y áreas sensibles.',
    expandedDetails: [
      'Despliegue asistido desde muelle o embarcación con carretes y anclajes.',
      'Protección estratégica de bocatomas, puertos, ríos y áreas ecológicas sensibles.',
      'Definición técnica de ángulos de deflexión y puntos de recuperación.',
      'Capacitación práctica a brigadas en tendido, operación y recolección.',
    ],
  },
  {
    id: 5,
    title: 'Asesoría en soluciones de contención',
    badgeEmoji: '🧭',
    badgeText: 'Orientación para seleccionar las barreras adecuadas según el tipo de contaminante y las condiciones del entorno.',
    imageSrc: '/images/barreras-carrusel-5.png',
    iconType: 'document',
    description:
      'Orientación para seleccionar las barreras adecuadas según el tipo de contaminante y las condiciones del entorno.',
    expandedDetails: [
      'Dimensionamiento técnico según volumen potencial de derrame y oleaje/corriente.',
      'Selección entre barrera permanente, de despliegue rápido u oleofílica absorbente.',
      'Integración con protocolos operativos normalizados Nivel Tier 1, 2 y 3.',
      'Acompañamiento de ingeniería ambiental SOGA en todo el territorio nacional.',
    ],
  },
];

const GEOMEMBRANAS_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Suministro de geomembranas',
    badgeEmoji: '🛡️',
    badgeText: 'Comercialización de geomembranas de alta resistencia para impermeabilización y protección de superficies.',
    imageSrc: '/images/geomembranas-carrusel-1.png',
    iconType: 'document',
    description:
      'Comercialización de geomembranas de alta resistencia para impermeabilización y protección de superficies.',
    expandedDetails: [
      'Asesoría en selección de geomembranas HDPE y LLDPE en calibres de 30 a 60 mils.',
      'Suministro de geotextiles complementarios para protección mecánica.',
      'Materiales resistentes a químicos agresivos, lixiviados y radiación UV.',
      'Certificados de calidad de fábrica y trazabilidad de cada rollo.',
    ],
  },
  {
    id: 2,
    title: 'Instalación de geomembranas',
    badgeEmoji: '🛠️',
    badgeText: 'Instalación especializada para garantizar superficies impermeables y sistemas de contención seguros.',
    imageSrc: '/images/geomembranas-carrusel-2.png',
    iconType: 'truck',
    description:
      'Instalación especializada para garantizar superficies impermeables y sistemas de contención seguros.',
    expandedDetails: [
      'Preparación de superficies, perfilado de taludes y zanjas de anclaje.',
      'Despliegue y modulación técnica optimizando el rendimiento en obra.',
      'Cobertura para reservorios, lagunas de oxidación, PTAR y rellenos.',
      'Cuadrillas certificadas bajo estrictos estándares de seguridad industrial.',
    ],
  },
  {
    id: 3,
    title: 'Termosoldadura y unión de geomembranas',
    badgeEmoji: '🔥',
    badgeText: 'Unión de láminas mediante equipos especializados para lograr sellados resistentes y confiables.',
    imageSrc: '/images/geomembranas-carrusel-3.png',
    iconType: 'checklist',
    description:
      'Unión de láminas mediante equipos especializados para lograr sellados resistentes y confiables.',
    expandedDetails: [
      'Termofusión por cuña caliente para costuras longitudinales de doble canal.',
      'Soldadura por extrusión en detalles, parches, tuberías y esquinas.',
      'Pruebas de calidad y verificación de soldaduras en campo.',
      'Garantía de estanqueidad continua y sellado libre de filtraciones.',
    ],
  },
  {
    id: 4,
    title: 'Impermeabilización de proyectos industriales y ambientales',
    badgeEmoji: '🌍',
    badgeText: 'Protección de suelos y sistemas de contención para proyectos mineros, industriales y ambientales.',
    imageSrc: '/images/geomembranas-carrusel-4.png',
    iconType: 'route',
    description:
      'Protección de suelos y sistemas de contención para proyectos mineros, industriales y ambientales.',
    expandedDetails: [
      'Impermeabilización para minería, agroindustria, rellenos sanitarios y biodigestores.',
      'Contención secundaria de tanques, piscinas de lodos y canales hídricos.',
      'Suministro de geotextiles complementarios de alta resistencia.',
      'Cumplimiento normativo ambiental vigente para protección de suelos.',
    ],
  },
  {
    id: 5,
    title: 'Inspección y mantenimiento',
    badgeEmoji: '🔍',
    badgeText: 'Revisión de instalaciones y evaluación de posibles daños para conservar la integridad del sistema de impermeabilización.',
    imageSrc: '/images/geomembranas-carrusel-5.png',
    iconType: 'investigation',
    description:
      'Revisión de instalaciones y evaluación de posibles daños para conservar la integridad del sistema de impermeabilización.',
    expandedDetails: [
      'Pruebas de calidad no destructivas: presión de aire, caja de vacío y chispero.',
      'Reparación de geomembranas ante perforaciones, fisuras o desgaste.',
      'Diagnóstico preventivo de uniones, botas de tubería y anclajes.',
      'Informes técnicos de integridad y recomendaciones de mantenimiento.',
    ],
  },
];

const CONTENCION_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Sistemas de contención de derrames',
    badgeEmoji: '🛡️',
    badgeText: 'Soluciones para controlar fugas y evitar la dispersión de líquidos peligrosos en áreas de trabajo.',
    imageSrc: '/images/contencion-sistemas-derrames.png',
    iconType: 'checklist',
    description:
      'Soluciones para controlar fugas y evitar la dispersión de líquidos peligrosos en áreas de trabajo.',
    expandedDetails: [
      'Estibas de contención modular para tambores de 55 galones y tanques IBC.',
      'Rejillas desmontables de alta resistencia y cubetos de captación con drenaje.',
      'Fabricadas en polietileno virgen de alta densidad (HDPE) con máxima resistencia química.',
      'Prevención de derrames y cumplimiento de normativas ambientales y de seguridad industrial.',
    ],
  },
  {
    id: 2,
    title: 'Diques de contención',
    badgeEmoji: '🛠️',
    badgeText: 'Suministro de sistemas de contención flexibles para vehículos, maquinaria, tambores y equipos industriales.',
    imageSrc: '/images/contencion-diques-flexibles.png',
    iconType: 'truck',
    description:
      'Suministro de sistemas de contención flexibles para vehículos, maquinaria, tambores y equipos industriales.',
    expandedDetails: [
      'Diques portátiles flexibles y bermas de rápido despliegue sin herramientas.',
      'Sistemas de contención para vehículos, maquinaria, tambores y áreas de trasvase.',
      'Estructuras plegables y reutilizables sin necesidad de obras civiles.',
      'Lonas de alta tenacidad resistentes a hidrocarburos, aceites y sustancias corrosivas.',
    ],
  },
  {
    id: 3,
    title: 'Contención para almacenamiento de sustancias químicas',
    badgeEmoji: '⚗️',
    badgeText: 'Productos diseñados para almacenar de forma segura aceites, combustibles y productos químicos.',
    imageSrc: '/images/contencion-quimicos-almacenamiento.png',
    iconType: 'school',
    description:
      'Productos diseñados para almacenar de forma segura aceites, combustibles y productos químicos.',
    expandedDetails: [
      'Estaciones modulares de contención diseñadas para tambores de químicos y aceites.',
      'Prevención de derrames y contención de goteos en bodegas y zonas de almacenamiento.',
      'Rejillas anticorrosivas con excelente capacidad de soporte de carga y drenaje.',
      'Cumplimiento de estándares de seguridad ambiental para líquidos peligrosos.',
    ],
  },
  {
    id: 4,
    title: 'Contención secundaria',
    badgeEmoji: '🛡️',
    badgeText: 'Sistemas que proporcionan una protección adicional ante posibles fugas o derrames de recipientes y tanques.',
    imageSrc: '/images/contencion-secundaria-tanques.png',
    iconType: 'route',
    description:
      'Sistemas que proporcionan una protección adicional ante posibles fugas o derrames de recipientes y tanques.',
    expandedDetails: [
      'Diques y cubetos perimetrales de retención para tanques estacionarios e industriales.',
      'Recubrimientos e impermeabilización técnica con alta resistencia química.',
      'Cumplimiento con normativas EPA 40 CFR 264.175 y directrices SPCC.',
      'Sistemas de drenaje de aguas lluvias con válvulas de retención de derrames.',
    ],
  },
  {
    id: 5,
    title: 'Asesoría en sistemas de contención',
    badgeEmoji: '📋',
    badgeText: 'Orientación para identificar necesidades y seleccionar soluciones de acuerdo con los riesgos de cada operación.',
    imageSrc: '/images/contencion-asesoria-auditoria.png',
    iconType: 'checklist',
    description:
      'Orientación para identificar necesidades y seleccionar soluciones de acuerdo con los riesgos de cada operación.',
    expandedDetails: [
      'Diagnóstico in situ de bodegas químicas, zonas de trasvase y patios de almacenamiento.',
      'Matriz de compatibilidad química y cálculo de capacidad de retención según normativas.',
      'Selección de estibas, cubetos, diques flexibles o barreras según el riesgo operativo.',
      'Capacitación al personal en prevención de derrames y uso de kits de respuesta inmediata.',
    ],
  },
];

const ABSORBENTES_SPECIALIZED_CARDS: PesvSpecializedCard[] = [
  {
    id: 1,
    title: 'Absorbentes industriales',
    badgeEmoji: '💧',
    badgeText: 'Productos para absorber aceites, hidrocarburos y líquidos industriales.',
    imageSrc: '/images/absorbentes-carrusel-1.png',
    iconType: 'checklist',
    description:
      'Productos para absorber aceites, hidrocarburos y líquidos industriales.',
    expandedDetails: [
      'Paños y rollos de microfibra de polipropileno con tecnología de máxima retención.',
      'Capacidad de absorción superior: retienen de 15 a 20 veces su peso en líquidos.',
      'Material oleofílico e hidrófobo: absorbe aceites y combustibles sin saturarse con agua.',
      'Ideal para talleres mecánicos, plantas industriales, muelles y líneas de producción.',
    ],
  },
  {
    id: 2,
    title: 'Control y contención',
    badgeEmoji: '🛡️',
    badgeText: 'Barreras y cordones absorbentes para evitar la propagación de derrames.',
    imageSrc: '/images/absorbentes-carrusel-2.png',
    iconType: 'route',
    description:
      'Barreras y cordones absorbentes para evitar la propagación de derrames.',
    expandedDetails: [
      'Cordones absorbentes flexibles para rodear fugas en pisos y bases de maquinaria.',
      'Barreras perimetrales que previenen el ingreso de contaminantes a desagües y sumideros.',
      'Estructura moldeable y de fácil tendido para acordonar zonas críticas en minutos.',
      'Disponibles en medidas estándar para solventes, hidrocarburos y químicos agresivos.',
    ],
  },
  {
    id: 3,
    title: 'Kits para emergencias',
    badgeEmoji: '⚠️',
    badgeText: 'Equipos preparados para responder rápidamente ante derrames.',
    imageSrc: '/images/absorbentes-carrusel-3.png',
    iconType: 'truck',
    description:
      'Equipos preparados para responder rápidamente ante derrames.',
    expandedDetails: [
      'Estaciones móviles y portátiles en contenedores rodantes de alta durabilidad.',
      'Dotación integral: paños, cordones, material particulado absorbente y bolsas amarillas.',
      'Incluye elementos de protección personal (EPP): guantes de nitrilo y gafas de seguridad.',
      'Conformidad con el Decreto 1076 de 2015 para auditorías y planes de emergencia industrial.',
    ],
  },
  {
    id: 4,
    title: 'Asesoría especializada',
    badgeEmoji: '📋',
    badgeText: 'Te ayudamos a seleccionar los absorbentes adecuados según el tipo de líquido y las condiciones de tu operación.',
    imageSrc: '/images/absorbentes-carrusel-4.png',
    iconType: 'document',
    description:
      'Te ayudamos a seleccionar los absorbentes adecuados según el tipo de líquido y las condiciones de tu operación.',
    expandedDetails: [
      'Análisis técnico de matrices de sustancias peligrosas y hojas de datos de seguridad (SDS).',
      'Cálculo de volumen potencial de derrame y dimensionamiento de kits por área.',
      'Entrenamiento práctico y capacitación para brigadas de emergencia en planta.',
      'Acompañamiento profesional continuo para asegurar el cumplimiento normativo ambiental.',
    ],
  },
];

interface PesvCarouselSectionProps {
  customCards?: 'saneamiento' | 'pesv' | 'barreras' | 'geomembranas' | 'contencion' | 'absorbentes';
}

export function PesvCarouselSection({ customCards }: PesvCarouselSectionProps = {}) {
  const cardsList =
    customCards === 'saneamiento'
      ? SANEAMIENTO_SPECIALIZED_CARDS
      : customCards === 'barreras'
      ? BARRERAS_SPECIALIZED_CARDS
      : customCards === 'geomembranas'
      ? GEOMEMBRANAS_SPECIALIZED_CARDS
      : customCards === 'contencion'
      ? CONTENCION_SPECIALIZED_CARDS
      : customCards === 'absorbentes'
      ? ABSORBENTES_SPECIALIZED_CARDS
      : PESV_SPECIALIZED_CARDS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeModalCard, setActiveModalCard] = useState<PesvSpecializedCard | null>(null);

  const totalCards = cardsList.length;
  // Maximum scroll index to prevent empty trailing space
  const maxDesktopIndex = Math.max(0, totalCards - 3); // for 4 cards, max is 1
  const maxTabletIndex = Math.max(0, totalCards - 2);  // for 4 cards, max is 2
  const maxMobileIndex = Math.max(0, totalCards - 1);  // for 4 cards, max is 3

  // Auto-play movimiento automático cada 3.5 segundos con pausa al pasar el mouse
  useEffect(() => {
    if (isPaused || activeModalCard !== null) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxDesktopIndex ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, activeModalCard, maxDesktopIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxDesktopIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxDesktopIndex ? prev + 1 : 0));
  };

  const renderBadgeIcon = (iconType: PesvSpecializedCard['iconType']) => {
    switch (iconType) {
      case 'document':
        return <FileText className="w-6 h-6 text-white" />;
      case 'truck':
        return <Truck className="w-6 h-6 text-white" />;
      case 'outsourcing':
        return <Users className="w-6 h-6 text-white" />;
      case 'school':
        return <GraduationCap className="w-6 h-6 text-white" />;
      case 'investigation':
        return <Search className="w-6 h-6 text-white" />;
      case 'checklist':
        return <ClipboardCheck className="w-6 h-6 text-white" />;
      case 'route':
        return <Navigation className="w-6 h-6 text-white" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section 
      className="relative py-20 bg-[#0f291e] overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Lighting & Subtle Texture */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.25) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row with Title and Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            {/* Leaves Icon + Subtitle */}
            <div className="flex items-center gap-2">
              <svg 
                className="w-6 h-6 text-[#10b981]" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
              </svg>
              <span className="text-xs sm:text-sm font-black tracking-widest text-emerald-400 uppercase">
                NUESTRA LISTA DE SERVICIOS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight leading-tight">
              Servicios Especializados que Ofrecemos
            </h2>
          </div>

          {/* Carousel Arrows & Auto-play indicator */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Reanudar movimiento' : 'Pausar movimiento'}
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/50 bg-emerald-950/40 hover:bg-emerald-800/60 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md"
              title={isPaused ? 'Reanudar movimiento automático' : 'Pausar movimiento automático'}
            >
              {isPaused ? <Play className="w-4 h-4 fill-current ml-0.5" /> : <Pause className="w-4 h-4 fill-current" />}
            </button>
            <button
              onClick={handlePrev}
              aria-label="Anterior"
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/70 hover:border-emerald-400 bg-emerald-950/50 hover:bg-emerald-800/80 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Siguiente"
              className="w-11 h-11 rounded-xl border border-dashed border-emerald-500/70 hover:border-emerald-400 bg-emerald-950/50 hover:bg-emerald-800/80 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Carousel Slider Container */}
        <div className="overflow-hidden">
          {/* Desktop View: 3 Cards con movimiento continuo y suave */}
          <div className="hidden lg:block">
            <div 
              className={`flex gap-6 transition-transform duration-700 ease-in-out ${totalCards <= 2 ? 'justify-center max-w-4xl mx-auto' : ''}`}
              style={{
                transform: totalCards <= 2 ? 'none' : `translateX(-${currentIndex * (100 / 3 + 2.1)}%)`,
              }}
            >
              {cardsList.map((card) => (
                <div
                  key={card.id}
                  className={`${totalCards <= 2 ? 'w-[calc(50%-12px)] max-w-md' : 'w-[calc(33.333%-16px)]'} flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm`}
                >
                  <div>
                    {/* Top Image Box */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes={totalCards <= 2 ? '50vw' : '33vw'}
                        className={`${card.imageSrc === '/images/contencion-sistemas-derrames.png' ? 'object-contain p-3 bg-white' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                        quality={100}
                      />
                    </div>

                    {/* Content Section */}
                    <div className="pt-6 pb-6 px-6 sm:px-7 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h3>

                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          {card.badgeEmoji && <span>{card.badgeEmoji}</span>}
                          <span className="line-clamp-2">{card.badgeText}</span>
                        </div>
                      )}

                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Button */}
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveModalCard(card)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 hover:border-emerald-500 font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm group-hover:bg-emerald-600 group-hover:text-white"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet View: 2 Cards */}
          <div className="hidden sm:block lg:hidden">
            <div 
              className={`flex gap-6 transition-transform duration-700 ease-in-out ${totalCards <= 2 ? 'justify-center max-w-2xl mx-auto' : ''}`}
              style={{
                transform: totalCards <= 2 ? 'none' : `translateX(-${(currentIndex % (maxTabletIndex + 1)) * (50 + 2)}%)`,
              }}
            >
              {cardsList.map((card) => (
                <div
                  key={card.id}
                  className="w-[calc(50%-12px)] flex-shrink-0 bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl hover:shadow-2xl hover:border-emerald-500/60 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden group backdrop-blur-sm"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes="50vw"
                        className={`${card.imageSrc === '/images/contencion-sistemas-derrames.png' ? 'object-contain p-3 bg-white' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                        quality={100}
                      />
                    </div>
                    <div className="pt-6 pb-6 px-6 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h3>
                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          {card.badgeEmoji && <span>{card.badgeEmoji}</span>}
                          <span className="line-clamp-2">{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveModalCard(card)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 hover:border-emerald-500 font-bold text-xs flex items-center justify-between transition-all duration-300 shadow-sm"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile View: 1 Card */}
          <div className="sm:hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${(currentIndex % (maxMobileIndex + 1)) * 100}%)`,
              }}
            >
              {cardsList.map((card) => (
                <div
                  key={card.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-[#133527]/90 rounded-2xl border border-emerald-800/40 shadow-xl overflow-hidden group">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-950/50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title}
                        fill
                        sizes="100vw"
                        className={`${card.imageSrc === '/images/contencion-sistemas-derrames.png' ? 'object-contain p-3 bg-white' : 'object-cover'}`}
                        quality={100}
                      />
                    </div>
                    <div className="pt-6 pb-6 px-6 text-center space-y-3">
                      <h3 className="text-xl font-black text-white font-display leading-snug">
                        {card.title}
                      </h3>
                      {card.badgeText && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300/90 font-medium">
                          {card.badgeEmoji && <span>{card.badgeEmoji}</span>}
                          <span>{card.badgeText}</span>
                        </div>
                      )}
                      <p className="text-xs text-emerald-100/70 line-clamp-3 font-normal leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <div className="p-6 pt-0">
                      <button
                        type="button"
                        onClick={() => setActiveModalCard(card)}
                        className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-700/40 font-bold text-xs flex items-center justify-between transition-all duration-300"
                      >
                        <span>Leer más</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicators con barra de progreso interactiva */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {Array.from({ length: maxDesktopIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Ir al grupo ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                currentIndex === i 
                  ? 'w-10 bg-emerald-400' 
                  : 'w-2.5 bg-emerald-900/80 hover:bg-emerald-700'
              }`}
            />
          ))}
        </div>

        {/* Bloque de Servicios Complementarios y Mensaje Comercial (Geomembranas) */}
        {customCards === 'geomembranas' && (
          <div className="mt-14 bg-[#133527]/80 border border-emerald-800/50 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-white font-display flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                <span>Servicios complementarios</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Asesoría en selección de geomembranas HDPE y LLDPE.',
                  'Suministro de geotextiles complementarios.',
                  'Preparación de superficies para instalación.',
                  'Reparación de geomembranas.',
                  'Pruebas de calidad y verificación de soldaduras.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-100/90 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-emerald-950/60 border border-emerald-700/40 rounded-2xl p-6 space-y-4">
              <p className="text-sm sm:text-base text-white font-semibold italic leading-relaxed">
                «Protegemos tus proyectos desde la base con soluciones de impermeabilización de alta calidad, diseñadas para ofrecer resistencia, seguridad y durabilidad».
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg"
              >
                <span>Solicitar Asesoría Técnica</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* Bloque de Mensaje Comercial (Contención) */}
        {customCards === 'contencion' && (
          <div className="mt-14 bg-gradient-to-r from-[#133527]/95 via-[#184432]/90 to-[#133527]/95 border border-emerald-700/50 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-base sm:text-xl text-white font-bold italic leading-relaxed">
                «Prevenimos riesgos, protegemos tus instalaciones y cuidamos el medio ambiente con soluciones integrales de contención y seguridad industrial».
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm sm:text-base transition-all shadow-xl hover:shadow-emerald-500/20 active:scale-95"
              >
                <span>Solicitar Asesoría y Cotización</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Expanded Modal */}
      {activeModalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalCard(null)}
        >
          <div
            className="bg-[#0f291e] border border-emerald-600/50 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalCard(null)}
              aria-label="Cerrar"
              className="absolute top-5 right-5 text-emerald-300 hover:text-white w-8 h-8 rounded-full bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                {renderBadgeIcon(activeModalCard.iconType)}
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                  {activeModalCard.badgeEmoji} Servicio Especializado PESV
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-display leading-tight text-white">
                  {activeModalCard.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-emerald-100/80 leading-relaxed">
              {activeModalCard.description}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-emerald-800/60">
              <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                Alcance y Entregables Clave:
              </p>
              <ul className="space-y-2">
                {activeModalCard.expandedDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-100/90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3">
              <a
                href="#contacto"
                onClick={() => setActiveModalCard(null)}
                className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all duration-300"
              >
                <span>Solicitar Asesoría para este Servicio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
