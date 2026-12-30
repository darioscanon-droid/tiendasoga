'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  Truck,
  Wrench,
  CheckCircle2,
  Maximize2,
  X,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  BatteryCharging,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SolarModuleVariant = 'kits-solares' | 'paneles-solares' | 'lamparas-solares' | 'reciclaje-bioingenieria' | 'linea-ecologica' | 'estibas-antiderrame' | 'barreras-de-contencion' | 'geomembranas' | 'general';

interface GalleryImg {
  id: number;
  src: string;
  alt: string;
}

interface ProductConfig {
  id: string;
  label: string;
  price: string;
  badge: string;
  uso: string;
  sistema: string;
  almacenamiento: string;
  image?: string;
  gallery?: GalleryImg[];
  specs?: { label: string; value: string; isHeader?: boolean }[];
  fichaTecnicaUrl?: string;
  fichaTecnicaLabel?: string;
}

interface VariantData {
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

export const VARIANT_DATA: Record<SolarModuleVariant, VariantData> = {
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
        gallery: [
          { id: 101, src: '/images/kit-solar-1kw/kit-1kw-1.png', alt: 'KIT SOLAR 1KW - Vista Frontal Lateral' },
          { id: 102, src: '/images/kit-solar-1kw/kit-1kw-2.jpg', alt: 'KIT SOLAR 1KW - Panel Posterior Salidas 120 VAC y USB' },
          { id: 103, src: '/images/kit-solar-1kw/kit-1kw-3.jpg', alt: 'KIT SOLAR 1KW - Pantalla Digital de Control' },
          { id: 104, src: '/images/kit-solar-1kw/kit-1kw-4.jpg', alt: 'KIT SOLAR 1KW - Conexiones Panel Solar y Salidas AC' },
          { id: 105, src: '/images/kit-solar-1kw/kit-1kw-5.jpg', alt: 'KIT SOLAR 1KW - Gabinete Portátil Ensamblado' },
          { id: 106, src: '/images/kit-solar-1kw/kit-1kw-6.jpg', alt: 'KIT SOLAR 1KW - Puerto USB y Entrada 120 VAC' },
          { id: 107, src: '/images/kit-solar-1kw/kit-1kw-7.jpg', alt: 'KIT SOLAR 1KW - Tomas de Salida 120 VAC' },
        ],
        specs: [
          { label: 'Panel Solar', value: '1 panel solar bifacial de 580W (2.27 m x 1.13 m | Peso: 27.2 kg)' },
          { label: 'Inversor Cargador', value: '1 inversor cargador onda pura de 1000W - 12V' },
          { label: 'Controlador de Carga', value: '1 controlador MPPT de 30 Amp/h' },
          { label: 'Batería de Almacenamiento', value: '1 batería solar de gel 12V 200Ah (2400 Wh | 52 x 23 x 22 cm | Peso: 57 kg)' },
          { label: 'Gabinete y Protecciones', value: '1 gabinete ensamblado listo para conectar (65 x 80 x 30 cm) + material eléctrico, protecciones y cable solar' },
          { label: 'Peso Total del Kit', value: '75 kg ensamblado' },
          { label: 'Capacidad de Carga', value: '4 bombillos x 6 h, 1 computador x 6 h, 1 licuadora x 10 min, 1 nevera x 24 h, 4 celulares x 2 h' },
        ],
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
    mainTitle: 'PANEL SOLAR BIFACIAL 720W',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Paneles%20Solares%20Fotovoltaicos',
    summaryTitle: 'Paneles Solares Fotovoltaicos SOGA',
    summaryText:
      'ofrecen máxima captación de radiación solar y alta eficiencia de conversión para proyectos residenciales, comerciales e industriales. Fabricados con tecnología monocristalina PERC / N-Type, garantizan durabilidad extrema y retorno de inversión acelerado bajo normativa RETIE.',
    gallery: [
      { id: 1, src: '/images/panel-solar-bifacial-720w.png', alt: 'Panel Solar Bifacial 720W SOGA' },
      { id: 2, src: '/images/linea-solar-carrusel-1.png', alt: 'Paneles Solares Fotovoltaicos SOGA' },
    ],
    configs: [
      {
        id: '720w',
        label: 'PANEL SOLAR BIFACIAL 720W',
        price: 'Cotizar',
        badge: 'Alta Potencia 23.2%',
        uso: 'Proyectos industriales, plantas solares y sistemas de alta eficiencia (1500V DC)',
        sistema: 'Monocristalino N-type i-TOPCon (132 celdas, doble vidrio)',
        almacenamiento: 'Ganancia bifacial 10%–20% | Garantía 30 años | IP68',
        image: '/images/panel-solar-bifacial-720w.png',
        gallery: [{ id: 1, src: '/images/panel-solar-bifacial-720w.png', alt: 'PANEL SOLAR BIFACIAL 720W' }],
      },
    ],
    specs: [
      { label: 'Potencia Nominal', value: '450W / 550W / 585W / 720W Bifacial' },
      { label: 'Tecnología de Celda', value: 'Monocristalina Half-Cell PERC / N-Type i-TOPCon' },
      { label: 'Eficiencia del Módulo', value: '21.3% hasta 23.2%' },
      { label: 'Protección Ambiental', value: 'Caja de conexiones IP68, vidrio templado antirreflejo' },
      { label: 'Garantía de Generación', value: '25 años de rendimiento lineal certificado' },
    ],
  },
  'lamparas-solares': {
    catalogTitle: 'Lámparas Solares',
    sku: 'SOGA-LUM-LED-150W',
    mainTitle: 'LAMP SOLAR ESL 06M',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Lámparas%20y%20Luminarias%20Solares',
    summaryTitle: 'Lámparas y Luminarias Solares SOGA',
    summaryText:
      'brindan iluminación autónoma de alta potencia para vías, parques, conjuntos residenciales, bodegas, perímetros industriales y zonas rurales sin depender de la red eléctrica. Incorporan panel solar integrado, batería LiFePO4 de larga duración y sensor inteligente crepuscular y de movimiento.',
    gallery: [
      { id: 1, src: '/images/lampara-solar-1.jpg', alt: 'Lámpara Solar LED Compacta SOGA' },
      { id: 2, src: '/images/lampara-solar-2.png', alt: 'Luminaria Solar LED Doble Fila SOGA' },
    ],
    configs: [
      {
        id: '60w',
        label: 'LAMP SOLAR ESL 06M',
        price: 'Cotizar',
        badge: 'Parques',
        uso: 'Senderos peatonales, parques y zonas comunes',
        sistema: 'All-in-One LED + Panel Solar',
        almacenamiento: 'Batería LiFePO4 Integrada (12h+)',
        image: '/images/lampara-solar-1.jpg',
        gallery: [{ id: 1, src: '/images/lampara-solar-1.jpg', alt: 'LAMP SOLAR ESL 06M' }],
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
        gallery: [{ id: 1, src: '/images/lampara-esl-96.jpg', alt: 'LAMPARA ESL-96' }],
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
        gallery: [{ id: 1, src: '/images/lampara-esl-37.png', alt: 'LAMPARA ESL-37' }],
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
        gallery: [{ id: 1, src: '/images/reflector-solar-portatil.jpg', alt: 'REFLECTOR SOLAR PORTÁTIL' }],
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
        gallery: [{ id: 1, src: '/images/lampara-solar-300w.png', alt: '300W LÁMPARA SOLAR EXTERIOR' }],
      },
      {
        id: '100w',
        label: 'Luminaria Solar 100W (Vías / Conjuntos)',
        price: 'Cotizar',
        badge: 'Más Vendido',
        uso: 'Vías internas, parqueaderos y conjuntos',
        sistema: 'All-in-One LED + Sensor Radar',
        almacenamiento: 'Batería LiFePO4 Integrada (14h+)',
        image: '/images/lampara-solar-1.jpg',
        gallery: [{ id: 1, src: '/images/lampara-solar-1.jpg', alt: 'Luminaria Solar 100W (Vías / Conjuntos)' }],
      },
      {
        id: '150w',
        label: 'Luminaria Solar 150W (Alumbrado Público)',
        price: '$ 980.000',
        badge: 'Industrial',
        uso: 'Vías principales, perímetros industriales y fincas',
        sistema: 'Alta Potencia IP66 + Control Remoto',
        almacenamiento: 'Batería LiFePO4 de Alta Capacidad',
        image: '/images/lampara-solar-2.png',
        gallery: [{ id: 1, src: '/images/lampara-solar-2.png', alt: 'Luminaria Solar 150W (Alumbrado Público)' }],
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
        image: '/images/reciclaje-prod-1.jpg',
        gallery: [{ id: 1, src: '/images/reciclaje-prod-1.jpg', alt: 'Canecas en Acero Inoxidable' }],
      },
      {
        id: 'contenedores-hdpe',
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
      { label: 'Configuraciones', value: 'Puntos ecológicos de 2, 3 y 4 puestos, y contenedores con ruedas' },
      { label: 'Señalización', value: 'Rótulos, pictogramas y personalización con identidad SOGA' },
      { label: 'Aplicaciones', value: 'Empresas, industrias, instituciones, centros comerciales y zonas comunes' },
    ],
  },
  'linea-ecologica': {
    catalogTitle: 'Línea Ecológica',
    sku: 'SOGA-ECO-BIO',
    mainTitle: 'Línea Ecológica e Insumos Biodegradables',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Línea%20Ecológica%20e%20Insumos%20Biodegradables',
    summaryTitle: 'Insumos Biodegradables SOGA',
    summaryText:
      'ofrecen alternativas 100% biodegradables, compostables y libres de plásticos de un solo uso para empresas, restaurantes, hoteles e instituciones comprometidas con la sostenibilidad ambiental.',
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
      { label: 'Certificación', value: 'Materiales 100% biodegradables y compostables (libre de plásticos de un solo uso)' },
      { label: 'Materiales', value: 'Bagazo de caña de azúcar, PLA vegetal, bambú y papel kraft' },
      { label: 'Aplicaciones', value: 'Empresas, hoteles, restaurantes, casinos, eventos e instituciones' },
      { label: 'Normativa', value: 'Cumplimiento Ley 2232 de 2022 (Reducción de plásticos de un solo uso)' },
    ],
  },
  'estibas-antiderrame': {
    catalogTitle: 'Estibas Antiderrame',
    sku: 'SOGA-EST-ANT',
    mainTitle: 'Estibas y Plataformas Antiderrame SOGA',
    whatsappMsg: 'Hola%20SOGA,%20deseo%20información%20sobre%20Estibas%20Antiderrame',
    summaryTitle: 'Estibas Antiderrame SOGA',
    summaryText:
      'están diseñadas para el almacenamiento seguro de tambores, canecas y sustancias químicas o hidrocarburos, cumpliendo normativas EPA y Decreto 1076 para contención secundaria de derrames.',
    gallery: [
      { id: 1, src: '/images/estibas-antiderrame-banner.png', alt: 'Estibas Antiderrame SOGA' },
    ],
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
      'ofrecen control inmediato de derrames en cuerpos de agua, suelos y áreas industriales, evitando la dispersión de hidrocarburos y sustancias peligrosas.',
    gallery: [
      { id: 1, src: '/images/barreras-contencion-banner.png', alt: 'Barreras de Contención SOGA' },
    ],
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
      'brindan impermeabilización de alta resistencia para reservorios, lagunas de oxidación, diques de contención, rellenos sanitarios y proyectos mineros o agrícolas.',
    gallery: [
      { id: 1, src: '/images/geomembranas-banner.png', alt: 'Geomembranas SOGA' },
    ],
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
    summaryText:
      'cuentan con respaldo técnico certificado, garantía oficial y cobertura nacional.',
    gallery: [{ id: 1, src: '/images/logo.jpg', alt: 'TIENDA SOGA' }],
    configs: [],
    specs: [],
  },
};

function extractProductGallery(p: {
  title?: string;
  image_url?: string;
  product_images?: { url?: string; sort_order?: number }[];
  metadata?: { images?: string[] };
}): GalleryImg[] {
  const rel = Array.isArray(p.product_images)
    ? [...p.product_images]
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((img) => String(img.url || '').trim())
        .filter(Boolean)
    : [];
  const metaImgs = Array.isArray(p.metadata?.images)
    ? p.metadata!.images!.map((u) => String(u || '').trim()).filter(Boolean)
    : [];
  const urls = Array.from(
    new Set([...metaImgs, ...rel, String(p.image_url || '').trim()].filter(Boolean))
  );
  if (urls.length === 0) {
    return [{ id: 1, src: '/images/logo.jpg', alt: p.title || 'Producto SOGA' }];
  }
  return urls.map((src, idx) => ({
    id: idx + 1,
    src,
    alt: `${p.title || 'Producto SOGA'} - Foto ${idx + 1}`,
  }));
}

function parseDbProductHighlights(p: {
  metadata?: {
    highlights?: string[];
    highlights_rows?: { label?: string; value?: string; isHeader?: boolean }[];
  };
}): { label: string; value: string; isHeader?: boolean }[] {
  if (Array.isArray(p.metadata?.highlights_rows) && p.metadata!.highlights_rows!.length > 0) {
    return p.metadata!.highlights_rows!
      .map((r) => ({
        label: String(r.label || '').trim(),
        value: String(r.value || '').trim(),
        ...(r.isHeader ? { isHeader: true } : {}),
      }))
      .filter((r) => r.label || r.value);
  }
  if (Array.isArray(p.metadata?.highlights) && p.metadata!.highlights!.length > 0) {
    return p.metadata!.highlights!.map((line: string) => {
      const clean = String(line || '').trim();
      if (clean.startsWith('## ')) {
        return { label: clean.replace(/^##\s+/, '').trim(), value: '', isHeader: true };
      }
      const idx = clean.indexOf(':');
      if (idx > -1) {
        return { label: clean.slice(0, idx).trim(), value: clean.slice(idx + 1).trim() };
      }
      return { label: clean, value: '' };
    });
  }
  return [];
}

function parseDbProductSpecs(p: {
  metadata?: {
    specs?: string[];
    specs_rows?: { label?: string; value?: string; isHeader?: boolean }[];
  };
}): { label: string; value: string; isHeader?: boolean }[] {
  if (Array.isArray(p.metadata?.specs_rows) && p.metadata!.specs_rows!.length > 0) {
    return p.metadata!.specs_rows!
      .map((r) => ({
        label: String(r.label || '').trim(),
        value: String(r.value || '').trim(),
        ...(r.isHeader ? { isHeader: true } : {}),
      }))
      .filter((r) => r.label || r.value);
  }
  if (Array.isArray(p.metadata?.specs) && p.metadata!.specs!.length > 0) {
    return p.metadata!.specs!.map((line: string, i: number) => {
      const clean = String(line || '').trim();
      if (clean.startsWith('## ')) {
        return { label: clean.replace(/^##\s+/, '').trim(), value: '', isHeader: true };
      }
      const idx = clean.indexOf(':');
      if (idx > -1) {
        return { label: clean.slice(0, idx).trim(), value: clean.slice(idx + 1).trim() };
      }
      return { label: `Especificación ${i + 1}`, value: clean };
    });
  }
  return [];
}

const VARIANT_ALLOWED_CATEGORY_IDS: Record<SolarModuleVariant, string[]> = {
  'kits-solares': ['cat-kit-solar'],
  'paneles-solares': ['cat-paneles-solares'],
  'lamparas-solares': ['cat-lamparas-solares'],
  'linea-ecologica': ['cat-linea-ecologica'],
  'reciclaje-bioingenieria': ['cat-reciclaje', 'cat-puntos-ecologicos'],
  'estibas-antiderrame': ['cat-estibas-antiderrame'],
  'barreras-de-contencion': ['cat-barreras-contencion'],
  'geomembranas': ['cat-geomembranas'],
  'general': [],
};

const VARIANT_ALLOWED_CATEGORY_NAMES: Record<SolarModuleVariant, string[]> = {
  'kits-solares': ['kit solar', 'kits solares'],
  'paneles-solares': ['panel solar', 'paneles solares', 'paneles solares fotovoltaicos'],
  'lamparas-solares': ['lampara solar', 'lamparas solares', 'lamparas y luminarias solares'],
  'linea-ecologica': ['linea ecologica', 'insumos biodegradables'],
  'reciclaje-bioingenieria': [
    'reciclaje & bioingenieria',
    'reciclaje y bioingenieria',
    'reciclaje bioingenieria',
    'puntos ecologicos',
  ],
  'estibas-antiderrame': ['estiba antiderrame', 'estibas antiderrame'],
  'barreras-de-contencion': ['barrera de contencion', 'barreras de contencion'],
  'geomembranas': ['geomembrana', 'geomembranas'],
  'general': [],
};

export function KitsSolaresProductModule({
  variant = 'kits-solares',
}: {
  variant?: SolarModuleVariant;
}) {
  const data = VARIANT_DATA[variant];
  const [mergedConfigs, setMergedConfigs] = React.useState<typeof data.configs>(data.configs);

  React.useEffect(() => {
    setMergedConfigs(data.configs);
    fetch('/api/products?limit=200')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const rows = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        const norm = (s: string) =>
          s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
        const allowedIds = VARIANT_ALLOWED_CATEGORY_IDS[variant] || [];
        const allowedNames = VARIANT_ALLOWED_CATEGORY_NAMES[variant] || [];

        const matched = rows
          .filter((p: { category?: string; category_id?: string | null; title?: string; id?: string }) => {
            if (p.id && p.id.startsWith('prod-')) return false;
            const cid = String(p.category_id || '').trim().toLowerCase();
            const cname = norm(p.category || '');
            // Strictly match ONLY products belonging to this exact variant's category
            if (cid && allowedIds.includes(cid)) return true;
            if (cname && allowedNames.includes(cname)) return true;
            return false;
          })
          .map((p: {
            id: string;
            title: string;
            base_price?: number;
            short_desc?: string;
            full_desc?: string;
            image_url?: string;
            ficha_tecnica_url?: string | null;
            product_images?: { url?: string; sort_order?: number }[];
            metadata?: {
              images?: string[];
              highlights?: string[];
              specs?: string[];
              specs_rows?: { label?: string; value?: string; isHeader?: boolean }[];
              components?: string[];
              warranty?: string;
              datasheet_url?: string;
            };
          }) => {
            const galleryImgs = extractProductGallery(p);
            const parsedSpecs = parseDbProductSpecs(p).filter((s) => !s.isHeader);
            const specPreview = parsedSpecs
              .slice(0, 3)
              .map((s) => (s.value ? `${s.label}: ${s.value}` : s.label))
              .join(' | ');
            return {
              id: p.id,
              label: p.title,
              price:
                p.base_price && Number(p.base_price) > 0
                  ? `$ ${Number(p.base_price).toLocaleString('es-CO')}`
                  : 'Cotizar',
              badge: 'Catálogo SOGA',
              uso: (p.short_desc || p.full_desc || p.title).slice(0, 220),
              sistema:
                p.metadata?.highlights?.slice(0, 2).join(' • ') ||
                (parsedSpecs[0] ? `${parsedSpecs[0].label}: ${parsedSpecs[0].value}` : 'Catálogo SOGA'),
              almacenamiento:
                [
                  specPreview ? `Especificaciones: ${specPreview}` : '',
                  p.metadata?.warranty ? `Garantía: ${p.metadata.warranty}` : '',
                ]
                  .filter(Boolean)
                  .join(' • ') || 'Consultar ficha técnica',
              image: galleryImgs[0]?.src || p.image_url || undefined,
              gallery: galleryImgs,
              fichaTecnicaUrl: p.metadata?.datasheet_url || p.ficha_tecnica_url || undefined,
              specs: parseDbProductSpecs(p),
            };
          });

        // Override static configs with matching normalized label so DB edits/creations replace static entries
        const dbByLabel = new Map<string, (typeof matched)[number]>();
        matched.forEach((m: (typeof matched)[number]) => {
          const key = norm(m.label);
          if (!dbByLabel.has(key)) dbByLabel.set(key, m);
        });
        const usedKeys = new Set<string>();
        const updatedStatic = data.configs.map((sc) => {
          const key = norm(sc.label);
          const dbMatch = dbByLabel.get(key);
          if (dbMatch) {
            usedKeys.add(key);
            return dbMatch;
          }
          return sc;
        });
        const remainingDb = matched.filter((m: (typeof matched)[number]) => !usedKeys.has(norm(m.label)));
        setMergedConfigs([...updatedStatic, ...remainingDb]);
      })
      .catch(() => {});
  }, [data.catalogTitle, data.configs, variant]);

  const allConfigs = mergedConfigs;

  if (allConfigs.length === 0) return null;

  return (
    <section id="catalogo-especializado" className="py-12 sm:py-16 bg-white border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 0. Catálogo Horizontal */}
        <div className="space-y-6">
          <div className="text-center border-b border-gray-200 pb-6 space-y-2">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-700 block">
              Catálogo Especializado SOGA
            </span>
            <h2
              className={`${
                variant === 'kits-solares'
                  ? 'text-4xl sm:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              } font-black text-brand-dark font-display tracking-tight`}
            >
              {data.catalogTitle}
            </h2>
            <span className="text-xs font-bold text-gray-500 block pt-1">
              {allConfigs.length} configuraciones disponibles
            </span>
          </div>

          <div className="space-y-4">
            {allConfigs.map((cfg, idx) => (
              <div
                key={cfg.id}
                className="bg-white rounded-2xl border border-gray-200 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all p-5 sm:p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-5 flex-1">
                    <div className="relative w-full sm:w-56 h-48 sm:h-52 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
                      <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase shadow">
                        {cfg.badge}
                      </span>
                      {cfg.gallery && cfg.gallery.length > 1 && (
                        <span className="absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold">
                          {cfg.gallery.length} fotos
                        </span>
                      )}
                      <Image
                        src={cfg.image || data.gallery[idx % data.gallery.length].src}
                        alt={cfg.label}
                        fill
                        unoptimized
                        className={cfg.image ? 'object-contain p-2' : 'object-cover object-center'}
                      />
                    </div>

                    <div className="space-y-3 flex-1">
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-brand-dark font-display">
                          {cfg.label}
                        </h3>
                        <div className="flex items-center gap-1.5 pt-1">
                          <div className="flex items-center text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-gray-700">4.9</span>
                          <span className="text-xs text-gray-400">(+{12 + idx * 7})</span>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-gray-600">
                        <li>
                          <strong className="text-gray-800">Uso:</strong> {cfg.uso}
                        </li>
                        <li>
                          <strong className="text-gray-800">Tipo de Sistema:</strong> {cfg.sistema}
                        </li>
                        <li>
                          <strong className="text-gray-800">Almacenamiento:</strong> {cfg.almacenamiento}
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 shrink-0 md:w-56">
                    <div className="text-left md:text-right">
                      <span className="text-xs text-gray-400 block">Inversión desde</span>
                      <span className="text-2xl font-black text-emerald-700 font-display">
                        {cfg.price}
                      </span>
                    </div>
                    <Link href={`/productos/detalle/${variant}/${cfg.id}`} className="w-auto md:w-full">
                      <Button
                        type="button"
                        variant="primary"
                        size="md"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold gap-1.5 shadow-sm w-full"
                      >
                        <span>Ver Producto</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    {cfg.fichaTecnicaUrl && (
                      <a
                        href={cfg.fichaTecnicaUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-auto md:w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold text-xs transition-colors"
                      >
                        <span>Ficha Técnica PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolarProductDetailView({
  variant = 'kits-solares',
  configId,
}: {
  variant?: SolarModuleVariant;
  configId?: string;
}) {
  const data = VARIANT_DATA[variant];
  const foundStaticIdx = configId ? data.configs.findIndex((c) => c.id === configId) : 0;
  const initialIdx = foundStaticIdx >= 0 ? foundStaticIdx : 0;
  const initialConfig = data.configs[initialIdx] || data.configs[0] || {
    id: configId || 'general',
    label: data.mainTitle,
    price: 'Cotizar',
    badge: 'Catálogo SOGA',
    uso: data.mainTitle,
    sistema: 'Catálogo Oficial SOGA',
    almacenamiento: 'Garantía Oficial SOGA',
    gallery: data.gallery,
  };
  const [selectedConfig, setSelectedConfig] = useState(initialConfig);
  const [dbDetail, setDbDetail] = useState<{
    sku?: string;
    highlights?: string[];
    highlightRows?: { label: string; value: string; isHeader?: boolean }[];
    summary?: string;
    specs?: { label: string; value: string; isHeader?: boolean }[];
    components?: string[];
    warranty?: string;
  } | null>(null);
  const activeGallery =
    selectedConfig.gallery && selectedConfig.gallery.length > 0
      ? selectedConfig.gallery
      : selectedConfig.image
      ? [{ id: 1, src: selectedConfig.image, alt: selectedConfig.label }]
      : data.gallery;
  const activeSpecs: { label: string; value: string; isHeader?: boolean }[] =
    dbDetail?.specs && dbDetail.specs.length > 0
      ? dbDetail.specs
      : (selectedConfig.specs ?? data.specs);
  const [selectedImage, setSelectedImage] = useState(
    selectedConfig.gallery
      ? selectedConfig.gallery[0]
      : data.gallery[initialIdx % Math.max(1, data.gallery.length)] || {
          id: 1,
          src: '/images/logo.jpg',
          alt: 'SOGA',
        }
  );

  React.useEffect(() => {
    if (!configId) return;
    fetch('/api/products?limit=200')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const rows = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        const norm = (s: string) =>
          s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
        const staticLabel = foundStaticIdx >= 0 ? norm(data.configs[foundStaticIdx]?.label || '') : '';
        const p = rows.find(
          (item: { id?: string; slug?: string; title?: string }) =>
            item.id === configId ||
            item.slug === configId ||
            (staticLabel && norm(item.title || '') === staticLabel)
        );
        if (!p) return;
        const galleryImgs = extractProductGallery(p);
        const parsedSpecs = parseDbProductSpecs(p);
        setSelectedConfig({
          id: p.id,
          label: p.title,
          price:
            p.base_price && Number(p.base_price) > 0
              ? `$ ${Number(p.base_price).toLocaleString('es-CO')}`
              : 'Cotizar',
          badge: 'Nuevo',
          uso: p.short_desc || p.title,
          sistema: p.metadata?.highlights?.[0] || 'Catálogo SOGA',
          almacenamiento: p.metadata?.warranty || 'Consultar ficha técnica',
          image: galleryImgs[0]?.src || p.image_url || undefined,
          fichaTecnicaUrl: p.metadata?.datasheet_url || p.ficha_tecnica_url || undefined,
          gallery: galleryImgs,
          specs: parsedSpecs,
        });
        setSelectedImage(galleryImgs[0]);
        setDbDetail({
          sku: p.sku || undefined,
          highlights: Array.isArray(p.metadata?.highlights) ? p.metadata.highlights : [],
          highlightRows: parseDbProductHighlights(p),
          summary: p.full_desc || p.short_desc || '',
          specs: parsedSpecs,
          components: Array.isArray(p.metadata?.components) ? p.metadata.components : [],
          warranty: p.metadata?.warranty || '',
        });
      })
      .catch(() => {});
  }, [configId, foundStaticIdx, data.configs]);
  const [deliveryMode, setDeliveryMode] = useState<'envio' | 'instalacion'>('instalacion');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'components' | 'warranty'>('specs');
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* 1. Product Showcase Card */}
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xl p-6 sm:p-8 lg:p-10">
          <div className="border-b border-gray-100 pb-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 font-medium">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  SKU: {dbDetail?.sku || data.sku}
                </span>
                <span>•</span>
                <span>Respaldo Técnico Certificado</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-brand-dark font-display tracking-tight">
                {dbDetail || variant === 'lamparas-solares' || variant === 'paneles-solares'
                  ? selectedConfig.label
                  : data.mainTitle}
              </h2>
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-700">4.9</span>
                <span className="text-xs text-gray-400">|</span>
                <span className="text-xs text-emerald-700 font-semibold">
                  +120 Proyectos Instalados en Colombia
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                {activeGallery.map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImage.id === img.id
                        ? 'border-emerald-600 ring-2 ring-emerald-500/20 shadow-md'
                        : 'border-gray-200 hover:border-emerald-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.src} alt={img.alt} fill unoptimized className="object-cover" />
                  </button>
                ))}
              </div>

              <div className="relative flex-1 aspect-[4/3] sm:aspect-[16/12] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 group">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  unoptimized
                  priority
                  quality={100}
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                {activeGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const cur = activeGallery.findIndex((g) => g.id === selectedImage.id);
                        const prev = (cur - 1 + activeGallery.length) % activeGallery.length;
                        setSelectedImage(activeGallery[prev]);
                      }}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-emerald-600 text-gray-800 hover:text-white border border-gray-200 shadow flex items-center justify-center font-bold text-lg transition-all"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const cur = activeGallery.findIndex((g) => g.id === selectedImage.id);
                        const next = (cur + 1) % activeGallery.length;
                        setSelectedImage(activeGallery[next]);
                      }}
                      aria-label="Siguiente foto"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-emerald-600 text-gray-800 hover:text-white border border-gray-200 shadow flex items-center justify-center font-bold text-lg transition-all"
                    >
                      ›
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Ampliar imagen del producto"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-emerald-600 text-gray-700 hover:text-white border border-gray-200 shadow-md flex items-center justify-center transition-all"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gray-50/80 rounded-2xl border border-gray-200 p-6 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-600 text-white">
                    Disponible
                  </span>
                  <span className="text-xs text-gray-500 font-medium">Inversión de referencia</span>
                </div>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black text-brand-dark font-display">
                    {selectedConfig.price}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">COP</span>
                </div>
                <p className="text-xs text-emerald-700 font-medium">
                  Incluye asesoría técnica y dimensionamiento personalizado
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                  Configuración Seleccionada
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[selectedConfig].map((cfg) => (
                    <button
                      key={cfg.id}
                      type="button"
                      onClick={() => {
                        setSelectedConfig(cfg);
                        const nextGallery = cfg.gallery ?? data.gallery;
                        setSelectedImage(nextGallery[0]);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between transition-all ${
                        selectedConfig.id === cfg.id
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-900 shadow-sm'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      <span>{cfg.label}</span>
                      <span className="text-emerald-700">{cfg.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('envio')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    deliveryMode === 'envio'
                      ? 'bg-white border-emerald-600 ring-2 ring-emerald-500/20 shadow-sm'
                      : 'bg-white/60 border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  <Truck className="w-5 h-5 text-emerald-600 mb-1.5" />
                  <div className="text-xs font-bold text-gray-900">Envío Nacional</div>
                  <div className="text-[11px] text-emerald-700 font-semibold">Despacho asegurado</div>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('instalacion')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    deliveryMode === 'instalacion'
                      ? 'bg-white border-emerald-600 ring-2 ring-emerald-500/20 shadow-sm'
                      : 'bg-white/60 border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  <Wrench className="w-5 h-5 text-emerald-600 mb-1.5" />
                  <div className="text-xs font-bold text-gray-900">Instalación SOGA</div>
                  <div className="text-[11px] text-emerald-700 font-semibold">Certificación RETIE</div>
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-gray-300 rounded-xl bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-2.5 text-gray-600 hover:bg-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-2.5 text-sm font-bold text-gray-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-2.5 text-gray-600 hover:bg-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>

                  <a href="#contact" className="flex-1">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full gap-2 font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md"
                    >
                      <span>Solicitar Cotización</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </a>
                </div>

                <a
                  href={`https://wa.me/573165321122?text=${data.whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0e271a] hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Asesoría Inmediata por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Características Destacadas & Resumen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-4">
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-brand-dark border-b-2 border-emerald-600 pb-2 inline-block">
              Características destacadas
            </h3>
            {dbDetail?.highlightRows &&
            dbDetail.highlightRows.length > 0 &&
            dbDetail.highlightRows.some((r) => Boolean(r.value) || Boolean(r.isHeader)) ? (
              <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
                {dbDetail.highlightRows.map((row, i) =>
                  row.isHeader ? (
                    <div
                      key={i}
                      className="px-4 py-2.5 bg-white font-extrabold text-gray-900 border-b border-gray-200 last:border-b-0"
                    >
                      {row.label}
                    </div>
                  ) : (
                    <div
                      key={i}
                      className="grid grid-cols-1 sm:grid-cols-12 border-b border-gray-200 last:border-b-0"
                    >
                      <div className="sm:col-span-5 bg-[#eff2f6] px-4 py-3 font-bold text-gray-800 sm:border-r border-gray-200 flex items-center">
                        {row.label}
                      </div>
                      <div className="sm:col-span-7 bg-white px-4 py-3 text-gray-700 flex items-center">
                        {row.value}
                      </div>
                    </div>
                  )
                )}
              </div>
            ) : (
              <ul className="space-y-3 text-sm text-gray-700">
                {(dbDetail?.highlights && dbDetail.highlights.length > 0
                  ? dbDetail.highlights
                  : [
                      'Tecnología fotovoltaica de última generación con alta eficiencia de conversión.',
                      'Ahorro significativo en costos de energía y respaldo confiable ante cortes.',
                      'Componentes certificados y resistentes a condiciones climáticas exigentes.',
                      'Asesoría, instalación y soporte técnico especializado bajo normativa RETIE.',
                    ]
                ).map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-brand-dark border-b-2 border-emerald-600 pb-2 inline-block">
              Resumen del producto
            </h3>
            {dbDetail?.summary ? (
              <p className="text-sm text-gray-600 leading-relaxed text-justify whitespace-pre-line">
                {dbDetail.summary}
              </p>
            ) : (
              <p className="text-sm text-gray-600 leading-relaxed text-justify">
                Los <strong className="text-brand-dark">{data.summaryTitle}</strong> {data.summaryText}
              </p>
            )}
          </div>
        </div>

        {/* 3. Dark Bar + Specifications Table */}
        <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
          <div className="bg-[#0e271a] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                  activeTab === 'specs'
                    ? 'border-emerald-400 text-white'
                    : 'border-transparent text-gray-300 hover:text-white'
                }`}
              >
                Especificaciones
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('components')}
                className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                  activeTab === 'components'
                    ? 'border-emerald-400 text-white'
                    : 'border-transparent text-gray-300 hover:text-white'
                }`}
              >
                Componentes Incluidos
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('warranty')}
                className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                  activeTab === 'warranty'
                    ? 'border-emerald-400 text-white'
                    : 'border-transparent text-gray-300 hover:text-white'
                }`}
              >
                Garantía y Normativa
              </button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-black text-emerald-400">{selectedConfig.price}</span>
              <a href="#contact">
                <Button variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold">
                  Cotizar
                </Button>
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white">
            {activeTab === 'specs' && (
              <div className="space-y-5">
                <div className="border-b border-gray-200 pb-2">
                  <h4 className="text-base sm:text-lg font-extrabold text-brand-dark inline-block border-b-2 border-emerald-600 pb-1 -mb-[10px]">
                    Especificaciones
                  </h4>
                </div>

                {(() => {
                  // Group specs by optional section headers (isHeader) just like the 2-column reference layout
                  const groups: { title?: string; rows: { label: string; value: string }[] }[] = [];
                  let current: { title?: string; rows: { label: string; value: string }[] } = { rows: [] };
                  activeSpecs.forEach((spec) => {
                    if (spec.isHeader) {
                      if (current.title || current.rows.length > 0) {
                        groups.push(current);
                      }
                      current = { title: spec.label, rows: [] };
                    } else {
                      current.rows.push({ label: spec.label, value: spec.value });
                    }
                  });
                  if (current.title || current.rows.length > 0) {
                    groups.push(current);
                  }

                  return (
                    <div className="space-y-6">
                      {groups.map((grp, gIdx) => (
                        <div key={gIdx} className="space-y-2.5">
                          {grp.title && (
                            <h5 className="text-base font-extrabold text-gray-800 pt-1">
                              {grp.title}
                            </h5>
                          )}
                          {grp.rows.length > 0 && (
                            <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
                              {grp.rows.map((row, rIdx) => (
                                <div
                                  key={rIdx}
                                  className="grid grid-cols-1 sm:grid-cols-12 border-b border-gray-200 last:border-b-0"
                                >
                                  <div className="sm:col-span-5 bg-[#eff2f6] px-4 py-3.5 font-bold text-gray-800 sm:border-r border-gray-200 flex items-center">
                                    {row.label}
                                  </div>
                                  <div className="sm:col-span-7 bg-white px-4 py-3.5 text-gray-700 flex items-center">
                                    {row.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}

                      {(selectedConfig.fichaTecnicaUrl || variant === 'paneles-solares') && (
                        <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
                          <div className="grid grid-cols-1 sm:grid-cols-12">
                            <div className="sm:col-span-5 bg-[#eff2f6] px-4 py-3.5 font-bold text-gray-800 sm:border-r border-gray-200 flex items-center">
                              Ficha Técnica
                            </div>
                            <div className="sm:col-span-7 bg-white px-4 py-3.5 text-gray-800 flex items-center">
                              <a
                                href={
                                  selectedConfig.fichaTecnicaUrl ||
                                  '/docs/ficha-tecnica-panel-solar-bifacial-720w.pdf'
                                }
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                              >
                                <span>
                                  {selectedConfig.fichaTecnicaLabel || 'Descargar Ficha Técnica PDF'}
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {activeTab === 'components' && (
              dbDetail?.components && dbDetail.components.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dbDetail.components.map((comp, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-start gap-2.5 text-sm text-gray-800 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                    <Sun className="w-6 h-6 text-emerald-600" />
                    <h5 className="font-bold text-gray-900 text-sm">Módulos Fotovoltaicos</h5>
                    <p className="text-xs text-gray-600">
                      Paneles monocristalinos de alta eficiencia con estructura de montaje en aluminio anodizado.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                    <Zap className="w-6 h-6 text-emerald-600" />
                    <h5 className="font-bold text-gray-900 text-sm">Electrónica de Potencia</h5>
                    <p className="text-xs text-gray-600">
                      Controladores MPPT, inversores de onda pura y protecciones eléctricas DC/AC certificadas.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                    <BatteryCharging className="w-6 h-6 text-emerald-600" />
                    <h5 className="font-bold text-gray-900 text-sm">Almacenamiento LiFePO4</h5>
                    <p className="text-xs text-gray-600">
                      Baterías de litio seguras con BMS integrado y larga vida útil para respaldo nocturno.
                    </p>
                  </div>
                </div>
              )
            )}

            {activeTab === 'warranty' && (
              <div className="flex items-start gap-4 bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100">
                <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h5 className="font-bold text-gray-900 text-base">
                    Garantía Oficial SOGA & Cumplimiento Normativo
                  </h5>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {dbDetail?.warranty
                      ? dbDetail.warranty
                      : 'Todos nuestros sistemas cumplen con los estándares técnicos y normativos vigentes (RETIE / certificaciones ambientales) y cuentan con garantía oficial SOGA y acompañamiento técnico en todo el país.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
              aria-label="Cerrar vista ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-gray-50">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                unoptimized
                quality={100}
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
