import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import { getSupabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  PhoneCall,
  ChevronLeft,
  Calendar,
  Sparkles,
  FileCheck2,
  PackageCheck,
  Layers,
  Award,
} from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '@/lib/data/initial-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { ContactSection } from '@/components/sections/contact-section';
import { DynamicAsesoriaBlocks } from '@/components/sections/dynamic-asesoria-blocks';
import { DynamicNuestrosServicios } from '@/components/sections/dynamic-nuestros-servicios';
import { DynamicCasosExito } from '@/components/sections/dynamic-casos-exito';
import { DynamicCtaBanners } from '@/components/sections/dynamic-cta-banners';
import { DynamicWorkProcess } from '@/components/sections/dynamic-work-process';
import { DynamicContactSection } from '@/components/sections/dynamic-contact-section';
import { FeaturesSection } from '@/components/sections/features';
import { AboutSection, WorkProcessSection } from '@/components/sections/about';
import { DynamicServiceHero, ServiceSlide } from '@/components/sections/dynamic-service-hero';
import { InteractivePgirsCards } from '@/components/sections/interactive-pgirs-cards';
import { PgirsBenefitsCards } from '@/components/sections/pgirs-benefits-cards';
import { AsesoriaServicesSection } from '@/components/sections/asesoria-services-section';
import { PgirsWorkProcessSection } from '@/components/sections/pgirs-work-process-section';
import { InteractivePecCards } from '@/components/sections/interactive-pec-cards';
import { PecPresentationSection } from '@/components/sections/pec-presentation-section';
import { PecTechnicalSpecsSection } from '@/components/sections/pec-technical-specs-section';
import { PecAsesoriaSection } from '@/components/sections/pec-asesoria-section';
import { LineaEcologicaCarouselSection } from '@/components/sections/linea-ecologica-carousel-section';
import { InteractiveLineaEcologicaCards } from '@/components/sections/interactive-linea-ecologica-cards';
import { ReciclajeCarouselSection } from '@/components/sections/reciclaje-carousel-section';
import { CanecasInoxidablesCarouselSection } from '@/components/sections/canecas-inoxidables-carousel-section';
import { InteractiveSgaCards } from '@/components/sections/interactive-sga-cards';
import { SgaPresentationSection } from '@/components/sections/sga-presentation-section';
import { SgaTechnicalSpecsSection } from '@/components/sections/sga-technical-specs-section';
import { SgaAsesoriaSection } from '@/components/sections/sga-asesoria-section';
import { InteractiveAuditoriaCards } from '@/components/sections/interactive-auditoria-cards';
import { AuditoriaPresentationSection } from '@/components/sections/auditoria-presentation-section';
import { AuditoriaFuncionesSection } from '@/components/sections/auditoria-funciones-section';
import { AuditoriaAsesoriaSection } from '@/components/sections/auditoria-asesoria-section';
import { AuditoriaWorkProcessSection } from '@/components/sections/auditoria-work-process-section';
import { InteractiveSgSstCards } from '@/components/sections/interactive-sg-sst-cards';
import { SgSstPresentationSection } from '@/components/sections/sgsst-presentation-section';
import { SgSstAsesoriaServicesSection } from '@/components/sections/sgsst-asesoria-services-section';
import { InteractiveAuditoriaEstandaresCards } from '@/components/sections/interactive-auditoria-estandares-cards';
import { AuditoriaEstandaresPresentationSection } from '@/components/sections/auditoria-estandares-presentation-section';
import { AuditoriaEstandaresCarouselSection } from '@/components/sections/auditoria-estandares-carousel-section';
import { InteractivePesvCards } from '@/components/sections/interactive-pesv-cards';
import { PesvPresentationSection } from '@/components/sections/pesv-presentation-section';
import { PesvCarouselSection } from '@/components/sections/pesv-carousel-section';
import { InteractiveSaneamientoCards } from '@/components/sections/interactive-saneamiento-cards';
import { SaneamientoPresentationSection } from '@/components/sections/saneamiento-presentation-section';
import { SaneamientoBeneficiosTecnicosSection } from '@/components/sections/saneamiento-beneficios-tecnicos-section';
import { FultonDualCardsSection } from '@/components/sections/fulton-dual-cards-section';
import { FultonPresentationSection } from '@/components/sections/fulton-presentation-section';
import { TratamientoAguasConsultoriaSection } from '@/components/sections/tratamiento-aguas-consultoria-section';
import { TratamientoAguasBeneficiosSection } from '@/components/sections/tratamiento-aguas-beneficios-section';
import { TratamientoAguasFeaturesSection } from '@/components/sections/tratamiento-aguas-features-section';
import { GabinetesPresentationSection } from '@/components/sections/gabinetes-presentation-section';
import { GabinetesCarouselSection } from '@/components/sections/gabinetes-carousel-section';
import { GabinetesTechnicalSpecsSection } from '@/components/sections/gabinetes-technical-specs-section';
import { GabinetesCtaBanner } from '@/components/sections/gabinetes-cta-banner';
import { EstibasCarouselSection } from '@/components/sections/estibas-carousel-section';
import { InteractiveBarrerasCards } from '@/components/sections/interactive-barreras-cards';
import { AbsorbentesCarouselSection } from '@/components/sections/absorbentes-carousel-section';
import { LineaSolarCarouselSection } from '@/components/sections/linea-solar-carousel-section';
import { InteractiveLineaSolarCards } from '@/components/sections/interactive-linea-solar-cards';
import { PanelesKitsCarouselSection } from '@/components/sections/paneles-kits-carousel-section';
import { InteractivePanelesKitsCards } from '@/components/sections/interactive-paneles-kits-cards';
import { KitsSolaresProductModule } from '@/components/sections/kits-solares-product-module';

const SG_SST_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/sg-sst-collage.jpg',
    imageAlt: 'Auditoría, Inspección y Gestión Normativa SG-SST SOGA',
    badge: 'Seguridad y Salud Laboral',
    tag: 'Decreto 1072 / Res. 0312',
    title: 'SG-SST - Seguridad y Salud Laboral',
    description:
      'Implementación, auditoría y administración integral del Sistema de Gestión de Seguridad y Salud en el Trabajo.',
  },
  {
    id: 2,
    image: '/images/banner-construccion-operarios.jpg',
    imageAlt: 'Ingeniería, Prevención de Riesgos y Brigadas en Obra',
    badge: 'Prevención de Riesgos Industriales',
    tag: 'Inspecciones en Campo',
    title: 'Supervisión en Campo y Prevención Operativa',
    description:
      'Acompañamiento técnico, conformación de comités COPASST, matrices de riesgos y protocolos de bioseguridad en entornos de alto impacto.',
  },
  {
    id: 3,
    image: '/images/banner-sg-sst-implementacion.png',
    imageAlt: 'Equipamiento de Protección Personal y Normativa SG-SST',
    badge: 'Dotación & Protección Certificada',
    tag: 'Estándares ANSI & OSHA',
    title: 'Protección Integral y Cumplimiento Normativo',
    description:
      'Diagnósticos legales, planes de emergencias y dotación de seguridad industrial especializada para blindar a tu equipo de trabajo.',
  },
];

const PGIRS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-pgirs.png',
    imageAlt: 'Equipo SOGA realizando separación en la fuente y gestión integral de residuos PGIRS',
    badge: 'Consultoría Ambiental SOGA',
    tag: 'Normativa PGIRS & RESPEL',
    title: 'Gestión Integral de Residuos (PGIRS)',
    description:
      'Diseño, actualización y ejecución del Plan de Gestión Integral de Residuos Sólidos institucionales y peligrosos.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
  {
    id: 2,
    image: '/images/banner-pgirs-2.jpg',
    imageAlt: 'Punto de Acopio PGIRS y equipo técnico SOGA en planta industrial',
    badge: 'Puntos de Acopio & Trazabilidad',
    tag: 'Segregación en la Fuente',
    title: 'Gestión Integral de Residuos (PGIRS)',
    description:
      'Adecuación de centros de acopio temporal, código de colores nacional y trazabilidad con gestores autorizados.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
];

const SOLAR_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-soga-solar.png',
    imageAlt: 'Ingenieros SOGA revisando planos técnicos en instalación de paneles solares fotovoltaicos',
    badge: 'Ingeniería Fotovoltaica SOGA',
    tag: 'On-Grid & Off-Grid',
    title: 'Energía Solar (Paneles & Kits)',
    description:
      'Sistemas solares fotovoltaicos, dimensionamiento on-grid / off-grid y kits de autogeneración.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
  {
    id: 2,
    image: '/images/banner-energia-solar.jpg',
    imageAlt: 'Ingeniería, Dimensionamiento y Sistemas Fotovoltaicos SOGA',
    badge: 'Energía Renovable',
    tag: 'On-Grid & Off-Grid',
    title: 'Energía Solar (Paneles & Kits)',
    description:
      'Sistemas solares fotovoltaicos, dimensionamiento on-grid / off-grid y kits de autogeneración.',
  },
  {
    id: 2,
    image: '/images/banner-energia-solar-instalacion.png',
    imageAlt: 'Montaje Técnico Certificado e Instalación de Celdas Solares SOGA',
    badge: 'Instalación & Montaje Especializado',
    tag: 'Estándares RETIE',
    title: 'Montaje Profesional y Conexión Segura',
    description:
      'Cuadrillas especializadas en anclaje estructural, cableado solar fotovoltaico de alta durabilidad y puesta en marcha garantizada.',
  },
];

const PANELES_KITS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-energia-solar-soga.jpg',
    imageAlt: 'Técnicos SOGA instalando paneles solares fotovoltaicos de alta eficiencia',
    badge: 'Energía Renovable SOGA',
    tag: 'On-Grid & Off-Grid',
    title: 'Energía Solar (Paneles & Kits)',
    description:
      'Sistemas solares fotovoltaicos, dimensionamiento on-grid / off-grid y kits de autogeneración.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
  {
    id: 2,
    image: '/images/banner-energia-solar-2.png',
    imageAlt: 'Soluciones integrales en energía solar SOGA: paneles, kits, luminarias y consultoría',
    badge: 'Soluciones Integrales SOGA',
    tag: 'Estándares RETIE',
    title: 'Paneles, Kits Solares y Luminarias',
    description:
      'Portafolio completo de generación fotovoltaica, respaldo con baterías LiFePO4, alumbrado solar y montaje certificado.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
];

const ESTIBAS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-estibas-antiderrame-1.png',
    imageAlt: 'Inspección Técnica de Estibas Antiderrame SOGA en Bodega Industrial',
    badge: 'Contención Secundaria Certificada',
    tag: 'Normativa EPA 40 CFR 264.175',
    title: 'Estibas Antiderrame',
    description:
      'Plataformas y estibas de contención secundaria en polietileno de alta densidad (HDPE) para tambores y canecas.',
  },
  {
    id: 2,
    image: '/images/banner-estibas-antiderrame-2.png',
    imageAlt: 'Manipulación Segura y Movilización de Tambores Químicos en Estiba Antiderrame SOGA',
    badge: 'Seguridad Química & Logística',
    tag: 'Estándares OSHA & SPCC',
    title: 'Logística Segura y Cero Derrames',
    description:
      'Diseño encajable para fácil manipulación con montacargas o estibador, resistente a ácidos corrosivos, solventes e hidrocarburos.',
  },
];

const BARRERAS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-barreras-contencion-1.png',
    imageAlt: 'Despliegue Técnico de Barreras de Contención Flotantes SOGA',
    badge: 'Contención Flotante & Terrestre',
    tag: 'Normativa EPA / SPCC',
    title: 'Barreras de Contención',
    description:
      'Barreras flotantes y mecánicas para confinamiento y control de hidrocarburos en cuerpos de agua y zonas terrestres.',
  },
  {
    id: 2,
    image: '/images/banner-barreras-contencion-2.png',
    imageAlt: 'Aseguramiento y Control de Derrames en Zonas Portuarias y Fluviales SOGA',
    badge: 'Protección Marítima & Fluvial',
    tag: 'Acoples Rápidos Universales',
    title: 'Confinamiento Certificado en Cuerpos de Agua',
    description:
      'Flotadores cilíndricos de espuma de célula cerrada con faldón lastrado de acero galvanizado para puertos, ríos y lagunas.',
  },
];

const GEOMEMBRANAS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-geomembranas-1.png',
    imageAlt: 'Instalación y Termofusión de Geomembranas HDPE SOGA en Reservorio',
    badge: 'Impermeabilización Certificada',
    tag: 'HDPE / LLDPE 30 a 60 mils',
    title: 'Geomembranas',
    description:
      'Láminas impermeables de polietileno (HDPE / LLDPE) para revestimiento de reservorios, lagunas y rellenos.',
  },
  {
    id: 2,
    image: '/images/banner-geomembranas-2.png',
    imageAlt: 'Suministro y Sellado Técnico de Geomembranas SOGA en Obra',
    badge: 'Termofusión & Control de Calidad',
    tag: 'Cuña Caliente & Extrusión',
    title: 'Estanqueidad y Resistencia Química Total',
    description:
      'Instalación en campo con equipo certificado, pruebas no destructivas y máxima resistencia ante químicos agresivos y rayos UV.',
  },
];

const CONTENCION_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-contencion-1.png',
    imageAlt: 'Dique Portátil de Contención Secundaria SOGA para Tanques IBC',
    badge: 'Contención Secundaria Portátil',
    tag: 'Normativa EPA / SPCC',
    title: 'Contención',
    description:
      'Diques portátiles, cubetos flexibles y sistemas de contención secundaria certificados para tanques IBC, tambores y sustancias peligrosas.',
  },
  {
    id: 2,
    image: '/images/banner-contencion-2.png',
    imageAlt: 'Sistemas Modulares de Contención Industrial SOGA para Tambores e IBC',
    badge: 'Protección Industrial & Química',
    tag: 'Alta Resistencia Química',
    title: 'Protección Integral en Planta y Campo',
    description:
      'Estructuras flexibles de rápido despliegue para almacenamiento temporal, trasvase seguro y control de fugas sin obra civil.',
  },
  {
    id: 3,
    image: '/images/estibas-contencion-brigada.png',
    imageAlt: 'Brigada Especializada SOGA en Respuesta y Control de Derrames',
    badge: 'Respuesta Operativa SOGA',
    tag: 'Despliegue Inmediato',
    title: 'Control de Derrames y Seguridad Ambiental',
    description:
      'Acompañamiento técnico y equipamiento certificado para prevenir la contaminación de suelos y cuerpos de agua.',
  },
];

const ABSORBENTES_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-absorbentes-1.png',
    imageAlt: 'Operarios técnicos SOGA atendiendo contingencia y control de derrames con paños y cordones absorbentes',
    badge: 'Control Inmediato de Derrames',
    tag: 'Hidrocarburos y Químicos',
    title: 'Absorbentes para Derrames',
    description:
      'Paños, rollos, cordones y material particulado de alta absorción para contención y limpieza de hidrocarburos, aceites y sustancias químicas peligrosas.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
  {
    id: 2,
    image: '/images/banner-absorbentes-3.png',
    imageAlt: 'Especialista técnico SOGA desplegando tapetes y rollos absorbentes para prevención de caídas y protección de áreas',
    badge: 'Prevención & Protección de Superficies',
    tag: 'Seguridad Operativa SOGA',
    title: 'Prevención y Protección de Áreas',
    description:
      'Productos para proteger superficies, prevenir acumulaciones de líquidos y reducir riesgos de resbalones y contaminación.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
  {
    id: 3,
    image: '/images/banner-absorbentes-2.png',
    imageAlt: 'Brigada industrial desplegando kits y barreras absorbentes amarillas SOGA ante contingencia',
    badge: 'Respuesta Rápida y Kits de Emergencia',
    tag: 'Normativa Decreto 1076',
    title: 'Kits y Barreras de Respuesta Rápida',
    description:
      'Equipos portátiles completos con barreras, almohadillas y elementos de protección para neutralizar derrames en talleres, plantas y áreas de trasvase.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
];

const PEC_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-pec-3.png',
    imageAlt: 'Brigada especializada SOGA en Plan de Emergencia por Derrames de Hidrocarburos (PEC)',
    badge: 'Plan de Emergencia (PEC)',
    tag: 'Decreto 1076 de 2015',
    title: 'Planes de Emergencia para Derrames de Hidrocarburos (PEC)',
    description:
      'Diseño, implementación y seguimiento de Planes de Contingencia para el manejo y control de derrames de hidrocarburos, derivados y sustancias nocivas.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
  {
    id: 2,
    image: '/images/banner-absorbentes-1.png',
    imageAlt: 'Operarios técnicos SOGA atendiendo contingencia y control de derrames con paños y cordones absorbentes',
    badge: 'Respuesta Inmediata SOGA',
    tag: 'Control en Campo',
    title: 'Control de Contingencias y Kit Antiderrames',
    description:
      'Dotación de kits antiderrames certificados, capacitación de brigadas de emergencia y simulacros operativos en planta y transporte.',
    imageFit: 'cover',
    objectPosition: 'object-top',
  },
];

interface Props {
  params: {
    slug: string;
  };
}

// Generate static params for all services
export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

// Dynamic SEO metadata for each service category page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug);
  if (!service) return { title: 'Servicio no encontrado | TIENDA SOGA' };

  return {
    title: `${service.title} | TIENDA SOGA - Soluciones Ambientales & Seguridad`,
    description: service.shortDesc,
    openGraph: {
      title: `${service.title} | TIENDA SOGA`,
      description: service.shortDesc,
      images: [{ url: service.imageUrl }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  noStore();
  const baseService = SERVICES_DATA.find((s) => s.slug === params.slug);

  if (!baseService) {
    notFound();
  }

  let service = { ...baseService };
  try {
    const sb = getSupabaseAdmin();
    const { data: dbService } = await sb
      .from('services')
      .select('title, short_desc, full_desc, base_price, duration, image_url')
      .eq('slug', params.slug)
      .maybeSingle();
    if (dbService) {
      service = {
        ...service,
        title: dbService.title || service.title,
        shortDesc: dbService.short_desc || service.shortDesc,
        fullDesc: dbService.full_desc || service.fullDesc,
        imageUrl: dbService.image_url || service.imageUrl,
      };
    }
  } catch {
    // ignore
  }

  // Related other services
  const relatedServices = SERVICES_DATA.filter((s) => s.id !== service.id).slice(0, 3);

  let customBanners: string[] = [];
  let bannerMeta: { ctaText?: string; ctaHref?: string; phone?: string } | null = null;
  try {
    const sb = getSupabaseAdmin();
    const { data: settingsRows } = await sb
      .from('site_settings')
      .select('key, value')
      .in('key', ['category_banners', 'service_banner_meta']);
    const cbRow = settingsRows?.find((r) => r.key === 'category_banners');
    const bmRow = settingsRows?.find((r) => r.key === 'service_banner_meta');
    const cbMap = (cbRow?.value || {}) as Record<string, unknown>;
    const cbVal = cbMap[service.slug];
    if (Array.isArray(cbVal)) {
      customBanners = Array.from(
        new Set(cbVal.filter((u): u is string => typeof u === 'string' && u.trim().length > 0).map((u) => u.trim()))
      );
    } else if (typeof cbVal === 'string' && cbVal.trim()) {
      customBanners = [cbVal.trim()];
    }
    const bmMap = (bmRow?.value || {}) as Record<string, { ctaText?: string; ctaHref?: string; phone?: string }>;
    if (bmMap[service.slug]) {
      bannerMeta = bmMap[service.slug];
    }
  } catch {
    // ignore
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner for the Service */}
      {customBanners.length > 0 ? (
        <DynamicServiceHero
          slides={customBanners.map((url, idx) => ({
            id: idx + 1,
            image: url,
            imageAlt: service.title,
            title: service.title,
            description: service.shortDesc,
            imageFit: 'cover',
          }))}
          categoryTitle={service.title}
          breadcrumbCategory={service.category || 'Servicios Ambientales'}
          hideCta={bannerMeta?.ctaText === ''}
          hidePhone={bannerMeta?.phone === ''}
          ctaText={bannerMeta?.ctaText}
          ctaHref={bannerMeta?.ctaHref}
          phoneText={bannerMeta?.phone}
        />
      ) : service.slug === 'gestion-integral-residuos-pgirs' ? (
        <DynamicServiceHero
          slides={PGIRS_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Consultoría Ambiental"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'sg-sst-seguridad-salud-laboral' ? (
        <DynamicServiceHero
          slides={SG_SST_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Servicios Ambientales"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'linea-solar' ? (
        <DynamicServiceHero
          slides={SOLAR_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Energía Renovable"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'energia-solar-paneles-kits' ? (
        <DynamicServiceHero
          slides={PANELES_KITS_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Energía Renovable"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'estibas-antiderrame' ? (
        <DynamicServiceHero
          slides={ESTIBAS_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Contención"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'barreras-de-contencion' ? (
        <DynamicServiceHero
          slides={BARRERAS_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Contención"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'geomembranas' ? (
        <DynamicServiceHero
          slides={GEOMEMBRANAS_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Contención"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'contencion' ? (
        <DynamicServiceHero
          slides={CONTENCION_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Contención"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'absorbentes-para-derrames' ? (
        <DynamicServiceHero
          slides={ABSORBENTES_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Control de Emergencias"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : service.slug === 'planes-emergencia-derrames-hidrocarburos-pec' ? (
        <DynamicServiceHero
          slides={PEC_HERO_SLIDES}
          categoryTitle={service.title}
          breadcrumbCategory="Gestión Ambiental"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
          hideCta={true}
        />
      ) : (
        <section
          className={`relative w-full ${
            service.slug === 'tratamiento-de-aguas' || service.slug === 'canecas-inoxidables' || service.slug === 'gabinetes-seguridad'
              ? 'h-[480px] sm:h-[580px] lg:h-[720px] flex items-end pb-12 sm:pb-16 pt-24'
              : service.slug === 'linternas-antiexplosion-fulton' ||
            service.slug === 'limpieza-verde' ||
            service.slug === 'gabinetes-seguridad' ||
            service.slug === 'absorbentes-para-derrames' ||
            service.slug === 'energia-solar-paneles-kits' ||
            service.slug === 'reciclaje-bioingenieria' ||
            service.slug === 'contencion'
              ? 'h-[440px] sm:h-[500px] lg:h-[560px] flex items-end pb-12 sm:pb-16 pt-24'
              : 'h-[580px] sm:h-[650px] lg:h-[720px] min-h-[550px] flex items-end pb-16 sm:pb-20 pt-28 sm:pt-36'
          } bg-brand-dark text-white overflow-hidden`}
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0 bg-[#0d0905]">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              priority
              unoptimized={service.slug === 'tratamiento-de-aguas' || service.slug === 'gestion-integral-residuos-pgirs' || service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'auditoria-estandares-minimos-sg-sst' || service.slug === 'planes-estrategicos-seguridad-vial-pesv' || service.slug === 'reciclaje-bioingenieria' || service.slug === 'canecas-inoxidables' || service.slug === 'gabinetes-seguridad' || service.slug === 'sistema-gestion-ambiental-sga' || service.slug === 'auditoria-ambiental'}
              quality={100}
              className={`${service.slug === 'tratamiento-de-aguas' || service.slug === 'gestion-integral-residuos-pgirs' || service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'auditoria-estandares-minimos-sg-sst' || service.slug === 'planes-estrategicos-seguridad-vial-pesv' || service.slug === 'reciclaje-bioingenieria' || service.slug === 'canecas-inoxidables' || service.slug === 'gabinetes-seguridad' ? 'object-top' : 'object-center'} ${
                service.slug === 'linternas-antiexplosion-fulton' ||
                service.slug === 'limpieza-verde' ||
                service.slug === 'gabinetes-seguridad' ||
                service.slug === 'absorbentes-para-derrames' ||
                service.slug === 'tratamiento-de-aguas' ||
                service.slug === 'energia-solar-paneles-kits' ||
                service.slug === 'canecas-inoxidables' ||
                service.slug === 'reciclaje-bioingenieria' ||
                service.slug === 'contencion' ||
                service.slug === 'gestion-integral-residuos-pgirs' ||
                service.slug === 'planes-saneamiento-basico-empresarial' ||
                service.slug === 'auditoria-estandares-minimos-sg-sst' ||
                service.slug === 'planes-estrategicos-seguridad-vial-pesv' ||
                service.slug === 'sistema-gestion-ambiental-sga' ||
                service.slug === 'auditoria-ambiental' ||
                service.slug === 'diseno-implementacion-sg-sst'
                  ? 'object-cover opacity-100 contrast-[1.05]'
                  : 'object-cover opacity-60 brightness-90'
              }`}
              sizes="100vw"
            />
            {service.slug !== 'sistema-gestion-ambiental-sga' &&
              service.slug !== 'auditoria-ambiental' &&
              service.slug !== 'diseno-implementacion-sg-sst' && (
              <div
                className={`absolute inset-0 ${
                  service.slug === 'linternas-antiexplosion-fulton' ||
                  service.slug === 'limpieza-verde' ||
                  service.slug === 'gabinetes-seguridad' ||
                  service.slug === 'absorbentes-para-derrames' ||
                  service.slug === 'tratamiento-de-aguas' ||
                  service.slug === 'energia-solar-paneles-kits' ||
                  service.slug === 'canecas-inoxidables' ||
                  service.slug === 'reciclaje-bioingenieria' ||
                  service.slug === 'contencion' ||
                  service.slug === 'gestion-integral-residuos-pgirs' ||
                  service.slug === 'planes-saneamiento-basico-empresarial' ||
                  service.slug === 'auditoria-estandares-minimos-sg-sst' ||
                  service.slug === 'planes-estrategicos-seguridad-vial-pesv'
                    ? 'bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none'
                    : 'bg-gradient-to-t from-brand-dark via-brand-dark/60 to-black/30'
                }`}
              />
            )}
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation (Omitido en páginas simplificadas) */}
            {service.slug !== 'limpieza-verde' &&
              service.slug !== 'gabinetes-seguridad' &&
              service.slug !== 'linternas-antiexplosion-fulton' &&
              service.slug !== 'absorbentes-para-derrames' &&
              service.slug !== 'tratamiento-de-aguas' &&
              service.slug !== 'energia-solar-paneles-kits' &&
              service.slug !== 'canecas-inoxidables' &&
              service.slug !== 'reciclaje-bioingenieria' &&
              service.slug !== 'contencion' &&
              service.slug !== 'planes-saneamiento-basico-empresarial' &&
              service.slug !== 'diseno-implementacion-sg-sst' &&
              service.slug !== 'auditoria-estandares-minimos-sg-sst' &&
              service.slug !== 'planes-estrategicos-seguridad-vial-pesv' &&
              service.slug !== 'sistema-gestion-ambiental-sga' &&
              service.slug !== 'auditoria-ambiental' && (
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 mb-6 font-medium">
                  <Link href="/" className="hover:text-brand-emerald transition-colors flex items-center gap-1">
                    <ChevronLeft className="w-4 h-4" />
                    <span>Inicio</span>
                  </Link>
                  <span>/</span>
                  <Link href="/servicios" className="hover:text-brand-emerald transition-colors">
                    Servicios Ambientales
                  </Link>
                  <span>/</span>
                  <span className="text-brand-gold font-semibold truncate max-w-[200px] sm:max-w-none">
                    {service.title}
                  </span>
                </nav>
              )}

            <div className="max-w-3xl space-y-5">
              {service.slug !== 'linternas-antiexplosion-fulton' &&
                service.slug !== 'limpieza-verde' &&
                service.slug !== 'gabinetes-seguridad' &&
                service.slug !== 'absorbentes-para-derrames' &&
                service.slug !== 'tratamiento-de-aguas' &&
                service.slug !== 'sistema-gestion-ambiental-sga' &&
                service.slug !== 'auditoria-ambiental' &&
                service.slug !== 'energia-solar-paneles-kits' &&
                service.slug !== 'canecas-inoxidables' &&
                service.slug !== 'reciclaje-bioingenieria' &&
                service.slug !== 'contencion' &&
                service.slug !== 'planes-saneamiento-basico-empresarial' &&
                service.slug !== 'diseno-implementacion-sg-sst' &&
                service.slug !== 'auditoria-estandares-minimos-sg-sst' &&
                service.slug !== 'planes-estrategicos-seguridad-vial-pesv' && (
                  <Badge variant="gold" className="text-xs uppercase tracking-wider font-bold">
                    {service.category}
                  </Badge>
                )}

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight drop-shadow-md">
                {service.title}
              </h1>

              {service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'diseno-implementacion-sg-sst' || service.slug === 'auditoria-estandares-minimos-sg-sst' || service.slug === 'planes-estrategicos-seguridad-vial-pesv' ? (
                <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
                  {service.shortDesc}
                </p>
              ) : service.slug === 'limpieza-verde' ? (
                <div className="pt-2 flex flex-wrap gap-4 items-center">
                  <a href="#contact">
                    <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                      <span>Solicitar Asesoría y Cotización</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </a>
                </div>
              ) : service.slug === 'gabinetes-seguridad' ||
                service.slug === 'linternas-antiexplosion-fulton' ||
                service.slug === 'absorbentes-para-derrames' ||
                service.slug === 'tratamiento-de-aguas' ||
                service.slug === 'energia-solar-paneles-kits' ||
                service.slug === 'canecas-inoxidables' ||
                service.slug === 'reciclaje-bioingenieria' ||
                service.slug === 'contencion' ? (
                <>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
                    {service.shortDesc}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 items-center">
                    <a href="#contact">
                      <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                        <span>Solicitar Asesoría y Cotización</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </>
              ) : (
                  <>
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
                      {service.shortDesc}
                    </p>

                  {service.slug !== 'sistema-gestion-ambiental-sga' &&
                    service.slug !== 'auditoria-ambiental' && (
                    <div className="pt-4 flex flex-wrap gap-4 items-center">
                      {bannerMeta?.ctaText !== '' && (
                        <a href={bannerMeta?.ctaHref || '#contact'}>
                          <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                            <span>{bannerMeta?.ctaText || 'Solicitar Asesoría y Cotización'}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </a>
                      )}
                      {bannerMeta?.phone !== '' && (
                        <a href={`tel:+57${(bannerMeta?.phone || '3165321122').replace(/\s+/g, '')}`}>
                          <Button
                            variant="outline"
                            size="lg"
                            className="text-white border-white/60 hover:bg-white hover:text-brand-dark font-semibold gap-2"
                          >
                            <PhoneCall className="w-4 h-4 text-brand-gold" />
                            <span>{bannerMeta?.phone || '316 5321122'}</span>
                          </Button>
                        </a>
                      )}
                    </div>
                  )}
                  </>
                )}
              </div>
            </div>
        </section>
      )}

      {/* Tarjetas Interactivas de Gestión Integral de Residuos (PGIRS) */}
      {service.slug === 'gestion-integral-residuos-pgirs' && (
        <>
          <InteractivePgirsCards />

          {/* Sección de Diseño e Implementación de Programas PGIRS */}
          <section className="py-20 bg-brand-cream/60 relative overflow-hidden border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column: Image Composition */}
                <div className="lg:col-span-6 relative">
                  <div className="relative mx-auto max-w-sm">
                    {/* Main Image with aspect-[3/4], border-4 border-white, shadow-2xl matching La Tienda Ambiental */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] w-full border-4 border-white group">
                      <Image
                        src="/images/pgirs-ingeniero-planta.png"
                        alt="Ingeniero en planta con diagrama de economía circular y gestión de residuos SOGA"
                        fill
                        quality={100}
                        priority
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Narrative */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Category Pill with Icon */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-600 text-lg">🌱</span>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                        ASESORIA TIENDA SOGA
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight flex items-start gap-2.5">
                      <span className="text-amber-500 text-2xl sm:text-3xl shrink-0 mt-0.5">☀️</span>
                      <span>Diseño e Implementación de Programas de Gestión Integral de Residuos (PGIRS)</span>
                    </h2>
                  </div>

                  {/* Text Description */}
                  <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                    <p>
                      El Diseño e Implementación de Programas de Gestión Integral de Residuos (PGIRS) permite a las empresas mitigar impactos negativos, reducir costos operativos y asegurar la trazabilidad total de sus materiales, desde la generación hasta su disposición final o valorización. Nuestro enfoque se basa en la jerarquía de residuos, priorizando la prevención y el aprovechamiento para transformar pasivos ambientales en activos valorizables.
                    </p>
                  </div>

                  {/* Green Quality Box with Leaf Bullets and Stamp */}
                  <div className="rounded-2xl p-5 sm:p-6 border border-emerald-300/60 bg-emerald-50/60 flex flex-col sm:flex-row items-center justify-between gap-6">
                    {/* Bullet List */}
                    <ul className="space-y-2.5 w-full sm:w-auto">
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Diagnóstico Situacional (Línea Base)</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Clasificación Técnica</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Diseño de Infraestructura</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Desarrollo de Protocolos de Manejo</span>
                      </li>
                    </ul>

                    {/* Stamp: Calidad Certificada */}
                    <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border border-emerald-400 bg-white shadow-sm shrink-0 min-w-[130px]">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex flex-col items-center justify-center text-emerald-700 text-center p-1">
                        <span className="text-[9px] font-black tracking-tighter uppercase leading-tight">QUALITY</span>
                        <div className="flex gap-0.5 text-amber-500 text-[8px]">★★★</div>
                        <span className="text-[7px] font-semibold tracking-tighter uppercase">GUARANTEED</span>
                      </div>
                      <span className="text-xs font-black text-gray-800 text-center mt-2 leading-tight">
                        Calidad de<br />servicio
                      </span>
                    </div>
                  </div>

                  {/* Action Button & CEO Signature */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
                    <a href="#contact">
                      <button className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300">
                        Contáctenos
                      </button>
                    </a>

                    {/* Signature */}
                    <div className="flex flex-col items-end">
                      <div className="relative w-36 h-12">
                        <Image
                          src="/images/harvey-cano-signature.png"
                          alt="Firma Harvey Cano - CEO"
                          fill
                          className="object-contain object-right"
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-700 tracking-tight mt-1">
                        Harvey Cano - CEO
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4 Tarjetas de Beneficios PGIRS */}
          <PgirsBenefitsCards />

          {/* Nuestros Servicios - Asesoría a Clientes (3 Banners Dinámicos) */}
          <AsesoriaServicesSection />

          {/* Nuestro Proceso de Trabajo en 4 Pasos Claros y Efectivos */}
          <PgirsWorkProcessSection />
        </>
      )}

      {/* Componente Interactivo PEC exclusivo para Planes de Emergencia por Derrames */}
      {service.slug === 'planes-emergencia-derrames-hidrocarburos-pec' && (
        <>
          <InteractivePecCards />
          <PecPresentationSection />
          <PecTechnicalSpecsSection />
          <PgirsBenefitsCards />
          <PecAsesoriaSection />
        </>
      )}

      {/* Componente Interactivo SGA exclusivo para Sistema de Gestión Ambiental */}
      {service.slug === 'sistema-gestion-ambiental-sga' && (
        <>
          <InteractiveSgaCards />
          <SgaPresentationSection />
          <SgaTechnicalSpecsSection />
          <SgaAsesoriaSection />
        </>
      )}

      {/* Componente Interactivo Auditoría Ambiental */}
      {service.slug === 'auditoria-ambiental' && (
        <>
          <InteractiveAuditoriaCards />
          <AuditoriaPresentationSection />
          <AuditoriaFuncionesSection />
          <AuditoriaAsesoriaSection />
          <AuditoriaWorkProcessSection />
        </>
      )}

      {/* Tarjetas Interactivas debajo del banner en Reciclaje & Bioingeniería */}
      {service.slug === 'reciclaje-bioingenieria' && (
        <InteractiveLineaEcologicaCards variant="reciclaje-bioingenieria" />
      )}

      {/* Tarjetas Interactivas debajo del banner en Limpieza Verde */}
      {service.slug === 'limpieza-verde' && (
        <InteractiveLineaEcologicaCards variant="limpieza-verde" />
      )}

      {/* Tarjetas Interactivas debajo del banner en Canecas Inoxidables */}
      {service.slug === 'canecas-inoxidables' && (
        <InteractiveLineaEcologicaCards variant="canecas-inoxidables" />
      )}

      {/* Componente Interactivo Diseño e Implementación del SG-SST */}
      {(service.slug === 'diseno-implementacion-sg-sst' || service.slug === 'sg-sst-seguridad-salud-laboral') && (
        <>
          <InteractiveSgSstCards />
          <SgSstPresentationSection />
          <PgirsBenefitsCards />
          <SgSstAsesoriaServicesSection />
        </>
      )}

      {/* Componente Interactivo Auditoría de Estándares Mínimos SG-SST */}
      {service.slug === 'auditoria-estandares-minimos-sg-sst' && (
        <>
          <InteractiveAuditoriaEstandaresCards />
          <AuditoriaEstandaresPresentationSection />
          <PgirsBenefitsCards />
          <AuditoriaEstandaresCarouselSection />
        </>
      )}

      {/* Componente Interactivo Tarjetas PESV, Presentación, Beneficios y Carrusel PESV Especializado */}
      {service.slug === 'planes-estrategicos-seguridad-vial-pesv' && (
        <>
          <InteractivePesvCards />
          <PesvPresentationSection />
          <PgirsBenefitsCards />
          <PesvCarouselSection />
        </>
      )}

      {/* Componente Interactivo Tarjetas Saneamiento Básico, Presentación y Beneficios Técnicos */}
      {service.slug === 'planes-saneamiento-basico-empresarial' && (
        <>
          <InteractiveSaneamientoCards />
          <SaneamientoPresentationSection />
          <SaneamientoBeneficiosTecnicosSection />
        </>
      )}

      {/* Componente Interactivo Dual Cards y Presentación Fulton debajo del Banner Principal */}
      {service.slug === 'linternas-antiexplosion-fulton' && (
        <>
          <FultonDualCardsSection />
          <FultonPresentationSection />
        </>
      )}

      {/* Componente Interactivo Dual Cards, Presentación, Carrusel, Especificaciones y CTA Gabinetes de Seguridad */}
      {service.slug === 'gabinetes-seguridad' && (
        <>
          <FultonDualCardsSection secondCardTitle="Respaldo Técnico y Prestigio" />
          <GabinetesPresentationSection />
          <GabinetesCarouselSection />
          <GabinetesTechnicalSpecsSection />
          <GabinetesCtaBanner />
        </>
      )}

      {/* Componente Interactivo Consultoría, Beneficios y Features Tratamiento de Aguas */}
      {service.slug === 'tratamiento-de-aguas' && (
        <>
          <TratamientoAguasConsultoriaSection />
          <TratamientoAguasBeneficiosSection />
          <TratamientoAguasFeaturesSection />
        </>
      )}

      {/* Componente Interactivo Tarjetas de Contención y Respuesta */}
      {(service.slug === 'estibas-antiderrame' || service.slug === 'absorbentes-para-derrames') && (
        <InteractivePecCards />
      )}

      {/* Componente Interactivo 3 Tarjetas Línea Solar */}
      {service.slug === 'linea-solar' && (
        <InteractiveLineaSolarCards />
      )}

      {/* Componente Interactivo 3 Tarjetas Energía Solar (Paneles & Kits) */}
      {service.slug === 'energia-solar-paneles-kits' && (
        <InteractivePanelesKitsCards />
      )}

      {/* Componente Interactivo 2 Tarjetas con Botón Verde Barreras de Contención */}
      {service.slug === 'barreras-de-contencion' && (
        <InteractiveBarrerasCards />
      )}

      {/* Componente Interactivo 2 Tarjetas con Botón Verde Geomembranas */}
      {service.slug === 'geomembranas' && (
        <InteractiveBarrerasCards variant="geomembranas" />
      )}

      {/* Componente Interactivo 2 Tarjetas con Botón Verde Contención */}
      {service.slug === 'contencion' && (
        <InteractiveBarrerasCards variant="contencion" />
      )}

      {/* Tarjetas de Beneficios / Features como en Inicio (Omitido en páginas personalizadas) */}
      {service.slug !== 'gestion-integral-residuos-pgirs' && service.slug !== 'planes-emergencia-derrames-hidrocarburos-pec' && service.slug !== 'sistema-gestion-ambiental-sga' && service.slug !== 'auditoria-ambiental' && service.slug !== 'diseno-implementacion-sg-sst' && service.slug !== 'sg-sst-seguridad-salud-laboral' && service.slug !== 'auditoria-estandares-minimos-sg-sst' && service.slug !== 'planes-estrategicos-seguridad-vial-pesv' && service.slug !== 'planes-saneamiento-basico-empresarial' && service.slug !== 'linternas-antiexplosion-fulton' && service.slug !== 'tratamiento-de-aguas' && service.slug !== 'gabinetes-seguridad' && service.slug !== 'estibas-antiderrame' && service.slug !== 'barreras-de-contencion' && service.slug !== 'geomembranas' && service.slug !== 'contencion' && service.slug !== 'absorbentes-para-derrames' && service.slug !== 'linea-solar' && service.slug !== 'energia-solar-paneles-kits' && service.slug !== 'limpieza-verde' && service.slug !== 'reciclaje-bioingenieria' && service.slug !== 'canecas-inoxidables' && <FeaturesSection />}

      {/* Sección La Tienda Ambiental SOGA / About como en Inicio (Omitido en páginas personalizadas) */}
      {service.slug !== 'gestion-integral-residuos-pgirs' && service.slug !== 'planes-emergencia-derrames-hidrocarburos-pec' && service.slug !== 'sistema-gestion-ambiental-sga' && service.slug !== 'auditoria-ambiental' && service.slug !== 'diseno-implementacion-sg-sst' && service.slug !== 'sg-sst-seguridad-salud-laboral' && service.slug !== 'auditoria-estandares-minimos-sg-sst' && service.slug !== 'planes-estrategicos-seguridad-vial-pesv' && service.slug !== 'gabinetes-seguridad' && service.slug !== 'linternas-antiexplosion-fulton' && (
        <AboutSection
          customImage={service.slug === 'sg-sst-seguridad-salud-laboral' ? '/images/sg-sst-collage.jpg' : undefined}
          customAlt={service.slug === 'sg-sst-seguridad-salud-laboral' ? 'Auditoría y Gestión SG-SST SOGA' : undefined}
          badgeText={service.slug === 'sg-sst-seguridad-salud-laboral' ? 'SG-SST Normativo' : undefined}
          isSolarPanels={service.slug === 'energia-solar-paneles-kits'}
          isLineaSolar={service.slug === 'linea-solar'}
          isEstibasAntiderrame={service.slug === 'estibas-antiderrame'}
          isBarrerasContencion={service.slug === 'barreras-de-contencion'}
          isGeomembranas={service.slug === 'geomembranas'}
          isContencion={service.slug === 'contencion'}
          isAbsorbentes={service.slug === 'absorbentes-para-derrames'}
          isLimpiezaVerde={service.slug === 'limpieza-verde'}
          isReciclajeBioingenieria={service.slug === 'reciclaje-bioingenieria'}
          isCanecasInoxidables={service.slug === 'canecas-inoxidables'}
          showSaneamientoCarouselUnderMision={service.slug === 'planes-saneamiento-basico-empresarial'}
          hideTiendaSogaOnly={service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'linternas-antiexplosion-fulton' || service.slug === 'tratamiento-de-aguas' || service.slug === 'gabinetes-seguridad'}
          hideVisionOnly={service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'linternas-antiexplosion-fulton' || service.slug === 'tratamiento-de-aguas' || service.slug === 'gabinetes-seguridad' || service.slug === 'estibas-antiderrame' || service.slug === 'barreras-de-contencion' || service.slug === 'geomembranas' || service.slug === 'contencion' || service.slug === 'absorbentes-para-derrames' || service.slug === 'linea-solar' || service.slug === 'energia-solar-paneles-kits' || service.slug === 'limpieza-verde' || service.slug === 'reciclaje-bioingenieria' || service.slug === 'canecas-inoxidables'}
          hideMisionBlockOnly={service.slug === 'planes-saneamiento-basico-empresarial' || service.slug === 'linternas-antiexplosion-fulton' || service.slug === 'tratamiento-de-aguas' || service.slug === 'gabinetes-seguridad' || service.slug === 'estibas-antiderrame' || service.slug === 'barreras-de-contencion' || service.slug === 'geomembranas' || service.slug === 'contencion' || service.slug === 'absorbentes-para-derrames' || service.slug === 'linea-solar' || service.slug === 'energia-solar-paneles-kits' || service.slug === 'limpieza-verde' || service.slug === 'reciclaje-bioingenieria' || service.slug === 'canecas-inoxidables'}
          hideFeaturePillarsOnly={service.slug === 'tratamiento-de-aguas' || service.slug === 'estibas-antiderrame' || service.slug === 'absorbentes-para-derrames' || service.slug === 'linea-solar' || service.slug === 'energia-solar-paneles-kits' || service.slug === 'limpieza-verde'}
          hideWorkProcessOnly={service.slug === 'estibas-antiderrame' || service.slug === 'barreras-de-contencion' || service.slug === 'geomembranas' || service.slug === 'contencion' || service.slug === 'absorbentes-para-derrames' || service.slug === 'linea-solar' || service.slug === 'energia-solar-paneles-kits' || service.slug === 'limpieza-verde' || service.slug === 'reciclaje-bioingenieria' || service.slug === 'canecas-inoxidables'}
        />
      )}

      {service.slug === 'estibas-antiderrame' && (
        <KitsSolaresProductModule variant="estibas-antiderrame" />
      )}
      {service.slug === 'barreras-de-contencion' && (
        <KitsSolaresProductModule variant="barreras-de-contencion" />
      )}
      {service.slug === 'geomembranas' && (
        <KitsSolaresProductModule variant="geomembranas" />
      )}

      {/* Carrusel Dinámico Especializado Limpieza Verde */}
      {service.slug === 'limpieza-verde' && (
        <LineaEcologicaCarouselSection />
      )}

      {/* Carrusel Dinámico Especializado Reciclaje & Bioingeniería */}
      {service.slug === 'reciclaje-bioingenieria' && (
        <>
          <KitsSolaresProductModule variant="reciclaje-bioingenieria" />
          <ReciclajeCarouselSection />
        </>
      )}

      {/* Carrusel Dinámico Especializado Canecas Inoxidables */}
      {service.slug === 'canecas-inoxidables' && (
        <>
          <CanecasInoxidablesCarouselSection />
          <WorkProcessSection />
        </>
      )}

      {/* Carrusel Dinámico Especializado Estibas Antiderrame */}
      {service.slug === 'estibas-antiderrame' && (
        <>
          <EstibasCarouselSection />
          <WorkProcessSection />
        </>
      )}

      {/* Carrusel Dinámico Especializado Barreras de Contención */}
      {service.slug === 'barreras-de-contencion' && (
        <>
          <PesvCarouselSection customCards="barreras" />
          <WorkProcessSection />
        </>
      )}

      {/* Carrusel Dinámico Especializado Geomembranas */}
      {service.slug === 'geomembranas' && (
        <>
          <PesvCarouselSection customCards="geomembranas" />
          <WorkProcessSection />
        </>
      )}

      {/* Carrusel Dinámico Especializado Contención */}
      {service.slug === 'contencion' && (
        <PesvCarouselSection customCards="contencion" />
      )}

      {/* Carrusel Dinámico Especializado Absorbentes para Derrames */}
      {service.slug === 'absorbentes-para-derrames' && (
        <AbsorbentesCarouselSection />
      )}

      {/* Carrusel Dinámico Especializado Línea Solar */}
      {service.slug === 'linea-solar' && (
        <LineaSolarCarouselSection />
      )}

      {/* Catálogo Especializado y Carrusel Dinámico Energía Solar (Paneles & Kits) */}
      {service.slug === 'energia-solar-paneles-kits' && (
        <>
          <KitsSolaresProductModule variant="paneles-solares" />
          <PanelesKitsCarouselSection />
        </>
      )}

      {/* Service Deep-Dive Section (Omitido en páginas personalizadas) */}
      {service.slug !== 'gestion-integral-residuos-pgirs' && service.slug !== 'planes-emergencia-derrames-hidrocarburos-pec' && service.slug !== 'sistema-gestion-ambiental-sga' && service.slug !== 'auditoria-ambiental' && service.slug !== 'diseno-implementacion-sg-sst' && service.slug !== 'sg-sst-seguridad-salud-laboral' && service.slug !== 'auditoria-estandares-minimos-sg-sst' && service.slug !== 'planes-estrategicos-seguridad-vial-pesv' && service.slug !== 'planes-saneamiento-basico-empresarial' && service.slug !== 'linternas-antiexplosion-fulton' && service.slug !== 'tratamiento-de-aguas' && service.slug !== 'gabinetes-seguridad' && service.slug !== 'estibas-antiderrame' && service.slug !== 'barreras-de-contencion' && service.slug !== 'geomembranas' && service.slug !== 'contencion' && service.slug !== 'absorbentes-para-derrames' && service.slug !== 'linea-solar' && service.slug !== 'energia-solar-paneles-kits' && (
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 ${
            service.slug === 'limpieza-verde' ||
            service.slug === 'linternas-antiexplosion-fulton' ||
            service.slug === 'tratamiento-de-aguas' ||
            service.slug === 'reciclaje-bioingenieria' ||
            service.slug === 'canecas-inoxidables' ||
            service.slug === 'gabinetes-seguridad' ||
            service.slug === 'sg-sst-seguridad-salud-laboral' ||
            service.slug === 'absorbentes-para-derrames' ||
            service.slug === 'energia-solar-paneles-kits' ||
            service.slug === 'contencion'
              ? 'max-w-4xl mx-auto'
              : 'lg:grid-cols-12'
          } gap-12 items-start`}
        >
          {/* Main Content Area */}
          <div
            className={`${
              service.slug === 'limpieza-verde' ||
              service.slug === 'linternas-antiexplosion-fulton' ||
              service.slug === 'tratamiento-de-aguas' ||
              service.slug === 'reciclaje-bioingenieria' ||
              service.slug === 'canecas-inoxidables' ||
              service.slug === 'gabinetes-seguridad' ||
              service.slug === 'sg-sst-seguridad-salud-laboral' ||
              service.slug === 'absorbentes-para-derrames' ||
              service.slug === 'energia-solar-paneles-kits' ||
              service.slug === 'contencion'
                ? 'w-full'
                : 'lg:col-span-8'
            } space-y-10`}
          >
            {/* Detailed Description */}
            {service.slug !== 'limpieza-verde' && service.slug !== 'reciclaje-bioingenieria' && service.slug !== 'canecas-inoxidables' && (
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-soft space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark font-display">
                Descripción Especializada del Servicio
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                {service.fullDesc}
              </p>

              {/* Technical Features & Scope */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald" />
                  <span>Alcance Técnico y Entregables Incluidos</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-brand-cream/60 border border-brand-100 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-lg bg-brand-emerald/10 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800 leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality & Regulatory Guarantee Card */}
              <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-4">
                <Award className="w-7 h-7 text-amber-700 shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-amber-950 uppercase tracking-wide">
                    Cumplimiento Normativo y Respaldo Profesional
                  </h4>
                  <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                    Todos nuestros proyectos y suministros técnicos se rigen bajo la normatividad ambiental y laboral colombiana vigente, con profesionales certificados y productos con garantía oficial.
                  </p>
                </div>
              </div>
            </div>
            )}

            {/* Related Services in Catalog */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-brand-dark font-display">
                Otras Soluciones y Servicios Ambientales
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/servicios/${rel.slug}`}
                    className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-emerald/50 transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                      <Image
                        src={rel.imageUrl}
                        alt={rel.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute bottom-2 left-3 text-[11px] font-bold text-white bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-1 space-y-2">
                      <h4 className="text-sm font-bold text-brand-dark group-hover:text-brand-forest transition-colors leading-snug">
                        {rel.title}
                      </h4>
                      <div className="flex items-center text-xs font-semibold text-brand-emerald gap-1 pt-2">
                        <span>Ver información</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Info & Quick Quote (Omitido en Limpieza Verde, Linternas Fulton, Tratamiento de Aguas, Reciclaje, Canecas Inoxidables, SG-SST, Gabinetes, Absorbentes, Energía Solar y Contención) */}
          {service.slug !== 'limpieza-verde' &&
            service.slug !== 'linternas-antiexplosion-fulton' &&
            service.slug !== 'tratamiento-de-aguas' &&
            service.slug !== 'reciclaje-bioingenieria' &&
            service.slug !== 'canecas-inoxidables' &&
            service.slug !== 'sg-sst-seguridad-salud-laboral' &&
            service.slug !== 'absorbentes-para-derrames' &&
            service.slug !== 'energia-solar-paneles-kits' &&
            service.slug !== 'contencion' &&
            service.slug !== 'gabinetes-seguridad' && (
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Quick Summary Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-soft space-y-5">
                <h3 className="text-lg font-bold text-brand-dark font-display border-b border-gray-100 pb-3">
                  Ficha Técnica del Servicio
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block tracking-wider">
                      Tarifa de Referencia
                    </span>
                    <span className="text-2xl font-black text-brand-forest">
                      Desde {formatCurrency(service.basePrice)}
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      (Sujeto a alcance y visita de inspección)
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-forest flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                        Tiempos Estimados
                      </span>
                      <span className="font-semibold text-brand-dark">
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-forest flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-brand-emerald" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                        Modalidad
                      </span>
                      <span className="font-semibold text-brand-dark">
                        Presencial & Consultoría Especializada
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <a href="#contact" className="block w-full">
                    <Button variant="gold" size="lg" className="w-full justify-center font-bold shadow-md">
                      <span>Cotizar este Servicio</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </div>
              </div>

              {/* Direct Contact Help Box */}
              <div className="bg-brand-forest text-white rounded-3xl p-6 sm:p-7 shadow-lg space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold block">
                  ¿Necesita Asesoría Inmediata?
                </span>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  Comuníquese con nuestros ingenieros y asesores técnicos para dimensionar su proyecto o resolver dudas técnicas.
                </p>
                <div className="pt-2 space-y-2">
                  <a
                    href="tel:+573165321122"
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors text-white font-bold text-sm"
                  >
                    <PhoneCall className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>316 5321122</span>
                  </a>
                  <a
                    href="mailto:Ventas@electromanfer.com"
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors text-white text-xs font-semibold"
                  >
                    <FileCheck2 className="w-4 h-4 text-brand-gold shrink-0" />
                    <span className="truncate">Ventas@electromanfer.com</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* Bloques dinámicos Asesoría TIENDA SOGA configurados desde Supabase */}
      <DynamicAsesoriaBlocks />
      <DynamicNuestrosServicios />
      <DynamicCasosExito />
      <DynamicCtaBanners />
      <DynamicWorkProcess />

      {/* Embedded Contact Section with Form Pre-configured (Omitido en PEC, Auditoría, SG-SST, Fulton, Tratamiento de Aguas, Gabinetes, Estibas y Barreras) */}
      {(() => {
        const hasDefaultContact =
          service.slug !== 'planes-emergencia-derrames-hidrocarburos-pec' &&
          service.slug !== 'auditoria-ambiental' &&
          service.slug !== 'diseno-implementacion-sg-sst' &&
          service.slug !== 'sg-sst-seguridad-salud-laboral' &&
          service.slug !== 'linternas-antiexplosion-fulton' &&
          service.slug !== 'tratamiento-de-aguas' &&
          service.slug !== 'gabinetes-seguridad' &&
          service.slug !== 'estibas-antiderrame' &&
          service.slug !== 'barreras-de-contencion' &&
          service.slug !== 'limpieza-verde';
        return (
          <>
            {hasDefaultContact && (
              <section className="border-t border-gray-200">
                <ContactSection />
              </section>
            )}
            <DynamicContactSection alreadyRendered={hasDefaultContact} />
          </>
        );
      })()}
    </main>
  );
}
