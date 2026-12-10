import type { Metadata } from 'next';
import './globals.css';
import { TopBar } from '@/components/layout/topbar';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://gardon.com.co'),
  title: 'GARDON | Paisajismo de Alto Nivel, Riego Inteligente & Eco-Diseño',
  description:
    'Líderes en diseño 3D, construcción y mantenimiento integral de jardines residenciales y corporativos en Colombia. Sistemas de riego automatizado, techos verdes y arboricultura con garantía botánica.',
  keywords: [
    'paisajismo Colombia',
    'diseño de jardines Bogotá',
    'mantenimiento de césped Medellín',
    'riego automatizado inteligente',
    'techos verdes muros vivos',
    'jardinería corporativa',
    'remodelación de exteriores',
    'Gardon landscaping',
  ],
  authors: [{ name: 'GARDON Landscaping & Eco-Design S.A.S.' }],
  creator: 'GARDON S.A.S.',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://gardon.com.co',
    siteName: 'GARDON Landscape',
    title: 'GARDON | Paisajismo de Alto Nivel & Eco-Diseño',
    description:
      'Transformamos espacios exteriores en santuarios naturales sostenibles. Renders 3D fotorrealistas y garantía botánica de 12 meses.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'GARDON Paisajismo y Diseño de Jardines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GARDON | Paisajismo de Alto Nivel & Eco-Diseño',
    description: 'Transformamos espacios exteriores en santuarios naturales sostenibles.',
    images: ['https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Schema.org LocalBusiness JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'GARDON Landscaping & Eco-Design S.A.S.',
    image: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
    '@id': 'https://gardon.com.co',
    url: 'https://gardon.com.co',
    telephone: '+573108901234',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Cra. 7 # 116-50, Usaquén',
      addressLocality: 'Bogotá',
      addressRegion: 'Cundinamarca',
      postalCode: '110111',
      addressCountry: 'CO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 4.6974,
      longitude: -74.0321,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '14:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/gardonlandscape',
      'https://www.instagram.com/gardonlandscape',
      'https://www.linkedin.com/company/gardonlandscape',
    ],
  };

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <TopBar />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
