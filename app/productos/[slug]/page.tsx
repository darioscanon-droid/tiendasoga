import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  PhoneCall,
  ChevronLeft,
  Truck,
  FileCheck2,
  PackageCheck,
  Layers,
  Award,
  Zap,
  Building,
} from 'lucide-react';
import { PRODUCTS_DATA, ProductItem } from '@/lib/data/initial-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { ContactSection } from '@/components/sections/contact-section';
import { AboutSection } from '@/components/sections/about';
import { LineaEcologicaCarouselSection } from '@/components/sections/linea-ecologica-carousel-section';
import { InteractiveLineaEcologicaCards } from '@/components/sections/interactive-linea-ecologica-cards';
import { InteractiveSolarCards } from '@/components/sections/interactive-solar-cards';
import { KitsSolaresProductModule } from '@/components/sections/kits-solares-product-module';
import { CategoryDbProducts } from '@/components/sections/category-db-products';
import { LamparasSolaresCarouselSection } from '@/components/sections/lamparas-solares-carousel-section';
import { KitsSolaresCarouselSection } from '@/components/sections/kits-solares-carousel-section';
import { DynamicServiceHero, ServiceSlide } from '@/components/sections/dynamic-service-hero';
import { DynamicAsesoriaBlocks } from '@/components/sections/dynamic-asesoria-blocks';
import { DynamicNuestrosServicios } from '@/components/sections/dynamic-nuestros-servicios';
import { DynamicCasosExito } from '@/components/sections/dynamic-casos-exito';
import { DynamicCtaBanners } from '@/components/sections/dynamic-cta-banners';
import { DynamicWorkProcess } from '@/components/sections/dynamic-work-process';

const LAMPARAS_HERO_SLIDES: ServiceSlide[] = [
  {
    id: 1,
    image: '/images/banner-lamparas-solares.png',
    imageAlt: 'Instalación de luminarias solares LED SOGA en parque al atardecer',
    badge: 'Alumbrado Público Autónomo',
    tag: 'Línea Solar SOGA',
    title: 'Lámparas y Luminarias Solares All-in-One',
    description:
      'Luminarias solares LED autónomas para parqueaderos, perímetros industriales, condominios, vías rurales y parques.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
  {
    id: 2,
    image: '/images/banner-lamparas-solares-2.png',
    imageAlt: 'Asesoría SOGA en iluminación solar nocturna para parques y espacios públicos',
    badge: 'Asesoría SOGA en Campo',
    tag: 'Iluminación Nocturna LED',
    title: 'Iluminación Solar para Parques y Zonas Comunes',
    description:
      'Proyectos llave en mano de alumbrado público solar con asesoría técnica y cobertura nacional.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
  {
    id: 3,
    image: '/images/banner-lamparas-solares-3.png',
    imageAlt: 'Técnico instalando luminaria solar vial de alta potencia al atardecer',
    badge: 'Montaje Vial & Industrial',
    tag: 'Protección IP66',
    title: 'Alumbrado Vial e Industrial Sin Conexión a Red',
    description:
      'Luminarias de alta potencia con batería LiFePO4 y sensor inteligente crepuscular.',
    imageFit: 'cover',
    objectPosition: 'object-center',
  },
];

interface Props {
  params: {
    slug: string;
  };
}

// Generate static params for all products
export async function generateStaticParams() {
  return PRODUCTS_DATA.map((product) => ({
    slug: product.slug,
  }));
}

// Dynamic SEO metadata for each product detail page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = PRODUCTS_DATA.find((p) => p.slug === params.slug);
  if (!product) return { title: 'Producto no encontrado | TIENDA SOGA' };

  return {
    title: `${product.title} | Catálogo TIENDA SOGA`,
    description: product.shortDesc,
    openGraph: {
      title: `${product.title} | TIENDA SOGA`,
      description: product.shortDesc,
      images: [{ url: product.imageUrl }],
    },
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = PRODUCTS_DATA.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  // Related products from other lines
  const relatedProducts = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner for the Product */}
      {product.slug === 'lamparas-solares-alumbrado-publico' ? (
        <DynamicServiceHero
          slides={LAMPARAS_HERO_SLIDES}
          categoryTitle={product.title}
          breadcrumbCategory="Línea Solar"
          hideBreadcrumbs={true}
          hideBadge={true}
          hidePhone={true}
        />
      ) : (
      <section
        className={`relative w-full ${
          product.slug === 'paneles-solares-fotovoltaicos' ||
          product.slug === 'kit-solar' ||
          product.slug === 'lamparas-solares-alumbrado-publico' ||
          product.slug === 'linea-ecologica-insumos-biodegradables' ||
          product.slug === 'linea-contencion-control-erosion'
            ? 'h-[440px] sm:h-[500px] lg:h-[560px] flex items-end pb-12 sm:pb-16 pt-24'
            : 'h-[580px] sm:h-[650px] lg:h-[720px] min-h-[550px] flex items-end pb-16 sm:pb-20 pt-28 sm:pt-36'
        } bg-brand-dark text-white overflow-hidden`}
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            priority
            unoptimized
            quality={100}
            className={`object-center ${
              product.slug === 'linea-contencion-control-erosion' ||
              product.slug === 'paneles-solares-fotovoltaicos' ||
              product.slug === 'kit-solar' ||
              product.slug === 'lamparas-solares-alumbrado-publico' ||
              product.slug === 'linea-ecologica-insumos-biodegradables'
                ? 'object-cover opacity-100 contrast-[1.05]'
                : 'object-cover opacity-60 brightness-90'
            }`}
            sizes="100vw"
          />
          <div
            className={`absolute inset-0 ${
              product.slug === 'paneles-solares-fotovoltaicos' ||
              product.slug === 'kit-solar' ||
              product.slug === 'lamparas-solares-alumbrado-publico' ||
              product.slug === 'linea-ecologica-insumos-biodegradables' ||
              product.slug === 'linea-contencion-control-erosion'
                ? 'bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none'
                : 'bg-gradient-to-t from-brand-dark via-brand-dark/60 to-black/30'
            }`}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation (Omitido en paneles, kits, lamparas, linea-ecologica y contencion) */}
          {product.slug !== 'paneles-solares-fotovoltaicos' &&
            product.slug !== 'kit-solar' &&
            product.slug !== 'lamparas-solares-alumbrado-publico' &&
            product.slug !== 'linea-ecologica-insumos-biodegradables' &&
            product.slug !== 'linea-contencion-control-erosion' && (
              <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 mb-6 font-medium">
                <Link href="/" className="hover:text-brand-emerald transition-colors flex items-center gap-1">
                  <ChevronLeft className="w-4 h-4" />
                  <span>Inicio</span>
                </Link>
                <span>/</span>
                <span className="hover:text-brand-emerald transition-colors">
                  Catálogo de Productos
                </span>
                <span>/</span>
                <span className="text-brand-gold font-semibold truncate max-w-[200px] sm:max-w-none">
                  {product.title}
                </span>
              </nav>
            )}

          <div className="max-w-3xl space-y-5">
            {product.slug !== 'paneles-solares-fotovoltaicos' &&
              product.slug !== 'kit-solar' &&
              product.slug !== 'lamparas-solares-alumbrado-publico' &&
              product.slug !== 'linea-ecologica-insumos-biodegradables' &&
              product.slug !== 'linea-contencion-control-erosion' && (
                <div className="flex flex-wrap gap-2 items-center">
                  <Badge variant="gold" className="text-xs uppercase tracking-wider font-bold">
                    {product.category}
                  </Badge>
                  {product.badge && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-brand-emerald border border-brand-emerald/30">
                      {product.badge}
                    </span>
                  )}
                </div>
              )}

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight drop-shadow-md">
              {product.title}
            </h1>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
              {product.shortDesc}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a href="#contact">
                <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                  <span>Cotizar este Producto</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              {product.slug !== 'paneles-solares-fotovoltaicos' &&
                product.slug !== 'kit-solar' &&
                product.slug !== 'lamparas-solares-alumbrado-publico' &&
                product.slug !== 'linea-ecologica-insumos-biodegradables' &&
                product.slug !== 'linea-contencion-control-erosion' && (
                  <>
                    <a href="tel:+573165321122">
                      <Button
                        variant="outline"
                        size="lg"
                        className="text-white border-white/60 hover:bg-white hover:text-brand-dark font-semibold gap-2"
                      >
                        <PhoneCall className="w-4 h-4 text-brand-gold" />
                        <span>316 5321122</span>
                      </Button>
                    </a>
                    <a href="tel:6019142100">
                      <Button
                        variant="outline"
                        size="lg"
                        className="text-white border-white/60 hover:bg-white hover:text-brand-dark font-semibold gap-2"
                      >
                        <Building className="w-4 h-4 text-brand-gold" />
                        <span>PBX 601 9142100</span>
                      </Button>
                    </a>
                  </>
                )}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* La Tienda Ambiental SOGA para Línea Ecológica */}
      {product.slug === 'linea-ecologica-insumos-biodegradables' && (
        <>
          <InteractiveLineaEcologicaCards />
          <AboutSection isLineaEcologica hideMisionAndVision hideFeaturePillarsOnly hideWorkProcessOnly />
          <KitsSolaresProductModule variant="linea-ecologica" />
          <LineaEcologicaCarouselSection />
        </>
      )}

      {/* Featured 3 Cards for Kits Solares Autónomos e Híbridos */}
      {product.slug === 'kit-solar' && (
        <>
          <InteractiveSolarCards />

          {/* Consultoria Kit Solar Section */}
          <section className="py-20 bg-brand-cream/60 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column: Image Composition */}
                <div className="lg:col-span-6 relative">
                  <div className="relative mx-auto max-w-sm">
                    {/* Top-left floating photo */}
                    <div className="absolute -top-10 -left-6 w-48 sm:w-56 h-24 sm:h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20 group">
                      <Image
                        src="/images/kit-solar-campo.png"
                        alt="Ingenieros en campo inspeccionando paneles solares y vehículo SOGA"
                        fill
                        quality={95}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Main SOGA Equipment Photo with same aspect-[3/4] and border as La Tienda Ambiental */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] w-full border-4 border-white group">
                      <Image
                        src="/images/kit-solar-pallet.png"
                        alt="Kit Solar completo en pallet: paneles, inversor cargador, baterías y cables"
                        fill
                        quality={100}
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Narrative */}
                <div className="lg:col-span-6 space-y-6">
                  {/* SOGA 3D leaf banner */}
                  <div className="relative w-56 sm:w-64 h-24 sm:h-28 rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src="/images/soga-3d-leaf-banner.png"
                      alt="SOGA Soluciones Ambientales"
                      fill
                      priority
                      quality={100}
                      className="object-contain object-left"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">
                      TIENDA SOGA
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark font-display leading-tight">
                      Consultoria Kit Solar
                    </h2>
                  </div>

                  {/* Text Description */}
                  <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                    <p>
                      Convierte la energía del sol en tu mayor aliado: paga menos en tu factura, disfruta de independencia energética y vive con la tranquilidad de tener respaldo en cortes de luz. Diseñado con equipos de alta calidad y fácil instalación. En un mundo donde la responsabilidad ambiental es sinónimo de valor, integrar fuentes renovables es el paso definitivo hacia la sostenibilidad real.
                    </p>
                    <p>
                      En Tienda Soga, facilitamos este cambio a través de nuestros Kits Solares Modulares. Hemos simplificado la complejidad técnica de la energía fotovoltaica en soluciones adaptables y escalables. Nuestro enfoque consultivo asegura que cada kit no sea solo un producto, sino una solución dimensionada a su perfil de consumo real y ubicación geográfica. Le ayudamos a generar energía limpia, segura e inagotable, asegurando que su inversión hoy se traduzca en un legado ambiental positivo para el mañana.
                    </p>
                  </div>

                  {/* Green Quality Box with Leaf Bullets and Stamp */}
                  <div className="rounded-2xl p-5 sm:p-6 border border-emerald-300/60 bg-emerald-50/60 flex flex-col sm:flex-row items-center justify-between gap-6">
                    {/* Bullet List */}
                    <ul className="space-y-2.5 w-full sm:w-auto">
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Productos de calidad</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Paneles de última generación</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Estructuras Certificadas</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Asesoría Normativa</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-800">
                        <span className="text-emerald-600 text-base">🍃</span>
                        <span>Expertos a la medida</span>
                      </li>
                    </ul>

                    {/* Stamp: Calidad de productos */}
                    <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border border-emerald-400 bg-white shadow-sm shrink-0 min-w-[130px]">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500 flex flex-col items-center justify-center text-emerald-700 text-center p-1">
                        <span className="text-[9px] font-black tracking-tighter uppercase leading-tight">QUALITY</span>
                        <div className="flex gap-0.5 text-amber-500 text-[8px]">★★★</div>
                        <span className="text-[7px] font-semibold tracking-tighter uppercase">GUARANTEED</span>
                      </div>
                      <span className="text-xs font-black text-gray-800 text-center mt-2 leading-tight">
                        Calidad de<br />productos
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Featured Twin Cards for Lámparas Solares Alumbrado Público */}
      {product.slug === 'lamparas-solares-alumbrado-publico' && (
        <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Card 1: Consultoría Profesional */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/40 bg-gradient-to-br from-[#0c1f13] via-[#0d2818] to-[#07160d] text-white p-6 sm:p-8 flex flex-col justify-between group hover:border-emerald-500/50 transition-all duration-300">
              {/* Background ambient lighting and solar city lamp image */}
              <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-50 transition-opacity">
                <Image
                  src="/images/lamparas-card-1.png"
                  alt="Luminaria solar alumbrado público inteligente"
                  fill
                  quality={95}
                  className="object-cover object-right-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c1f13] via-[#0c1f13]/85 to-transparent" />
              </div>

              <div className="relative z-10">
                {/* Header with dotted badge and title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-dashed border-emerald-400 p-1 flex items-center justify-center shrink-0 bg-emerald-950/60 shadow-lg">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white leading-tight">
                      Consultoria Profesional
                    </h3>
                    <span className="text-xs text-emerald-300/80 font-medium">
                      Línea Solar Certificada SOGA
                    </span>
                  </div>
                </div>

                {/* Bullets with leaf icon */}
                <ul className="space-y-3.5 mb-8">
                  {[
                    'Respaldo Técnico y Prestigio',
                    'Solidez en cada Vatio',
                    'Fácil instalación',
                    'Energía como Motor de Desarrollo',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-gray-100">
                      <span className="text-emerald-400 text-lg leading-none shrink-0">🍃</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Specs Bar */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-300/90 font-bold">
                <div className="flex items-center gap-1.5">
                  <span>⚡</span>
                  <span>Alta eficiencia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>🌧️</span>
                  <span>100% Energía Limpia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>🌿</span>
                  <span>Ecológico</span>
                </div>
              </div>
            </div>

            {/* Card 2: Respaldo Técnico y Prestigio */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/40 bg-gradient-to-br from-[#0c1f13] via-[#0d2818] to-[#07160d] text-white p-6 sm:p-8 flex flex-col justify-between group hover:border-emerald-500/50 transition-all duration-300">
              {/* Background ambient lighting and architectural lighting lamp image */}
              <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-50 transition-opacity">
                <Image
                  src="/images/lamparas-card-2.png"
                  alt="Respaldo técnico en luminarias solares residenciales y corporativas"
                  fill
                  quality={95}
                  className="object-cover object-right-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c1f13] via-[#0c1f13]/85 to-transparent" />
              </div>

              <div className="relative z-10">
                {/* Header with dotted badge and title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-dashed border-emerald-400 p-1 flex items-center justify-center shrink-0 bg-emerald-950/60 shadow-lg">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white leading-tight">
                      Respaldo Técnico y Prestigio
                    </h3>
                    <span className="text-xs text-emerald-300/80 font-medium">
                      Garantía y Vida Útil Prolongada
                    </span>
                  </div>
                </div>

                {/* Bullets with leaf icon */}
                <ul className="space-y-3.5 mb-8">
                  {[
                    'Asesoría Técnica de Alto Nivel',
                    'Durabilidad extrema',
                    'Máximo Rendimiento Garantizado',
                    'Un diseño elegantes y modernos',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-gray-100">
                      <span className="text-emerald-400 text-lg leading-none shrink-0">🍃</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Specs Bar */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-300/90 font-bold">
                <div className="flex items-center gap-1.5">
                  <span>🛡️</span>
                  <span>Protección IP65 / IP67</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>💡</span>
                  <span>LED Philips / Bridgelux</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>🔋</span>
                  <span>Batería LiFePO4</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Linea Solar / Lámparas Solares Feature Block with Oval Balcony Photo */}
      {product.slug === 'lamparas-solares-alumbrado-publico' && (
        <section className="py-12 sm:py-16 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Oval Balcony Solar Photo */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-72 sm:w-80 md:w-96 aspect-[3/4] rounded-full overflow-hidden shadow-2xl border-4 border-white ring-8 ring-emerald-500/10 group">
                  <Image
                    src="/images/lamparas-balcon-solar.png"
                    alt="Lámparas solares en terraza y balcón residencial"
                    fill
                    quality={95}
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 font-display tracking-tight">
                    Linea Solar
                  </h2>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-emerald-600 font-display">
                      Lámparas Solares
                    </h3>
                    <div className="w-6 h-6 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>

                {/* Feature Bullet Points */}
                <ul className="space-y-3.5 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 text-lg leading-none mt-0.5 shrink-0">🍃</span>
                    <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
                      Funciona de manera autónoma y sostenible,
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 text-lg leading-none mt-0.5 shrink-0">🍃</span>
                    <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
                      Diseños sofisticados y modernos
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 text-lg leading-none mt-0.5 shrink-0">🍃</span>
                    <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
                      Se enciende automáticamente al anochecer y no requiere cableado ni conexión eléctrica a la red
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 text-lg leading-none mt-0.5 shrink-0">🍃</span>
                    <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
                      Proporciona luz constante y brillante, aumentando la seguridad y facilitando la movilidad nocturna.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 text-lg leading-none mt-0.5 shrink-0">🍃</span>
                    <div className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      Proyectos rurales - Fincas - Plazas - Campos deportivos - Parques - Jardines - Patios - Calles - Caminos - Campus universitarios - Seguridad perimetral - Alumbrado público - Iluminación de carreteras - Puentes - Estadios - Aeropuertos- ¡y muchos más!
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Productos creados desde /admin para esta categoría */}
      {product.slug !== 'lamparas-solares-alumbrado-publico' &&
        product.slug !== 'kit-solar' &&
        product.slug !== 'linea-ecologica-insumos-biodegradables' &&
        product.slug !== 'reciclaje-bioingenieria' && (
          <CategoryDbProducts categoryName={product.title} categorySlug={product.slug} />
        )}

      {/* Product Deep-Dive Section */}
      {product.slug !== 'lamparas-solares-alumbrado-publico' && product.slug !== 'kit-solar' && product.slug !== 'linea-ecologica-insumos-biodegradables' && (
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 ${
            product.slug === 'paneles-solares-fotovoltaicos' ||
            product.slug === 'kit-solar' ||
            product.slug === 'lamparas-solares-alumbrado-publico' ||
            product.slug === 'linea-contencion-control-erosion'
              ? 'max-w-4xl mx-auto'
              : 'lg:grid-cols-12'
          } gap-12 items-start`}
        >
          {/* Main Content Area */}
          <div
            className={`${
              product.slug === 'paneles-solares-fotovoltaicos' ||
              product.slug === 'kit-solar' ||
              product.slug === 'lamparas-solares-alumbrado-publico' ||
              product.slug === 'linea-contencion-control-erosion'
                ? 'w-full'
                : 'lg:col-span-8'
            } space-y-10`}
          >
            {/* Detailed Description */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-soft space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark font-display">
                Ficha Técnica y Descripción Detallada
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                {product.fullDesc}
              </p>

              {/* Technical Specifications Table */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-brand-emerald" />
                  <span>Especificaciones Técnicas Certificadas</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex flex-col justify-between"
                    >
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        {spec.label}
                      </span>
                      <span className="text-sm font-bold text-brand-dark mt-1">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Benefits */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald" />
                  <span>Ventajas y Características Destacadas</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-brand-cream/60 border border-brand-100 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-lg bg-brand-emerald/10 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800 leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality & Warranty Box */}
              <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-4">
                <Award className="w-7 h-7 text-amber-700 shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-amber-950 uppercase tracking-wide">
                    Garantía y Despacho Corporativo
                  </h4>
                  <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                    Producto suministrado con ficha técnica de seguridad (FDS/HDS), certificado de garantía oficial y soporte de instalación o asesoría en sitio según requerimiento.
                  </p>
                </div>
              </div>
            </div>

            {/* Servicios que brindamos a nuestros clientes (Kits Solares) */}
            {product.slug === 'kit-solar' && (
              <div className="rounded-3xl p-8 sm:p-12 border border-emerald-900/10 shadow-soft relative overflow-hidden bg-gradient-to-br from-[#eaf6ee] via-[#f2faf5] to-[#e4f3ea]">
                {/* Decorative Subtle Background Accents */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-300/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 text-center space-y-3 mb-10">
                  {/* Category Pill with Icon */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-[11px] font-black uppercase tracking-widest shadow-xs">
                    <span>🌱</span>
                    <span>NUESTROS SERVICIOS</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 font-display tracking-tight">
                    Servicios que brindamos a nuestros clientes
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
                    Acompañamiento técnico integral, ingeniería especializada y soporte postventa garantizado en cada proyecto.
                  </p>
                </div>

                {/* 4 Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
                  {/* Card 1: Kits Solares On-Grid */}
                  <div className="group bg-white rounded-2xl p-6 border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 p-2 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-inner">
                        <Image
                          src="/images/icon-solar-ongrid.png"
                          alt="Kits Solares On-Grid (Interconectados)"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-gray-900 font-display leading-tight group-hover:text-emerald-700 transition-colors">
                      Kits Solares<br />On-Grid<br />(Interconectados)
                    </h4>
                  </div>

                  {/* Card 2: Bombeo Solar */}
                  <div className="group bg-white rounded-2xl p-6 border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 p-2 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-inner">
                        <Image
                          src="/images/icon-solar-bombeo.png"
                          alt="Bombeo Solar Fotovoltaico para Agroindustria"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-gray-900 font-display leading-tight group-hover:text-emerald-700 transition-colors">
                      Bombeo Solar<br />Fotovoltaico para<br />Agroindustria
                    </h4>
                  </div>

                  {/* Card 3: Instalación Certificada */}
                  <div className="group bg-white rounded-2xl p-6 border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 p-2 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-inner">
                        <Image
                          src="/images/icon-solar-instalacion.png"
                          alt="Instalación Certificada y Commissioning"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-gray-900 font-display leading-tight group-hover:text-emerald-700 transition-colors">
                      Instalación<br />Certificada y<br />&ldquo;Commissioning&rdquo;
                    </h4>
                  </div>

                  {/* Card 4: Mantenimiento Preventivo */}
                  <div className="group bg-white rounded-2xl p-6 border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 p-2 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-inner">
                        <Image
                          src="/images/icon-solar-mantenimiento.png"
                          alt="Mantenimiento Preventivo y Limpieza de Módulos"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-gray-900 font-display leading-tight group-hover:text-emerald-700 transition-colors">
                      Mantenimiento<br />Preventivo y<br />Limpieza de Módulos
                    </h4>
                  </div>
                </div>
              </div>
            )}

            {/* Beneficios de la Empresa: Ingeniería experta para una transición energética real */}
            {product.slug === 'kit-solar' && (
              <div className="rounded-3xl bg-white border border-gray-100 shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Column: Narrative and Trust Badges */}
                  <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      {/* Top Pill / Badge */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-600 text-lg">🌱</span>
                          <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                            BENEFICIOS DE LA EMPRESA
                          </span>
                        </div>
                        <div className="w-5 h-5 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-4xl font-black text-gray-900 font-display tracking-tight leading-tight">
                        &ldquo;Ingeniería experta para una transición energética real.&rdquo;
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                        Convierte la energía del sol en tu mayor aliado: paga menos en tu factura, disfruta de independencia energética y vive con la tranquilidad de tener respaldo en cortes de luz. Diseñado con equipos de alta calidad y fácil instalación.
                      </p>
                    </div>

                    {/* Trust Rating Bar */}
                    <div className="rounded-xl px-4 py-3 bg-emerald-50/70 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm font-bold text-gray-800">
                        Desde 2006 dando lo mejor a nuestros clientes
                      </span>
                      <div className="flex items-center gap-1 text-emerald-600 text-sm">
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                      </div>
                    </div>

                    {/* 2 Key Value Indicators */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <h5 className="text-xs sm:text-sm font-black text-gray-900 leading-tight">
                            Totalmente asegurada
                          </h5>
                          <p className="text-[11px] text-gray-500">Pólizas y respaldo total</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                          <Award className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <h5 className="text-xs sm:text-sm font-black text-gray-900 leading-tight">
                            Resultados de calidad
                          </h5>
                          <p className="text-[11px] text-gray-500">Garantía certificada</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Original Composition Image */}
                  <div className="lg:col-span-5 relative min-h-[420px] sm:min-h-[500px] overflow-hidden group bg-gray-50 flex items-center justify-center">
                    <Image
                      src="/images/beneficios-panel-derecho.png"
                      alt="¿Qué más ofrecemos? Asesoría profesional y técnicos en campo SOGA"
                      fill
                      quality={100}
                      priority
                      className="object-cover object-left sm:object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Franja Verde de Estadísticas y Métricas Clave */}
            {product.slug === 'kit-solar' && (
              <div className="rounded-3xl overflow-hidden shadow-xl border border-emerald-600 bg-[#1da93e] relative text-white py-6 sm:py-8 px-6 sm:px-10">
                {/* Background Texture with foliage / leaves silhouette */}
                <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
                  <Image
                    src="/images/stats-green-strip.png"
                    alt="Fondo verde ecológico"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
                  {/* Stat 1: 20K Proyectos Completos */}
                  <div className="flex items-center justify-between gap-3 group">
                    <div className="space-y-0.5">
                      <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-none">
                        20K
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-emerald-100 leading-tight">
                        Proyectos Completos
                      </div>
                    </div>
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 group-hover:scale-110 transition-transform">
                      <Image
                        src="/images/stat-icon-proyectos.png"
                        alt="Icono Proyectos Completos"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Stat 2: 8+ Miembros del equipo */}
                  <div className="flex items-center justify-between gap-3 group">
                    <div className="space-y-0.5">
                      <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-none">
                        8+
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-emerald-100 leading-tight">
                        Miembros del equipo
                      </div>
                    </div>
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 group-hover:scale-110 transition-transform">
                      <Image
                        src="/images/stat-icon-equipo.png"
                        alt="Icono Miembros del equipo"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Stat 3: 5+ Awards Winning */}
                  <div className="flex items-center justify-between gap-3 group">
                    <div className="space-y-0.5">
                      <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-none">
                        5+
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-emerald-100 leading-tight">
                        Awards Winning
                      </div>
                    </div>
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 group-hover:scale-110 transition-transform">
                      <Image
                        src="/images/stat-icon-premios.png"
                        alt="Icono Awards Winning"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Stat 4: 20+ Satisfacion Clientes */}
                  <div className="flex items-center justify-between gap-3 group">
                    <div className="space-y-0.5">
                      <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-none">
                        20+
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-emerald-100 leading-tight">
                        Satisfacion Clientes
                      </div>
                    </div>
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 group-hover:scale-110 transition-transform">
                      <Image
                        src="/images/stat-icon-clientes.png"
                        alt="Icono Satisfacion Clientes"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Other Products in Catalog */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-brand-dark font-display">
                Otros Productos Disponibles en Catálogo
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedProducts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/productos/${rel.slug}`}
                    className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-emerald/50 transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-36 w-full overflow-hidden">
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
                        <span>Ver producto</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mascota Oficial SOGA - Sección Interactiva */}
            <div className="rounded-3xl p-8 sm:p-12 border border-emerald-500/20 bg-gradient-to-br from-white via-emerald-50/40 to-white shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden group">
              {/* Subtle Ambient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-400/20 transition-all duration-700" />

              <div className="relative z-10 flex flex-col items-center space-y-5">
                {/* Mascota Image with Floating Interactive Hover */}
                <div className="relative w-64 sm:w-80 aspect-[350/240] transition-all duration-500 ease-out transform group-hover:scale-105 group-hover:-translate-y-2 cursor-pointer filter drop-shadow-xl hover:drop-shadow-2xl">
                  <Image
                    src="/images/mascota-soga-transparente.png"
                    alt="Mascota Oficial de SOGA Soluciones Ambientales con Casco y Chaleco de Seguridad"
                    fill
                    quality={100}
                    priority
                    className="object-contain"
                  />
                </div>

                <div className="space-y-1.5 max-w-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black uppercase tracking-widest">
                    <span>🌱</span>
                    <span>IDENTIDAD AMBIENTAL SOGA</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black text-gray-900 font-display tracking-tight">
                    Seguridad, Compromiso y Energía Limpia
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium">
                    Acompañando a las empresas colombianas en cada paso de su transición energética con respaldo técnico certificado y calidad garantizada.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Info & Quick Quote */}
          {product.slug !== 'paneles-solares-fotovoltaicos' &&
            product.slug !== 'kit-solar' &&
            product.slug !== 'lamparas-solares-alumbrado-publico' &&
            product.slug !== 'linea-contencion-control-erosion' && (
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Quick Summary Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-soft space-y-5">
                <h3 className="text-lg font-bold text-brand-dark font-display border-b border-gray-100 pb-3">
                  Resumen de Cotización
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block tracking-wider">
                      Precio de Referencia
                    </span>
                    <span className="text-2xl font-black text-brand-forest">
                      Desde {formatCurrency(product.basePrice)}
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      (Precios especiales por volumen para empresas y distribuidores)
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-forest flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-400 block font-semibold">
                        Disponibilidad y Entrega
                      </span>
                      <span className="text-gray-700 font-bold">
                        {product.deliveryTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-forest flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-400 block font-semibold">
                        Garantía Técnica
                      </span>
                      <span className="text-gray-700 font-bold">
                        Garantía directa de fabricante
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <a href="#contact" className="block w-full">
                    <Button variant="gold" size="lg" className="w-full font-bold shadow-md">
                      Solicitar Cotización de Producto
                    </Button>
                  </a>
                  <a
                    href={`https://wa.me/573165321122?text=Hola,%20solicito%20cotizaci%C3%B3n%20del%20producto:%20${encodeURIComponent(product.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button variant="outline" size="lg" className="w-full font-semibold border-gray-300">
                      Preguntar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Direct Contact Box */}
              <div className="bg-gradient-to-br from-brand-forest to-brand-dark rounded-3xl p-6 sm:p-8 text-white space-y-4 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold font-display">
                  Ventas y Despacho Corporativo
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Contacta directamente a nuestra línea de atención para confirmar fichas técnicas, existencias y pedidos institucionales.
                </p>
                <div className="pt-2 space-y-2 text-sm font-semibold">
                  <p className="flex items-center gap-2">
                    <span className="text-brand-gold">Cel / WhatsApp:</span>
                    <a href="tel:+573165321122" className="hover:underline text-white">
                      316 5321122
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-brand-gold">PBX Bogotá:</span>
                    <a href="tel:6019142100" className="hover:underline text-white">
                      601 9142100
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-brand-gold">Correo:</span>
                    <a href="mailto:Ventas@electromanfer.com" className="hover:underline text-white truncate">
                      Ventas@electromanfer.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* Módulo E-commerce Interactivo de Producto */}
      {product.slug === 'kit-solar' && (
        <>
          <KitsSolaresProductModule variant="kits-solares" />
          <KitsSolaresCarouselSection />
        </>
      )}
      {product.slug === 'lamparas-solares-alumbrado-publico' && (
        <>
          <KitsSolaresProductModule variant="lamparas-solares" />
          <LamparasSolaresCarouselSection />
          <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center text-center bg-gradient-to-b from-emerald-50/70 to-white rounded-3xl p-8 sm:p-10 border border-emerald-100/80 shadow-sm relative overflow-hidden">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-white shadow-lg border-4 border-emerald-100 p-4 overflow-hidden flex items-center justify-center">
                <Image
                  src="/images/soga-mascota-solar.png"
                  alt="Mascota SOGA Energía Limpia"
                  fill
                  unoptimized
                  className="object-contain p-3 mix-blend-multiply"
                />
              </div>
              <div className="mt-6 space-y-2 max-w-md">
                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase tracking-widest">
                  🌱 Identidad Ambiental SOGA
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">
                  Seguridad, Compromiso y Energía Limpia
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">
                  Acompañando a las empresas colombianas en cada paso de su transición energética con respaldo técnico certificado y calidad garantizada.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Bloques dinámicos Asesoría TIENDA SOGA configurados desde Supabase */}
      <DynamicAsesoriaBlocks />
      <DynamicNuestrosServicios />
      <DynamicCasosExito />
      <DynamicCtaBanners />
      <DynamicWorkProcess />

      {/* Embedded Contact Section */}
      <ContactSection />
    </main>
  );
}
