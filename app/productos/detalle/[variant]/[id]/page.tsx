import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import {
  SOLAR_VARIANT_DATA,
  SolarModuleVariant,
} from '@/lib/data/solar-catalog-data';
import { SolarProductDetailView } from '@/components/sections/kits-solares-product-module';
import { ContactSection } from '@/components/sections/contact-section';

interface Props {
  params: {
    variant: string;
    id: string;
  };
}

export async function generateStaticParams() {
  const params: { variant: string; id: string }[] = [];
  (Object.keys(SOLAR_VARIANT_DATA) as SolarModuleVariant[]).forEach((variant) => {
    SOLAR_VARIANT_DATA[variant].configs.forEach((cfg) => {
      params.push({ variant, id: cfg.id });
    });
  });
  return params;
}

export default function SolarProductDetailPage({ params }: Props) {
  const variant = params.variant as SolarModuleVariant;
  const variantData = SOLAR_VARIANT_DATA[variant];

  if (!variantData) {
    notFound();
  }

  const backHref =
    variant === 'kits-solares'
      ? '/productos/kit-solar#catalogo-especializado'
      : variant === 'lamparas-solares'
      ? '/productos/lamparas-solares-alumbrado-publico#catalogo-especializado'
      : variant === 'reciclaje-bioingenieria'
      ? '/servicios/reciclaje-bioingenieria#catalogo-especializado'
      : variant === 'linea-ecologica'
      ? '/productos/linea-ecologica-insumos-biodegradables#catalogo-especializado'
      : variant === 'estibas-antiderrame'
      ? '/servicios/estibas-antiderrame#catalogo-especializado'
      : variant === 'barreras-de-contencion'
      ? '/servicios/barreras-de-contencion#catalogo-especializado'
      : variant === 'geomembranas'
      ? '/servicios/geomembranas#catalogo-especializado'
      : variant === 'general'
      ? '/Producto'
      : '/servicios/energia-solar-paneles-kits#catalogo-especializado';

  return (
    <main className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Volver a {variantData.catalogTitle}</span>
        </Link>
      </div>

      <SolarProductDetailView variant={variant} configId={params.id} />

      <ContactSection />
    </main>
  );
}
