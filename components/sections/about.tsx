import React from 'react';
import Image from 'next/image';
import { Leaf, Building2, Trees, Sprout, Smartphone, Users, Wrench, ShieldCheck, RefreshCw, MessageSquare, Compass, Settings, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuditoriaEstandaresCarouselSection } from '@/components/sections/auditoria-estandares-carousel-section';
import { PesvCarouselSection } from '@/components/sections/pesv-carousel-section';
import { TratamientoAguasCitaBanner } from '@/components/sections/tratamiento-aguas-cita-banner';
import { AbsorbentesInteractiveCard } from '@/components/sections/absorbentes-interactive-card';
import { LineaSolarInteractiveCard } from '@/components/sections/linea-solar-interactive-card';
import { NosotrosCustomBlocks } from '@/components/sections/nosotros-custom-blocks';

interface AboutSectionProps {
  customImage?: string;
  customAlt?: string;
  badgeText?: string;
  isSolarPanels?: boolean;
  isLineaSolar?: boolean;
  isEstibasAntiderrame?: boolean;
  isBarrerasContencion?: boolean;
  isGeomembranas?: boolean;
  isContencion?: boolean;
  isAbsorbentes?: boolean;
  isLineaEcologica?: boolean;
  isLimpiezaVerde?: boolean;
  isReciclajeBioingenieria?: boolean;
  isCanecasInoxidables?: boolean;
  showServicesCarouselUnderMision?: boolean;
  showPesvCarouselUnderMision?: boolean;
  showSaneamientoCarouselUnderMision?: boolean;
  showTratamientoAguasCitaUnderMision?: boolean;
  hideMisionAndVision?: boolean;
  hideVisionOnly?: boolean;
  hideMisionBlockOnly?: boolean;
  hideTiendaSogaOnly?: boolean;
  hideFeaturePillarsOnly?: boolean;
  hideWorkProcessOnly?: boolean;
}

export function AboutSection({ 
  customImage, 
  customAlt, 
  badgeText,
  isSolarPanels, 
  isLineaSolar,
  isEstibasAntiderrame,
  isBarrerasContencion,
  isGeomembranas,
  isContencion,
  isAbsorbentes,
  isLineaEcologica,
  isLimpiezaVerde,
  isReciclajeBioingenieria,
  isCanecasInoxidables,
  showServicesCarouselUnderMision,
  showPesvCarouselUnderMision,
  showSaneamientoCarouselUnderMision,
  showTratamientoAguasCitaUnderMision,
  hideMisionAndVision,
  hideVisionOnly,
  hideMisionBlockOnly,
  hideTiendaSogaOnly,
  hideFeaturePillarsOnly,
  hideWorkProcessOnly
}: AboutSectionProps = {}) {
  const interactiveCard = isEstibasAntiderrame
    ? {
        src: '/images/estibas-contencion-brigada.png',
        alt: 'Brigada SOGA en contención y control de derrames con barreras y absorbentes',
        badge: 'Respuesta Inmediata',
        tag: 'En Operación',
        subtag: 'Equipos y Materiales Certificados',
        title: 'Despliegue Operativo de Contención y Control de Derrames',
        aspectClass: 'aspect-[16/11]',
      }
    : isBarrerasContencion
    ? {
        src: '/images/barreras-contencion-operacion.png',
        alt: 'Brigada SOGA desplegando barreras flotantes de contención en mar y cuerpos de agua',
        badge: 'Protección Hídrica',
        tag: 'En Operación',
        subtag: 'Barreras y Absorbentes Certificados',
        title: 'Control de Derrames en Cuerpos de Agua y Zonas Marítimas',
        aspectClass: 'aspect-[16/11]',
      }
    : isGeomembranas
    ? {
        src: '/images/geomembranas-operacion.png',
        alt: 'Equipo técnico SOGA realizando pruebas de calidad y termofusión de geomembranas HDPE',
        badge: 'Control de Calidad',
        tag: 'En Operación',
        subtag: 'Impermeabilización Certificada',
        title: 'Instalación, Termofusión y Pruebas de Estanqueidad',
        aspectClass: 'aspect-[4/5] max-w-md mx-auto',
      }
    : isContencion
    ? {
        src: '/images/contencion-operacion.png',
        alt: 'Almacenamiento y contención segura de tanques IBC y tambores SOGA',
        badge: 'Contención Certificada',
        tag: 'En Operación',
        subtag: 'Almacenamiento Seguro & Normativo',
        title: 'Sistemas Modulares de Contención para Químicos e IBC',
        aspectClass: 'aspect-[16/10] w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[420px]',
      }
    : isLineaEcologica
    ? {
        src: '/images/linea-ecologica-soga.jpg',
        alt: 'Equipo técnico SOGA presentando insumos biodegradables y detergentes biológicos',
        badge: '100% Biodegradable',
        tag: 'Línea Ecológica',
        subtag: 'Insumos y Soluciones Sostenibles',
        title: 'Desengrasantes, Detergentes Biológicos y Limpieza Verde',
        aspectClass: 'aspect-[16/10] w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[420px]',
      }
    : isLimpiezaVerde
    ? {
        src: '/images/limpieza-verde-tienda-soga.png',
        alt: 'Tienda SOGA Línea Ecológica - Productos biodegradables, puntos ecológicos y asesoría técnica',
        badge: '100% Eco-Eficiente',
        tag: 'Limpieza Verde',
        subtag: 'Productos Ecológicos & Sostenibilidad',
        title: 'Tienda SOGA: Soluciones Integrales de Limpieza Verde',
        aspectClass: 'aspect-[16/10] w-full min-h-[380px] sm:min-h-[450px] lg:min-h-[500px]',
      }
    : isReciclajeBioingenieria
    ? {
        src: '/images/reciclaje-bioingenieria-tienda-soga.jpg',
        alt: 'Reciclaje y Bioingeniería SOGA - Gestión integral de residuos, canecas y recuperación ambiental',
        badge: 'Economía Circular',
        tag: 'Reciclaje & Bioingeniería',
        subtag: 'Gestión Sostenible & Recuperación',
        title: 'Soluciones Integrales en Reciclaje y Bioingeniería',
        aspectClass: 'aspect-[16/10] w-full min-h-[380px] sm:min-h-[450px] lg:min-h-[500px]',
      }
    : isCanecasInoxidables
    ? {
        src: '/images/canecas-inoxidables-tienda-soga.jpg',
        alt: 'Canecas en acero inoxidable y puntos ecológicos SOGA',
        badge: 'Acero Inoxidable AISI 304/430',
        tag: 'Canecas Inoxidables',
        subtag: 'Separación en la Fuente',
        title: 'Estaciones de Reciclaje y Canecas en Acero Inoxidable',
        aspectClass: 'aspect-[16/10] w-full min-h-[380px] sm:min-h-[450px] lg:min-h-[500px]',
      }
    : null;

  return (
    <section id="nosotros" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NosotrosCustomBlocks />
        {/* First Block: La Tienda Ambiental SOGA */}
        {!hideTiendaSogaOnly && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Image Collage */}
            <div className={`relative ${isContencion || isAbsorbentes || isLineaSolar || isSolarPanels || isLineaEcologica || isLimpiezaVerde || isReciclajeBioingenieria || isCanecasInoxidables ? 'lg:col-span-7' : 'lg:col-span-6'}`}>
              <div className={`relative mx-auto ${isContencion || isAbsorbentes || isLineaSolar || isSolarPanels || isLineaEcologica || isLimpiezaVerde || isReciclajeBioingenieria || isCanecasInoxidables ? 'w-full max-w-none' : 'max-w-lg'}`}>
                {isAbsorbentes ? (
                  <AbsorbentesInteractiveCard />
                ) : isLineaSolar ? (
                  <LineaSolarInteractiveCard />
                ) : isSolarPanels ? (
                  <LineaSolarInteractiveCard imageSrc="/images/energia-solar-consultoria.png" />
                ) : interactiveCard ? (
                  <div className={`relative rounded-3xl overflow-hidden shadow-2xl ${interactiveCard.aspectClass} border-4 border-white group cursor-pointer`}>
                    <Image
                      src={interactiveCard.src}
                      alt={interactiveCard.alt}
                      fill
                      unoptimized
                      priority
                      quality={100}
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 contrast-[1.04] saturate-[1.05]"
                    />
                    
                    {/* Floating Interactive Badge at top right */}
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 shadow-lg group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-bold tracking-wide uppercase text-white">
                        {interactiveCard.badge}
                      </span>
                    </div>

                    {/* Gradient Overlay for bottom text info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                    {/* Bottom Interactive Content Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white z-10 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/90 text-[10px] font-extrabold uppercase tracking-wider text-white">
                          {interactiveCard.tag}
                        </span>
                        <span className="text-xs text-gray-200 font-medium">
                          {interactiveCard.subtag}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-white leading-snug drop-shadow">
                        {interactiveCard.title}
                      </h4>
                    </div>
                  </div>
                ) : customImage ? (
                  /* Custom Single Image for Specific Categories (e.g. SG-SST) */
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] border-4 border-white group">
                    <Image
                      src={customImage}
                      alt={customAlt || 'Auditoría y Gestión SG-SST SOGA'}
                      fill
                      quality={100}
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  /* SOGA Brand Office Photo */
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group">
                    <Image
                      src="/images/oficina-soga.png"
                      alt="SOGA Soluciones Ambientales - Sede y Asesoría Técnica"
                      fill
                      priority
                      quality={100}
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Narrative */}
            <div className={`${isContencion || isAbsorbentes || isLineaSolar || isSolarPanels || isLineaEcologica || isLimpiezaVerde || isReciclajeBioingenieria || isCanecasInoxidables ? 'lg:col-span-5' : 'lg:col-span-6'} space-y-6`}>
              {isSolarPanels && (
                <div className="space-y-3">
                  <div className="relative w-64 sm:w-72 h-28 sm:h-32">
                    <Image
                      src="/images/soga-electromanfer-logo.png"
                      alt="SOGA By Electromanfer"
                      fill
                      priority
                      className="object-contain object-left"
                    />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">
                    TIENDA SOGA
                  </div>
                </div>
              )}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                {isSolarPanels
                  ? 'Consultoría instalación de paneles solares'
                  : isEstibasAntiderrame
                  ? 'Estibas-Antiderrame'
                  : isBarrerasContencion
                  ? 'Barreras de Contención'
                  : isGeomembranas
                  ? 'Geomembranas'
                  : isContencion
                  ? 'Contención'
                  : isAbsorbentes
                  ? 'Absorbentes para Derrames'
                  : isLineaEcologica
                  ? 'Línea Ecológica – Tienda Soga'
                  : isLimpiezaVerde
                  ? 'Limpieza Verde – Tienda Soga'
                  : isReciclajeBioingenieria
                  ? 'Reciclaje & Bioingeniería – Tienda Soga'
                  : isCanecasInoxidables
                  ? 'Canecas Inoxidables – Tienda Soga'
                  : 'La Tienda Ambiental SOGA'}
              </h2>

              {isLineaEcologica ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong> estamos comprometidos con la protección del medio ambiente y el desarrollo de soluciones que promuevan una gestión responsable de los recursos naturales. Nuestra línea ecológica reúne productos y alternativas sostenibles orientadas a reducir el impacto ambiental, fomentar buenas prácticas y contribuir al cuidado de nuestro planeta.
                  </p>
                  <p>
                    A través de soluciones innovadoras y eficientes, acompañamos a empresas, industrias y comunidades en la implementación de prácticas más responsables, facilitando la prevención de la contaminación, el aprovechamiento de recursos y la transición hacia procesos más sostenibles.
                  </p>
                  <p>
                    Nuestro compromiso es ofrecer productos que integren funcionalidad, calidad y responsabilidad ambiental, ayudando a construir espacios de trabajo más seguros y un futuro más limpio para las próximas generaciones.
                  </p>
                </div>
              ) : isCanecasInoxidables ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong> ofrecemos soluciones de almacenamiento y recolección de residuos mediante canecas en acero inoxidable, diseñadas para brindar resistencia, durabilidad, funcionalidad y una excelente presentación en diferentes espacios. Nuestros productos son ideales para empresas, industrias, oficinas, instituciones, centros comerciales y espacios públicos que buscan mantener ambientes limpios, organizados y agradables.
                  </p>
                  <p>
                    Contamos con alternativas que facilitan la separación y clasificación de residuos, contribuyendo al fortalecimiento de la cultura del reciclaje y a la implementación de buenas prácticas ambientales. Sus diseños modernos y materiales resistentes permiten adaptarse a diferentes necesidades de uso, ofreciendo soluciones prácticas para la gestión responsable de los residuos.
                  </p>
                  <p>
                    En Tienda Soga trabajamos para ofrecer productos que combinan calidad, diseño y compromiso ambiental, promoviendo espacios más limpios y sostenibles.
                  </p>
                </div>
              ) : isReciclajeBioingenieria ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong> promovemos soluciones innovadoras para la gestión sostenible de residuos, el aprovechamiento de recursos y la recuperación ambiental de los ecosistemas. Nuestra línea de <strong className="text-brand-dark font-semibold">Reciclaje &amp; Bioingeniería</strong> integra productos y servicios orientados a fortalecer la cultura del reciclaje, reducir el impacto ambiental y fomentar prácticas responsables en empresas, industrias, instituciones y comunidades.
                  </p>
                  <p>
                    Ofrecemos soluciones para la separación, recolección y almacenamiento de residuos, incluyendo canecas en acero inoxidable, canecas plásticas, contenedores ecológicos, puntos ecológicos, recipientes para clasificación de residuos y estaciones de reciclaje, adaptados a diferentes espacios y necesidades operativas.
                  </p>
                  <p>
                    Complementamos nuestra oferta con servicios de gestión integral de residuos, valorización de subproductos y bioingeniería aplicada al suelo, mediante alternativas que contribuyen a la recuperación, estabilización y conservación de los recursos naturales.
                  </p>
                </div>
              ) : isLimpiezaVerde ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong> promovemos soluciones de limpieza verde que combinan eficiencia, responsabilidad ambiental y cuidado de los espacios. A través de productos ecológicos y prácticas sostenibles, buscamos contribuir a entornos más limpios, saludables y responsables con el medio ambiente.
                  </p>
                  <p>
                    Nuestra línea de <strong className="text-brand-dark font-semibold">Limpieza Verde</strong> está orientada a empresas, industrias, instituciones y hogares que desean incorporar alternativas de limpieza más sostenibles, optimizando el uso de insumos y fomentando hábitos que reduzcan el impacto ambiental.
                  </p>
                  <p>
                    Ofrecemos productos y soluciones para el mantenimiento de superficies, equipos y áreas de trabajo, acompañando a nuestros clientes en la selección y utilización adecuada de cada producto, de acuerdo con sus necesidades y condiciones operativas.
                  </p>
                  <p className="font-semibold text-brand-dark">
                    Tienda Soga: limpieza eficiente, espacios saludables y compromiso con un futuro más sostenible.
                  </p>
                </div>
              ) : isSolarPanels ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    Creemos que el acceso a energía limpia y económica es un derecho que habilita el desarrollo, sin distinción de ubicación. Nuestra división de energía solar combina la visión estratégica de la consultoría ambiental con la capacidad operativa para desplegar infraestructura fotovoltaica en cualquier zona del país.
                  </p>
                  <p>
                    Abordamos cada instalación con un estudio previo del entorno, asegurando que la tecnología respete el ecosistema local y maximice la radiación disponible en el sitio. Desde la logística de transporte hasta el montaje final, nuestro equipo está capacitado para operar en diversos pisos térmicos y condiciones geográficas, llevando luz y potencia operativa tanto a centros empresariales como a las regiones más profundas del territorio.
                  </p>
                </div>
              ) : isEstibasAntiderrame ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    <strong className="text-brand-dark font-semibold">Estibas-Antiderrame</strong> ofrece soluciones especializadas para la prevención, contención y control de derrames, contribuyendo a la seguridad industrial y la protección del medio ambiente.
                  </p>
                  <p>
                    Contamos con estibas antiderrame, cubetos de contención, bandejas de seguridad y elementos para el manejo de sustancias peligrosas, brindando a las empresas soluciones prácticas y confiables para prevenir riesgos y garantizar operaciones más seguras y sostenibles.
                  </p>
                </div>
              ) : isBarrerasContencion ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Barreras de Contención</strong> encuentras soluciones efectivas para prevenir y controlar derrames de hidrocarburos, aceites y sustancias contaminantes. Ofrecemos productos diseñados para proteger cuerpos de agua, evitar la propagación de contaminantes y responder oportunamente ante emergencias ambientales.
                  </p>
                  <p>
                    Disponemos de barreras de contención y absorbentes de alta calidad para empresas e industrias que buscan seguridad, eficiencia y protección del medio ambiente.
                  </p>
                </div>
              ) : isGeomembranas ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Geomembranas</strong> ofrecemos soluciones especializadas en impermeabilización y protección ambiental para proyectos industriales, agrícolas, mineros y de infraestructura. Contamos con materiales de alta resistencia y calidad, diseñados para evitar filtraciones, proteger los suelos y garantizar la contención segura de líquidos y sustancias.
                  </p>
                  <p>
                    Brindamos soluciones eficientes y duraderas que contribuyen al desarrollo de proyectos más seguros y sostenibles, cuidando los recursos naturales y el medio ambiente.
                  </p>
                </div>
              ) : isContencion ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Contención</strong> ofrecemos soluciones especializadas para el almacenamiento seguro, control y prevención de derrames de líquidos, hidrocarburos y sustancias químicas. Disponemos de productos diseñados para proteger las instalaciones, evitar la contaminación y reducir los riesgos ambientales en operaciones industriales y empresariales.
                  </p>
                  <p>
                    Nuestro compromiso es brindar soluciones confiables y eficientes que fortalezcan la seguridad industrial y contribuyan a la protección del medio ambiente.
                  </p>
                </div>
              ) : isAbsorbentes ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed text-justify">
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong> ofrecemos soluciones especializadas para la atención, control y limpieza de derrames industriales, contribuyendo a la seguridad de los trabajadores y a la protección del medio ambiente.
                  </p>
                  <p>
                    Contamos con una amplia variedad de productos absorbentes diseñados para responder de manera eficiente ante derrames de aceites, hidrocarburos, sustancias químicas y otros líquidos industriales. Nuestros productos permiten contener, absorber y recuperar líquidos de forma rápida y segura, minimizando riesgos de accidentes, contaminación y daños en las instalaciones.
                  </p>
                  <p>
                    Brindamos asesoría para seleccionar los absorbentes adecuados según el tipo de líquido, las condiciones de operación y las necesidades de cada empresa, facilitando la implementación de buenas prácticas de seguridad industrial, control ambiental y gestión de emergencias.
                  </p>
                </div>
              ) : isLineaSolar ? (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed text-justify">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">
                    Consultoría en Energía Solar
                  </h3>
                  <p>
                    En <strong className="text-brand-dark font-semibold">Tienda Soga</strong>, impulsamos la transición hacia un futuro más sostenible mediante soluciones de consultoría en energía solar, diseñadas para optimizar el consumo energético, reducir costos y aprovechar el potencial de las fuentes renovables.
                  </p>
                  <p>
                    Nuestro servicio de asesoría integra el análisis de las necesidades energéticas, la evaluación de las condiciones del entorno y la identificación de alternativas fotovoltaicas eficientes y adaptadas a cada proyecto. Acompañamos a empresas, industrias y hogares en la selección de tecnologías, el dimensionamiento de sistemas y la planificación de instalaciones solares, buscando maximizar el rendimiento y la viabilidad de cada inversión.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    <strong className="text-brand-dark font-semibold">La Tienda Ambiental SOGA</strong>, nace en el año 2006 como una respuesta a la necesidad de adquirir soluciones y productos ambientales en un solo punto de venta.
                  </p>
                  <p>
                    Considerando la gran congestión que presentan nuestras ciudades, la lentitud en los procesos de logística y basándonos en el concepto de marketing: <em className="italic text-brand-dark font-medium">one stop shopping</em>, creamos un único punto de compras en el que se puede adquirir desde el elemento de seguridad más sencillo, hasta una solución ambiental de ingeniería. De esta manera, nuestros clientes obtendrán ganancias en ahorro de tiempo, esfuerzo y dinero.
                  </p>
                  <p>
                    Disponemos de un gran stock de productos para atender sus necesidades en limpieza verde, reciclaje y energía renovable.
                  </p>
                </div>
              )}

              {/* Badges / Consultoría Ambiental & Energías Renovables */}
              {isAbsorbentes ? (
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                      <ShieldCheck className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                        Control y Limpieza<br />de Derrames
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                        Asesoría Técnica<br />Especializada
                      </h3>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                {/* Consultoría Ambiental */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                    <Trees className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                      Consultoria<br />Ambiental
                    </h3>
                  </div>
                </div>

                {/* Consultoría Energías Renovables */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                    <Building2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                      Consultoria<br />Energias<br />Renovables
                    </h3>
                  </div>
                </div>
              </div>
              )}

              {/* Bullet points con icono de hoja */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-gray-900">
                    Ofrecemos soluciones efectivas
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-gray-900">
                    Nuestro equipo profesional y experto
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-6">
                <a href="#services">
                  <Button variant="primary" size="md" className="gap-2 font-bold shadow-md">
                    <span>Conocer Nuestros Servicios</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Blocks: Bienvenidos a Tienda Soga / Nuestra Visión y Nuestra Misión */}
        {!hideMisionAndVision && (
          <>
            {/* Second Block: Bienvenidos a Tienda Soga / Nuestra Visión */}
            {!hideVisionOnly && (
              <>
                {/* Separator Divider */}
                <div className="my-16 sm:my-20 border-t border-brand-forest/15" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Image Column: Left (Matching top column lg:col-span-6 and max-w-lg) */}
                  <div className="lg:col-span-6 relative">
                    <div className="relative mx-auto max-w-lg">
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group bg-white">
                        <Image
                          src="/images/soga-vision-logo.png"
                          alt="SOGA Soluciones Ambientales - Sello y Compromiso Ecológico"
                          fill
                          quality={100}
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative Column: Right (Matching top column lg:col-span-6) */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-1">
                      <span className="text-gray-500 font-bold uppercase tracking-wider text-xs block">
                        BIENVENIDOS A TIENDA SOGA
                      </span>
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-3xl sm:text-4xl">🌍</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display tracking-tight">
                          Nuestra Visión
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      <p>
                        Ser reconocidos en Colombia como la primera <strong className="text-brand-dark font-semibold">TIENDA AMBIENTAL</strong> donde nuestros clientes pueden conseguir todas las respuestas a sus requerimientos ambientales de manera ágil y sencilla. Queremos ofrecer soluciones inmediatas tanto en productos como en asesorías a problemas relacionados con el medio ambiente, salud ocupacional, manejo de residuos y demás necesidades del sector industrial. Nuestro objetivo es ser parte constructiva en la recuperación de nuestros recursos naturales, aportando soluciones con productos fabricados especialmente para la conservación del agua y cuidado del suelo.
                      </p>
                    </div>

                    {/* Banner: Imagina un futuro verde | Asesoría de alta calidad */}
                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 border-t border-brand-forest/10">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60 shadow-sm">
                          <Sprout className="w-8 h-8 text-emerald-600 stroke-[2.2]" />
                        </div>
                        <h3 className="font-extrabold text-gray-900 text-lg sm:text-xl leading-snug">
                          Imagina un futuro<br />verde
                        </h3>
                      </div>

                      <div className="hidden sm:block h-10 w-px bg-gray-300" />

                      <div>
                        <p className="text-gray-600 text-sm sm:text-base font-medium">
                          Asesoria de alta calidad
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Third Block: Bienvenidos a Tienda Soga / Nuestra Misión */}
            {!hideMisionBlockOnly && (
              <>
                {/* Separator Divider */}
                <div className="my-16 sm:my-20 border-t border-brand-forest/15" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Image Column: Left */}
                  <div className="lg:col-span-6 relative">
                    <div className="relative mx-auto max-w-lg">
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] max-w-sm mx-auto border-4 border-white group bg-white">
                        <Image
                          src="/images/soga-mision-equipo-nuevo.jpg"
                          alt="Equipo de Ingenieros y Especialistas en Seguridad Ocupacional SOGA"
                          fill
                          unoptimized
                          quality={100}
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative Column: Right */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-1">
                      <span className="text-gray-500 font-bold uppercase tracking-wider text-xs block">
                        BIENVENIDOS A TIENDA SOGA
                      </span>
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-3xl sm:text-4xl">🌍</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display tracking-tight">
                          Nuestra Misión
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                      <p>
                        Como empresa ambiental estamos comprometidos en encontrar y proveer soluciones que permitan mejorar la calidad de vida del mundo actual, suministrando productos para seguridad ocupacional, gestión ambiental y control de derrames. Así mismo, ofrecemos alternativas y soluciones en energías renovables, limpieza verde, y reciclaje. Brindaremos asesorías y capacitaciones en el área ambiental y ocupacional con profesionales especializados en cada área.
                      </p>
                    </div>

                    {/* Badges / Consultoría Ambiental & Energías Renovables */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                      {/* Consultoría Ambiental */}
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                          <Trees className="w-8 h-8 text-emerald-600" />
                        </div>
                        <div>
                          <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                            Consultoria<br />Ambiental
                          </h3>
                        </div>
                      </div>

                      {/* Consultoría Energías Renovables */}
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center shrink-0 bg-white shadow-sm">
                          <Building2 className="w-8 h-8 text-emerald-600" />
                        </div>
                        <div>
                          <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                            Consultoria<br />Energias<br />Renovables
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Bullet points con icono de hoja */}
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-3">
                        <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                        <span className="text-sm sm:text-base font-bold text-gray-900">
                          Ofrecemos soluciones efectivas
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Leaf className="w-5 h-5 text-emerald-600 fill-emerald-600 shrink-0" />
                        <span className="text-sm sm:text-base font-bold text-gray-900">
                          Nuestro equipo profesional y experto
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Carrusel Interactivo de Servicios (debajo de Nuestra Misión) */}
            {showServicesCarouselUnderMision && (
              <div className="mt-14 -mx-4 sm:-mx-6 lg:-mx-8 rounded-3xl overflow-hidden shadow-2xl">
                <AuditoriaEstandaresCarouselSection />
              </div>
            )}

            {/* Carrusel Interactivo PESV Especializado (debajo de Nuestra Misión) */}
            {showPesvCarouselUnderMision && (
              <div className="mt-14 -mx-4 sm:-mx-6 lg:-mx-8 rounded-3xl overflow-hidden shadow-2xl">
                <PesvCarouselSection />
              </div>
            )}

            {/* Carrusel Interactivo Saneamiento Especializado */}
            {showSaneamientoCarouselUnderMision && (
              <div className="mt-14 -mx-4 sm:-mx-6 lg:-mx-8 rounded-3xl overflow-hidden shadow-2xl">
                <PesvCarouselSection customCards="saneamiento" />
              </div>
            )}

            {/* Banner Interactivo Reserva tu Cita Tratamiento de Aguas (debajo de Nuestra Misión) */}
            {showTratamientoAguasCitaUnderMision && (
              <div className="mt-14">
                <TratamientoAguasCitaBanner />
              </div>
            )}
          </>
        )}

        {/* Fourth Block: 4 Feature Pillars (Asymmetrical rounded cards matching image) */}
        {!hideFeaturePillarsOnly && (
          <>
            {/* Separator Divider */}
            <div className="my-16 sm:my-20 border-t border-brand-forest/15" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {/* Card 1: Escribenos Online */}
              <a
                href="https://wa.me/573105742204?text=Hola%2C%20solicito%20asesor%C3%ADa%20sobre%20los%20servicios%20de%20SOGA"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:border-emerald-300 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
              >
                {/* Soft horizontal highlight bar behind icon */}
                <div className="absolute top-8 left-0 right-0 h-14 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent group-hover:via-emerald-500/20 transition-all duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="relative w-14 h-14 mb-6 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300">
                    <Image
                      src="/images/icon-card-escribenos.png"
                      alt="Escríbenos Online"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    Escríbenos Online
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    Resolvemos tu inquietud
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  <span>Escribir ahora →</span>
                </div>
              </a>

              {/* Card 2: Equipo de expertos */}
              <a
                href="#contact"
                className="bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:border-emerald-300 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
              >
                <div className="absolute top-8 left-0 right-0 h-14 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent group-hover:via-emerald-500/20 transition-all duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="relative w-14 h-14 mb-6 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300">
                    <Image
                      src="/images/icon-card-expertos.png"
                      alt="Equipo de expertos"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    Equipo de expertos
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    Acompañamos a tu empresa
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  <span>Conocer equipo →</span>
                </div>
              </a>

              {/* Card 3: Herramientas Modernas */}
              <a
                href="#contact"
                className="bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:border-emerald-300 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
              >
                <div className="absolute top-8 left-0 right-0 h-14 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent group-hover:via-emerald-500/20 transition-all duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="relative w-14 h-14 mb-6 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300">
                    <Image
                      src="/images/icon-card-herramientas.png"
                      alt="Herramientas modernas"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    Herramientas modernas
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    personalizadas según su necesidad
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  <span>Ver metodología →</span>
                </div>
              </a>

              {/* Card 4: Sostenibilidad Empresarial */}
              <a
                href="#contact"
                className="bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:border-emerald-300 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
              >
                <div className="absolute top-8 left-0 right-0 h-14 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent group-hover:via-emerald-500/20 transition-all duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="relative w-14 h-14 mb-6 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-300">
                    <Image
                      src="/images/icon-card-sostenibilidad.png"
                      alt="Sostenibilidad empresarial"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2 font-display leading-snug group-hover:text-emerald-700 transition-colors">
                    Sostenibilidad empresarial
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    Comprometidos con el medio Ambiente
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  <span>Impacto ambiental →</span>
                </div>
              </a>
            </div>
          </>
        )}

        {!hideWorkProcessOnly && (
          <>
            {/* Separator Divider */}
            <div className="my-16 sm:my-20 border-t border-brand-forest/15" />

            {/* Fifth Block: Nuestro proceso de trabajo en 4 pasos claros y efectivos */}
            <WorkProcessBlock />
          </>
        )}
      </div>
    </section>
  );
}

/** Standalone section wrapping the 4-step work process block. */
export function WorkProcessSection() {
  return (
    <section className="pt-16 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <WorkProcessBlock />
      </div>
    </section>
  );
}

/** Shared 4-step work process flow with bottom bar and grass footer. */
function WorkProcessBlock() {
  return (
    <div className="relative pt-4 pb-0 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 text-emerald-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-600" />
              <span>NUESTRO PROCESO DE TRABAJO</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-brand-dark font-display leading-tight flex items-center justify-center flex-wrap gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500 text-white shadow-md text-base">
                <RefreshCw className="w-5 h-5 animate-[spin_10s_linear_infinite]" />
              </span>
              <span>Nuestro proceso de trabajo en 4 pasos claros y efectivos</span>
            </h2>
          </div>

          {/* 4 Steps Flow with Dashed Connection Path */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative max-w-6xl mx-auto">
            {/* Step 1: Habla con experto */}
            <div className="flex flex-col items-center text-center relative group cursor-pointer">
              <div className="relative mb-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center bg-white shadow-md p-5 group-hover:scale-110 group-hover:border-emerald-600 group-hover:shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors duration-300">
                    <MessageSquare className="w-9 h-9 stroke-[2] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                {/* Step pill tag */}
                <div className="absolute top-1 -right-1 bg-gray-900 group-hover:bg-emerald-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-0.5 transition-colors duration-300">
                  <span>01</span>
                  <span>▶</span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-display">
                Habla con experto
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-[220px] leading-relaxed flex items-center justify-center gap-1.5">
                <span className="text-red-500 text-sm">🎯</span>
                <span>Te asesoramos con nuestros expertos</span>
              </p>
            </div>

            {/* Step 2: Propuesta de diseño */}
            <div className="flex flex-col items-center text-center relative group cursor-pointer">
              <div className="relative mb-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center bg-white shadow-md p-5 group-hover:scale-110 group-hover:border-emerald-600 group-hover:shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors duration-300">
                    <Compass className="w-9 h-9 stroke-[2] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                {/* Step pill tag */}
                <div className="absolute -bottom-1 right-2 bg-gray-900 group-hover:bg-emerald-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-0.5 transition-colors duration-300">
                  <span>02</span>
                  <span>▶</span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-display">
                Propuesta de diseño
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-[220px] leading-relaxed flex items-center justify-center gap-1.5">
                <span className="text-red-500 text-sm">🎯</span>
                <span>Diseñamos soluciones a la medida de tus necesidades.</span>
              </p>
            </div>

            {/* Step 3: Resultados confiables */}
            <div className="flex flex-col items-center text-center relative group cursor-pointer">
              <div className="relative mb-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center bg-white shadow-md p-5 group-hover:scale-110 group-hover:border-emerald-600 group-hover:shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors duration-300">
                    <Settings className="w-9 h-9 stroke-[2] group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
                {/* Step pill tag */}
                <div className="absolute top-1 right-2 bg-gray-900 group-hover:bg-emerald-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-0.5 transition-colors duration-300">
                  <span>03</span>
                  <span>▶</span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-display flex items-center justify-center gap-1.5">
                <span className="text-gray-800 text-sm">⚙</span>
                <span>Resultados confiables</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-[220px] leading-relaxed flex items-center justify-center gap-1.5">
                <span className="text-gray-700 text-xs">⚙</span>
                <span>Un método simple para resultados confiables</span>
              </p>
            </div>

            {/* Step 4: Eficiencia y cumplimiento */}
            <div className="flex flex-col items-center text-center relative group cursor-pointer">
              <div className="relative mb-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-emerald-500 flex items-center justify-center bg-white shadow-md p-5 group-hover:scale-110 group-hover:border-emerald-600 group-hover:shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors duration-300">
                    <CheckCircle className="w-9 h-9 stroke-[2] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                {/* Step pill tag */}
                <div className="absolute -bottom-1 right-2 bg-gray-900 group-hover:bg-emerald-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-0.5 transition-colors duration-300">
                  <span>04</span>
                  <span>▶</span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-display flex items-center justify-center gap-1.5">
                <span className="text-emerald-600 text-sm">🌱</span>
                <span>Eficiencia y cumplimiento</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-[220px] leading-relaxed flex items-center justify-center gap-1.5">
                <span className="text-emerald-600 text-xs">🌱</span>
                <span>Eficiencia y cumplimiento en cada etapa del proceso</span>
              </p>
            </div>
          </div>

          {/* Bottom Floating Bar */}
          <div className="relative z-20 mt-14 mb-4 max-w-3xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-4 sm:px-8 sm:py-4 shadow-2xl border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 hover:shadow-emerald-500/20 hover:border-emerald-300">
            <span className="text-sm sm:text-base font-bold text-gray-800 text-center sm:text-left">
              Creamos un entorno que va más allá de tu imaginación.
            </span>
            <a href="#contact" className="group">
              <Button
                variant="primary"
                size="md"
                className="font-bold shadow-lg shadow-emerald-600/30 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white px-7 py-3 transition-all duration-300 transform group-hover:scale-105 active:scale-95 group-hover:shadow-emerald-500/50 flex items-center gap-2"
              >
                <span>Contactar con el equipo</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Button>
            </a>
          </div>

          {/* Pasto decorativo inferior */}
          <div className="relative w-full h-24 sm:h-32 -mt-10 sm:-mt-14 pointer-events-none z-10 overflow-hidden">
            <Image
              src="/images/grass-footer.png"
              alt="Pasto decorativo"
              fill
              quality={100}
              priority
              className="object-cover object-bottom"
            />
          </div>
        </div>
  );
}
