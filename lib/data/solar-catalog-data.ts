export type SolarModuleVariant =
  | 'kits-solares'
  | 'paneles-solares'
  | 'lamparas-solares'
  | 'reciclaje-bioingenieria'
  | 'linea-ecologica'
  | 'estibas-antiderrame'
  | 'barreras-de-contencion'
  | 'geomembranas'
  | 'general';

export interface GalleryImg {
  id: number;
  src: string;
  alt: string;
}

export interface ProductConfig {
  id: string;
  label: string;
  price: string;
  badge: string;
  uso: string;
  sistema: string;
  almacenamiento: string;
  image?: string;
  gallery?: GalleryImg[];
  specs?: { label: string; value: string }[];
  fichaTecnicaUrl?: string;
  fichaTecnicaLabel?: string;
}

export interface VariantData {
  catalogTitle: string;
  sku: string;
  mainTitle: string;
  whatsappMsg: string;
  summaryTitle: string;
  summaryText: string;
  gallery: GalleryImg[];
  configs: ProductConfig[];
  specs: { label: string; value: string }[];
}

export const SOLAR_VARIANT_DATA: Record<SolarModuleVariant, VariantData> = {
  'kits-solares': {
    catalogTitle: 'Kits Solares',
    sku: 'SOGA-KIT-HIB-5KW',
    mainTitle: 'Kit Solar Autónomo e Híbrido SOGA (Paneles + Inversor + Batería LiFePO4)',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20el%20Kit%20Solar%20Autónomo%20e%20Híbrido',
    summaryTitle: 'Kits Solares Autónomos e Híbridos SOGA',
    summaryText:
      'están diseñados para brindar independencia energética y respaldo continuo ante cortes de red en viviendas, fincas, sedes campestres, comercios y operaciones industriales. Integran paneles monocristalinos de alta eficiencia, inversor cargador MPPT y banco de baterías LiFePO4 listos para operar de forma segura y confiable.',
    gallery: [
      { id: 1, src: '/images/linea-solar-carrusel-2.png', alt: 'Kit Solar Autónomo e Híbrido SOGA' },
      { id: 2, src: '/images/paneles-kits-carrusel-1.png', alt: 'Ingeniería y Asesoría Solar SOGA' },
      { id: 3, src: '/images/paneles-kits-carrusel-3.png', alt: 'Instalación de Paneles Solares en Cubierta' },
      { id: 4, src: '/images/paneles-kits-carrusel-6.png', alt: 'Kits Solares en Zonas Rurales y Fincas' },
    ],
    configs: [
      {
        id: '1kw',
        label: 'KIT SOLAR 1KW',
        price: 'Cotizar',
        badge: 'Más Vendido',
        uso: 'Zonas aisladas o acceso limitado a red: 4 bombillos (6h), 1 computador (6h), 1 licuadora (10 min), 1 nevera (24h) y 4 celulares (2h)',
        sistema: 'Planta solar autónoma MPPT 30A | Inversor onda pura 1000W - 12V | 1 panel bifacial 580W',
        almacenamiento: '1 batería solar de gel 12V 200Ah (2400 Wh) | Gabinete ensamblado listo para conectar',
        image: '/images/kit-solar-1kw/kit-1kw-1.png',
        fichaTecnicaUrl: '/docs/ficha-tecnica-kit-solar-1kw.pdf',
        fichaTecnicaLabel: 'Descargar Ficha Técnica PDF (KIT SOLAR 1KW)',
      },
      {
        id: '3kw',
        label: 'Kit 3 kW (Hogar / Finca)',
        price: '$ 9.800.000',
        badge: 'Hogar',
        uso: 'Viviendas, fincas y respaldo básico',
        sistema: 'Híbrido / Autónomo MPPT',
        almacenamiento: 'Batería Litio LiFePO4 51.2V',
      },
      {
        id: '10kw',
        label: 'Kit 10 kW (Industrial)',
        price: '$ 26.900.000',
        badge: 'Industrial',
        uso: 'Plantas industriales, bodegas y operación continua',
        sistema: 'Híbrido / Autónomo MPPT',
        almacenamiento: 'Banco Modular LiFePO4',
      },
    ],
    specs: [
      { label: 'Potencia del Sistema', value: 'Modular: 3 kW / 5 kW / 10 kW (Escalable)' },
      { label: 'Tipo de Inversor', value: 'Híbrido Onda Pura con Controlador MPPT Integrado' },
      { label: 'Banco de Baterías', value: 'Litio LiFePO4 51.2V 100Ah (5.12 kWh por módulo)' },
      { label: 'Paneles Solares', value: 'Monocristalinos Tier-1 de 550W / 585W' },
      { label: 'Conectividad y Monitoreo', value: 'App Móvil Wi-Fi / Pantalla LCD integrada' },
    ],
  },
  'paneles-solares': {
    catalogTitle: 'Paneles Solares',
    sku: 'SOGA-PV-MONO-585W',
    mainTitle: 'Paneles Solares Fotovoltaicos Monocristalinos Tier-1 SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Paneles%20Solares%20Fotovoltaicos',
    summaryTitle: 'Paneles Solares Fotovoltaicos SOGA',
    summaryText:
      'ofrecen máxima captación de radiación solar y alta eficiencia de conversión para proyectos residenciales, comerciales e industriales. Fabricados con tecnología monocristalina PERC / N-Type, garantizan durabilidad extrema y retorno de inversión acelerado bajo normativa RETIE.',
    gallery: [
      { id: 1, src: '/images/linea-solar-carrusel-1.png', alt: 'Paneles Solares Fotovoltaicos SOGA' },
      { id: 2, src: '/images/paneles-kits-carrusel-1.png', alt: 'Asesoría en Energía Solar SOGA' },
      { id: 3, src: '/images/paneles-kits-carrusel-3.png', alt: 'Montaje de Paneles Solares en Cubierta' },
      { id: 4, src: '/images/paneles-kits-carrusel-2.png', alt: 'Inspección Técnica Fotovoltaica' },
    ],
    configs: [
      {
        id: '450w',
        label: 'Panel 450W Monocristalino',
        price: '$ 580.000',
        badge: 'Residencial',
        uso: 'Cubiertas residenciales y proyectos compactos',
        sistema: 'Monocristalino PERC',
        almacenamiento: 'Compatible On-Grid / Off-Grid',
      },
      {
        id: '550w',
        label: 'Panel 550W Tier-1 Alta Eficiencia',
        price: '$ 690.000',
        badge: 'Más Vendido',
        uso: 'Empresas, fincas y sistemas comerciales',
        sistema: 'Monocristalino Half-Cell',
        almacenamiento: 'Compatible On-Grid / Off-Grid',
      },
      {
        id: '585w',
        label: 'Panel 585W Bifacial Industrial',
        price: '$ 760.000',
        badge: 'Industrial',
        uso: 'Plantas solares, bodegas y grandes superficies',
        sistema: 'Monocristalino N-Type Bifacial',
        almacenamiento: 'Alta generación por m²',
      },
    ],
    specs: [
      { label: 'Potencia Nominal', value: '450W / 550W / 585W (Según configuración)' },
      { label: 'Tecnología de Celda', value: 'Monocristalina Half-Cell PERC / N-Type' },
      { label: 'Eficiencia del Módulo', value: '21.3% a 22.6%' },
      { label: 'Protección Ambiental', value: 'Caja de conexiones IP68, vidrio templado antirreflejo' },
      { label: 'Garantía de Generación', value: '25 años de rendimiento lineal certificado' },
    ],
  },
  'lamparas-solares': {
    catalogTitle: 'Lámparas Solares',
    sku: 'SOGA-LUM-LED-150W',
    mainTitle: 'Lámparas y Luminarias Solares LED para Alumbrado Público e Industrial',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Lámparas%20y%20Luminarias%20Solares',
    summaryTitle: 'Lámparas y Luminarias Solares SOGA',
    summaryText:
      'brindan iluminación autónoma de alta potencia para vías, parques, conjuntos residenciales, bodegas, perímetros industriales y zonas rurales sin depender de la red eléctrica. Incorporan panel solar integrado, batería LiFePO4 de larga duración y sensor inteligente crepuscular y de movimiento.',
    gallery: [
      { id: 1, src: '/images/lampara-solar-1.jpg', alt: 'Lámpara Solar LED Compacta SOGA' },
      { id: 2, src: '/images/lampara-solar-2.png', alt: 'Luminaria Solar LED Doble Fila SOGA' },
      { id: 3, src: '/images/lampara-esl-96.jpg', alt: 'Lámpara Solar LED ESL-96 SOGA' },
      { id: 4, src: '/images/lampara-esl-37.png', alt: 'Lámpara Solar LED ESL-37 SOGA' },
      { id: 5, src: '/images/lampara-esl-37-2.jpg', alt: 'Lámpara Solar LED ESL-37 Vista Compacta SOGA' },
      { id: 6, src: '/images/reflector-solar-portatil.jpg', alt: 'Reflector Solar Portátil 50W IP65 SOGA' },
      { id: 7, src: '/images/lampara-solar-300w.png', alt: '300W Lámpara Solar Exterior SOGA' },
    ],
    configs: [
      {
        id: '60w',
        label: 'LAMP SOLAR ESL 06M',
        price: '$ 490.000',
        badge: 'Parques',
        uso: 'Senderos peatonales, parques y zonas comunes',
        sistema: 'All-in-One LED + Panel Solar',
        almacenamiento: 'Batería LiFePO4 Integrada (12h+)',
      },
      {
        id: 'esl-96',
        label: 'LAMPARA ESL-96',
        price: 'Cotizar',
        badge: 'Alumbrado Público',
        uso: 'Vías, parques, parqueaderos, conjuntos residenciales y perímetros',
        sistema: 'All-in-One LED de Alta Eficiencia + Panel Solar Integrado',
        almacenamiento: 'Batería LiFePO4 Integrada de Ciclo Profundo',
        image: '/images/lampara-esl-96.jpg',
      },
      {
        id: 'esl-37',
        label: 'LAMPARA ESL-37',
        price: 'Cotizar',
        badge: 'Alumbrado Público',
        uso: 'Vías, parques, senderos, parqueaderos y zonas rurales',
        sistema: 'All-in-One LED Multióptica + Panel Solar Integrado',
        almacenamiento: 'Batería LiFePO4 Integrada de Ciclo Profundo',
        image: '/images/lampara-esl-37.png',
      },
      {
        id: 'reflector-solar-portatil',
        label: 'REFLECTOR SOLAR PORTÁTIL',
        price: 'Cotizar',
        badge: 'Portátil / Emergencias',
        uso: 'Emergencias, camping, mantenimiento y trabajo en campo (4 modos de luz + luz de emergencia roja)',
        sistema: 'Reflector LED 50W IP65 + Panel solar integrado 6V - 8W',
        almacenamiento: 'Autonomía de 10 horas continuas de uso',
        image: '/images/reflector-solar-portatil.jpg',
      },
      {
        id: 'lampara-300w',
        label: '300W LÁMPARA SOLAR EXTERIOR',
        price: 'Cotizar',
        badge: '300W Alta Potencia',
        uso: 'Exteriores, vías amplias, parqueaderos, bodegas, fincas y perímetros',
        sistema: 'All-in-One LED 300W Multimódulo + Panel Solar Integrado + Sensor',
        almacenamiento: 'Batería LiFePO4 Integrada de Alta Capacidad',
        image: '/images/lampara-solar-300w.png',
      },
      {
        id: '100w',
        label: 'Luminaria Solar 100W (Vías / Conjuntos)',
        price: '$ 720.000',
        badge: 'Más Vendido',
        uso: 'Vías internas, parqueaderos y conjuntos',
        sistema: 'All-in-One LED + Sensor Radar',
        almacenamiento: 'Batería LiFePO4 Integrada (14h+)',
      },
      {
        id: '150w',
        label: 'Luminaria Solar 150W (Alumbrado Público)',
        price: '$ 980.000',
        badge: 'Industrial',
        uso: 'Vías principales, perímetros industriales y fincas',
        sistema: 'Alta Potencia IP66 + Control Remoto',
        almacenamiento: 'Batería LiFePO4 de Alta Capacidad',
      },
    ],
    specs: [
      { label: 'Potencia LED', value: '60W / 100W / 150W (Chips SMD de alto brillo)' },
      { label: 'Autonomía Nocturna', value: '12 a 16 horas continuas (2-3 días nublados)' },
      { label: 'Batería Integrada', value: 'Litio LiFePO4 de ciclo profundo' },
      { label: 'Grado de Protección', value: 'IP66 resistente a lluvia, polvo y corrosión' },
      { label: 'Encendido Automático', value: 'Sensor crepuscular + radar de movimiento' },
    ],
  },
  'reciclaje-bioingenieria': {
    catalogTitle: 'Reciclaje & Bioingeniería',
    sku: 'SOGA-REC-BIO-01',
    mainTitle: 'Soluciones de Reciclaje, Puntos Ecológicos y Contenedores SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20productos%20de%20Reciclaje%20y%20Bioingeniería',
    summaryTitle: 'Reciclaje & Bioingeniería SOGA',
    summaryText:
      'integran productos y servicios orientados a fortalecer la cultura del reciclaje, reducir el impacto ambiental y fomentar prácticas responsables en empresas, industrias, instituciones y comunidades.',
    gallery: [
      { id: 1, src: '/images/reciclaje-prod-1.jpg', alt: 'Estación Ecológica 3 Puestos con Ruedas en Acero Inoxidable SOGA' },
      { id: 2, src: '/images/reciclaje-prod-2.jpg', alt: 'Punto Ecológico Doble en Acero Inoxidable SOGA' },
      { id: 3, src: '/images/reciclaje-prod-3.jpg', alt: 'Punto Ecológico Triple Perforado en Acero Inoxidable SOGA' },
    ],
    configs: [
      {
        id: 'canecas-inoxidables',
        label: 'Canecas en Acero Inoxidable',
        price: 'Cotizar',
        badge: 'Alta Durabilidad',
        uso: 'Oficinas, empresas, clínicas, hoteles y centros comerciales',
        sistema: 'Acero inoxidable anticorrosivo con tapas por color',
        almacenamiento: 'Módulos individuales, dobles, triples y cuádruples',
      },
      {
        id: 'contenedores-hdpe',
        label: 'Canecas Plásticas y Contenedores HDPE',
        price: 'Cotizar',
        badge: 'Múltiples Capacidades',
        uso: 'Áreas operativas, conjuntos residenciales e industrias',
        sistema: 'Polietileno de alta densidad (HDPE) con protección UV',
        almacenamiento: '120 L, 240 L, 360 L, 660 L y 1100 L con ruedas',
      },
      {
        id: 'puntos-ecologicos',
        label: 'Puntos Ecológicos y Estaciones de Reciclaje',
        price: 'Cotizar',
        badge: 'Resolución 2184',
        uso: 'Espacios públicos, instituciones educativas y campus',
        sistema: 'Estaciones modulares con señalización normativa',
        almacenamiento: 'Código de colores blanco, negro y verde',
      },
    ],
    specs: [
      { label: 'Normativa', value: 'Resolución 2184 de 2019 (Código de colores nacional)' },
      { label: 'Materiales', value: 'Acero inoxidable AISI 304 / 430 y Polietileno HDPE con filtro UV' },
      { label: 'Configuraciones', value: 'Puntos ecológicos de 2, 3 y 4 puestos, y contenedores con ruedas' },
      { label: 'Señalización', value: 'Rótulos, pictogramas y personalización con identidad SOGA' },
      { label: 'Aplicaciones', value: 'Empresas, industrias, instituciones, centros comerciales y zonas comunes' },
    ],
  },
  'linea-ecologica': {
    catalogTitle: 'Línea Ecológica',
    sku: 'SOGA-ECO-BIO',
    mainTitle: 'Línea Ecológica e Insumos Biodegradables',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Línea%20Ecológica',
    summaryTitle: 'Línea Ecológica SOGA',
    summaryText:
      'reúne soluciones de separación en la fuente, canecas en acero inoxidable, contenedores HDPE y puntos ecológicos certificados bajo Resolución 2184.',
    gallery: [
      { id: 1, src: '/images/reciclaje-prod-1.jpg', alt: 'Canecas en Acero Inoxidable SOGA' },
      { id: 2, src: '/images/reciclaje-prod-2.jpg', alt: 'Canecas Plásticas y Contenedores HDPE SOGA' },
      { id: 3, src: '/images/reciclaje-prod-3.jpg', alt: 'Puntos Ecológicos y Estaciones de Reciclaje SOGA' },
    ],
    configs: [
      {
        id: 'canecas-acero-inoxidable',
        label: 'Canecas en Acero Inoxidable',
        price: 'Cotizar',
        badge: 'Alta Durabilidad',
        uso: 'Oficinas, empresas, clínicas, hoteles y centros comerciales',
        sistema: 'Acero inoxidable anticorrosivo con tapas por color',
        almacenamiento: 'Módulos individuales, dobles, triples y cuádruples',
        image: '/images/reciclaje-prod-1.jpg',
        gallery: [{ id: 1, src: '/images/reciclaje-prod-1.jpg', alt: 'Canecas en Acero Inoxidable' }],
      },
      {
        id: 'canecas-plasticas-hdpe',
        label: 'Canecas Plásticas y Contenedores HDPE',
        price: 'Cotizar',
        badge: 'Múltiples Capacidades',
        uso: 'Áreas operativas, conjuntos residenciales e industrias',
        sistema: 'Polietileno de alta densidad (HDPE) con protección UV',
        almacenamiento: '120 L, 240 L, 360 L, 660 L y 1100 L con ruedas',
        image: '/images/reciclaje-prod-2.jpg',
        gallery: [{ id: 1, src: '/images/reciclaje-prod-2.jpg', alt: 'Canecas Plásticas y Contenedores HDPE' }],
      },
      {
        id: 'puntos-ecologicos',
        label: 'Puntos Ecológicos y Estaciones de Reciclaje',
        price: 'Cotizar',
        badge: 'Resolución 2184',
        uso: 'Espacios públicos, instituciones educativas y campus',
        sistema: 'Estaciones modulares con señalización normativa',
        almacenamiento: 'Código de colores blanco, negro y verde',
        image: '/images/reciclaje-prod-3.jpg',
        gallery: [{ id: 1, src: '/images/reciclaje-prod-3.jpg', alt: 'Puntos Ecológicos y Estaciones de Reciclaje' }],
      },
    ],
    specs: [
      { label: 'Normativa', value: 'Resolución 2184 de 2019 (Código de colores nacional)' },
      { label: 'Materiales', value: 'Acero inoxidable AISI 304 / 430 y Polietileno HDPE con filtro UV' },
      { label: 'Aplicaciones', value: 'Empresas, industrias, instituciones, centros comerciales y zonas comunes' },
    ],
  },
  'estibas-antiderrame': {
    catalogTitle: 'Estibas Antiderrame',
    sku: 'SOGA-EST-ANT',
    mainTitle: 'Estibas y Plataformas Antiderrame SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Estibas%20Antiderrame',
    summaryTitle: 'Estibas Antiderrame SOGA',
    summaryText:
      'están diseñadas para el almacenamiento seguro de tambores, canecas y sustancias químicas o hidrocarburos, cumpliendo normativas EPA y Decreto 1076.',
    gallery: [{ id: 1, src: '/images/estibas-antiderrame-banner.png', alt: 'Estibas Antiderrame SOGA' }],
    configs: [],
    specs: [
      { label: 'Normativa', value: 'EPA 40 CFR 264.175 / Decreto 1076 de 2015' },
      { label: 'Material', value: 'Polietileno de alta densidad (HDPE) resistente a químicos y rayos UV' },
    ],
  },
  'barreras-de-contencion': {
    catalogTitle: 'Barreras de Contención',
    sku: 'SOGA-BAR-CONT',
    mainTitle: 'Barreras de Contención de Derrames SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Barreras%20de%20Contención',
    summaryTitle: 'Barreras de Contención SOGA',
    summaryText:
      'ofrecen control inmediato de derrames en cuerpos de agua, suelos y áreas industriales.',
    gallery: [{ id: 1, src: '/images/barreras-contencion-banner.png', alt: 'Barreras de Contención SOGA' }],
    configs: [],
    specs: [
      { label: 'Aplicaciones', value: 'Ríos, lagos, puertos, plantas industriales y zonas de carga' },
      { label: 'Normativa', value: 'Decreto 1076 / Decreto 321 (Planes de Contingencia PEC)' },
    ],
  },
  'geomembranas': {
    catalogTitle: 'Geomembranas',
    sku: 'SOGA-GEO-HDPE',
    mainTitle: 'Geomembranas HDPE y Geosintéticos SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Geomembranas',
    summaryTitle: 'Geomembranas SOGA',
    summaryText:
      'brindan impermeabilización de alta resistencia para reservorios, lagunas de oxidación y diques de contención.',
    gallery: [{ id: 1, src: '/images/geomembranas-banner.png', alt: 'Geomembranas SOGA' }],
    configs: [],
    specs: [
      { label: 'Material', value: 'Polietileno de Alta Densidad (HDPE) / LLDPE con protección UV' },
      { label: 'Aplicaciones', value: 'Reservorios, PTAR, diques de contención y minería' },
    ],
  },
  'general': {
    catalogTitle: 'Catálogo de Productos',
    sku: 'SOGA-CAT',
    mainTitle: 'Producto Especializado TIENDA SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20y%20cotización%20de%20este%20producto',
    summaryTitle: 'Soluciones TIENDA SOGA',
    summaryText: 'cuentan con respaldo técnico certificado, garantía oficial y cobertura nacional.',
    gallery: [{ id: 1, src: '/images/logo.jpg', alt: 'TIENDA SOGA' }],
    configs: [],
    specs: [],
  },
};
