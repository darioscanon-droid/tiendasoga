export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  icon: string;
  imageUrl: string;
  features: string[];
  basePrice: number;
  duration: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Residencial' | 'Comercial' | 'Rural' | 'Terrazas y Muros';
  client: string;
  location: string;
  area: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  coverImage: string;
  beforeImage: string;
  afterImage: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  companyOrLocation: string;
  rating: number;
  quote: string;
  avatarUrl: string;
  verified: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  specs: { label: string; value: string }[];
  basePrice: number;
  imageUrl: string;
  badge?: string;
  deliveryTime: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-solar-paneles',
    slug: 'paneles-solares-fotovoltaicos',
    title: 'Paneles Solares Fotovoltaicos de Alta Eficiencia',
    category: 'Línea Solar',
    badge: 'Tier 1 / Monocristalino PERC',
    shortDesc: 'Módulos solares monocristalinos y bifaciales de alta eficiencia (450W - 600W) para proyectos residenciales e industriales.',
    fullDesc: 'Paneles solares con tecnología PERC monocristalina y bifacial, de máxima absorción radiativa incluso en días nublados. Diseñados con marco de aluminio anodizado anticorrosivo, vidrio templado anti-reflectivo y tolerancia positiva de potencia (0~+5W). Certificación RETIE e IEC 61215 / 61730 para Colombia.',
    features: [
      'Eficiencia de módulo superior al 21.3%',
      'Células monocristalinas tipo media celda (Half-Cell)',
      'Garantía de potencia lineal por 25 años al 84.8%',
      'Certificación RETIE vigente para conexión a operador de red',
      'Resistencia a cargas de viento (2400 Pa) y granizo',
    ],
    specs: [
      { label: 'Tecnología', value: 'Monocristalino Half-Cell PERC' },
      { label: 'Rango de Potencia', value: '450W a 585W' },
      { label: 'Eficiencia Máxima', value: '21.5%' },
      { label: 'Garantía Producto', value: '12 años de fábrica' },
      { label: 'Garantía Rendimiento', value: '25 años de producción lineal' },
      { label: 'Normativa', value: 'RETIE, IEC 61215, IEC 61730' },
    ],
    basePrice: 650000,
    deliveryTime: 'Entrega en 24 a 48 horas en Bogotá / Envíos nacionales',
    imageUrl: '/images/banner-energia-solar-soga.jpg',
  },
  {
    id: 'prod-solar-kits',
    slug: 'kits-solares-autonomos-hibridos',
    title: 'Kits Solares Autónomos e Híbridos',
    category: 'Línea Solar',
    badge: 'Solución Integral Plug & Play',
    shortDesc: 'Paquetes completos con paneles, inversor cargador híbrido y banco de baterías de litio / ciclo profundo para autogeneración.',
    fullDesc: 'Kits de autogeneración solar preconfigurados y listos para operar. Incluyen paneles solares, inversor cargador inteligente MPPT de onda senoidal pura, banco de baterías de litio LiFePO4 de larga vida útil, protecciones DPS, cableado solar fotovoltaico y manual de conexionado. Ideal para fincas campestres, industrias, telecomunicaciones o contingencias ante cortes del fluido eléctrico.',
    features: [
      'Inversor cargador MPPT híbrido onda pura 110V / 220V',
      'Baterías LiFePO4 con más de 6.000 ciclos de vida útil',
      'Monitoreo remoto por aplicación WiFi / Bluetooth',
      'Protecciones eléctricas termo-magnéticas y DPS contra sobretensiones',
      'Estructura de montaje en aluminio para cubierta o piso',
    ],
    specs: [
      { label: 'Potencias Disponibles', value: '1.5 kW, 3 kW, 5 kW y 10 kW' },
      { label: 'Tipo de Inversor', value: 'Híbrido Onda Pura con MPPT integrado' },
      { label: 'Banco de Baterías', value: 'Litio LiFePO4 / AGM Ciclo Profundo' },
      { label: 'Autonomía Típica', value: '12 a 24 horas continuas' },
      { label: 'Garantía Inversor', value: '3 a 5 años' },
    ],
    basePrice: 4200000,
    deliveryTime: 'Disponibilidad inmediata con despacho nacional',
    imageUrl: '/images/banner-kits-solares.png',
  },
  {
    id: 'prod-solar-lamparas',
    slug: 'lamparas-solares-alumbrado-publico',
    title: 'Lámparas y Luminarias Solares All-in-One',
    category: 'Línea Solar',
    badge: 'Alumbrado Público Autónomo',
    shortDesc: 'Luminarias solares LED autónomas para parqueaderos, perímetros industriales, condominios, vías rurales y parques.',
    fullDesc: 'Luminarias solares con panel fotovoltaico monocristalino integrado, chip LED Philips Lumileds de alta luminosidad (160 lm/W), batería de fosfato de hierro y litio (LiFePO4) y sensor de movimiento crepuscular inteligente. Carcasa estanca en aleación de aluminio fundido con grado de protección IP65 / IP66 para trabajo a la intemperie sin cables ni zanjas.',
    features: [
      'Encendido crepuscular automático y sensor de proximidad PIR',
      'Chips LED de ultra alta luminosidad con óptica vial',
      'Batería LiFePO4 de rápida recarga (4-6 horas sol)',
      'Autonomía de 3 a 5 noches en días nublados',
      'Montaje directo en poste de 4 a 9 metros',
    ],
    specs: [
      { label: 'Potencia Lumínica', value: '100W, 200W, 300W y 400W LED' },
      { label: 'Flujo Luminoso', value: 'Hasta 18.000 lúmenes' },
      { label: 'Protección Climática', value: 'IP65 / IK08' },
      { label: 'Autonomía', value: 'Más de 36 horas continuas sin sol' },
      { label: 'Vida Útil LED', value: '> 50.000 horas' },
    ],
    basePrice: 380000,
    deliveryTime: 'Despacho en 24 horas',
    imageUrl: '/images/banner-lamparas-solares.png',
  },
  {
    id: 'prod-ecologica-insumos',
    slug: 'linea-ecologica-insumos-biodegradables',
    title: 'Línea Ecológica: Insumos & Productos Biodegradables',
    category: 'Línea Ecológica',
    badge: 'Certificación Ambiental 100% Verde',
    shortDesc: 'Detergentes biológicos, desengrasantes acuosos, jabones eco y productos de mantenimiento verde sin impacto ambiental.',
    fullDesc: 'Línea especializada de insumos biotecnológicos formulados a partir de tensoactivos de origen vegetal y microorganismos benéficos. Reemplazan de forma eficiente los solventes clorados, ácidos agresivos y químicos tóxicos en la limpieza industrial y corporativa, facilitando el vertimiento de aguas y el cumplimiento de la norma de vertimientos (Resolución 0631 de 2015).',
    features: [
      '100% Biodegradable en menos de 28 días (OECD 301)',
      'Libre de fosfatos, cloro, nonilfenoles y metales pesados',
      'Desengrasantes base agua de alta potencia para maquinaria y pisos',
      'Fichas técnicas y hojas de seguridad (HDS / FDS) con norma SGA',
      'Reducción de carga contaminante (DBO / DQO) en aguas residuales',
    ],
    specs: [
      { label: 'Presentaciones', value: 'Galón (3.785 L), Caneca (20 L), Tambor (208 L)' },
      { label: 'Biodegradabilidad', value: 'Biológicamente activa > 98%' },
      { label: 'pH', value: 'Neutro / Balanceado según referencia' },
      { label: 'Certificación', value: 'ISO 14001, Registro Sanitario / FDS SGA' },
      { label: 'Uso Recomendado', value: 'Plantas industriales, alimentos, talleres e instituciones' },
    ],
    basePrice: 95000,
    deliveryTime: 'Stock permanente disponible',
    imageUrl: '/images/banner-linea-ecologica-nuevo.jpg',
  },
  {
    id: 'prod-contencion-ambiental',
    slug: 'linea-contencion-control-erosion',
    title: 'Línea Contención Ambiental & Control de Erosión',
    category: 'Línea Contención Ambiental',
    badge: 'Ingeniería Geotécnica y Bioingeniería',
    shortDesc: 'Mallas de gavión, biomantas biodegradables, geomallas y geocompuestos para estabilización de taludes y escorrentía.',
    fullDesc: 'Materiales y elementos prefabricados para obras civiles de bioingeniería y mitigación geotécnica: gaviones de triple torsión con recubrimiento Galfan y PVC, geomallas uniaxiales/biaxiales, biomantas de fibra de coco y paja para revegetalización de laderas, y diques filtrantes de sedimentos. Aseguran la estabilidad mecánica de terraplenes y el drenaje ecológico.',
    features: [
      'Gaviones de alta resistencia a la corrosión química y salina',
      'Biomantas para revegetalización inmediata y retención de humedad',
      'Geotextiles tejidos y no tejidos con certificado de laboratorio',
      'Barreras de sedimentación para obras viales y mineras',
      'Asistencia técnica para cálculo de cantidades de obra',
    ],
    specs: [
      { label: 'Material Gavión', value: 'Alambre de acero galvanizado clase triple Zn/Al + PVC' },
      { label: 'Biomantas', value: '100% fibra de coco / paja con red fotodegradable' },
      { label: 'Geomallas', value: 'Poliéster de alta tenacidad / Polipropileno extruido' },
      { label: 'Norma Técnica', value: 'INVÍAS Art. 680 / ASTM D6460' },
      { label: 'Presentación', value: 'Cajas preensambladas y rollos de 2m a 4m de ancho' },
    ],
    basePrice: 280000,
    deliveryTime: 'Despacho directo de fábrica a obra',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-1',
    slug: 'sg-sst-seguridad-salud-laboral',
    title: 'SG-SST - Seguridad y Salud Laboral',
    shortDesc: 'Implementación, auditoría y administración integral del Sistema de Gestión de Seguridad y Salud en el Trabajo.',
    fullDesc: 'Asesoría y acompañamiento especializado en el diseño, implementación y administración del SG-SST bajo los estándares mínimos del Decreto 1072 de 2015 y Resolución 0312 de 2019. Prevención de riesgos laborales, comités COPASST y capacitaciones.',
    category: 'Seguridad y Salud',
    icon: 'ShieldCheck',
    imageUrl: '/images/sg-sst-collage.jpg',
    features: ['Diseño e implementación SG-SST', 'Matrices de riesgos e identificación de peligros', 'Capacitación y conformación de comités', 'Auditorías de cumplimiento normativo'],
    basePrice: 1200000,
    duration: 'Planes mensuales y por proyecto',
  },
  {
    id: 'srv-2',
    slug: 'limpieza-verde',
    title: 'Limpieza Verde',
    shortDesc: 'Servicios de limpieza ecológica institucional e industrial con productos biodegradables certificados.',
    fullDesc: 'Protocolos de saneamiento y limpieza ambientalmente sostenibles, empleando insumos biodegradables sin impacto negativo sobre fuentes hídricas ni la salud del personal.',
    category: 'Sostenibilidad Ambiental',
    icon: 'Sparkles',
    imageUrl: '/images/banner-limpieza-verde.png',
    features: ['Insumos 100% biodegradables y no tóxicos', 'Desinfección biosegura certificada', 'Planes de aseo institucional e industrial', 'Capacitación en uso racional de recursos'],
    basePrice: 650000,
    duration: 'Planes periódicos o puntuales',
  },
  {
    id: 'srv-3',
    slug: 'tratamiento-de-aguas',
    title: 'Tratamiento de Aguas',
    shortDesc: 'Plantas PTAR, PTAP, potabilización y reutilización de aguas residuales e industriales.',
    fullDesc: 'Diseño, mantenimiento e interventoría para plantas de tratamiento de agua residual (PTAR) y potable (PTAP). Pruebas de laboratorio, cumplimiento de vertimientos y optimización hídrica.',
    category: 'Ingeniería Hídrica',
    icon: 'Droplets',
    imageUrl: '/images/banner-tratamiento-aguas-hd.png',
    features: ['Diseño y optimización PTAR / PTAP', 'Monitoreo de parámetros fisicoquímicos', 'Recuperación de aguas pluviales', 'Alineación con normas de vertimientos'],
    basePrice: 2800000,
    duration: '1 a 4 semanas',
  },
  {
    id: 'srv-4-linea',
    slug: 'linea-solar',
    title: 'Línea Solar',
    shortDesc: 'Generación fotovoltaica, paneles solares, kits autónomos y luminarias solares para transición energética sostenible.',
    fullDesc: 'Portafolio integral de Línea Solar SOGA: suministro, diseño e instalación de paneles solares fotovoltaicos, kits solares autónomos e híbridos y sistemas de alumbrado público solar con respaldo técnico garantizado.',
    category: 'Energía Renovable',
    icon: 'Sun',
    imageUrl: '/images/banner-energia-solar-soga.jpg',
    features: [
      'Paneles solares fotovoltaicos de alta eficiencia',
      'Kits solares autónomos e híbridos (On-Grid / Off-Grid)',
      'Lámparas y luminarias solares para alumbrado público e industrial',
      'Asesoría técnica y dimensionamiento certificado RETIE',
    ],
    basePrice: 4500000,
    duration: '2 a 3 semanas',
  },
  {
    id: 'srv-4',
    slug: 'energia-solar-paneles-kits',
    title: 'Energía Solar (Paneles & Kits)',
    shortDesc: 'Sistemas solares fotovoltaicos, dimensionamiento on-grid / off-grid y kits de autogeneración.',
    fullDesc: 'Soluciones llave en mano de energía solar limpia para industrias, comercios y fincas campestres. Reducción de costos de energía mediante paneles de última generación, inversores inteligentes y baterías.',
    category: 'Energía Renovable',
    icon: 'Trees',
    imageUrl: '/images/banner-energia-solar-soga.jpg',
    features: ['Kits solares completos autónomos', 'Sistemas conectados a la red (On-grid)', 'Retorno de inversión garantizado', 'Mantenimiento preventivo de celdas'],
    basePrice: 4500000,
    duration: '2 a 3 semanas',
  },
  {
    id: 'srv-5',
    slug: 'contencion',
    title: 'Contención',
    shortDesc: 'Soluciones especializadas para el almacenamiento seguro, control y prevención de derrames de líquidos, hidrocarburos y sustancias químicas.',
    fullDesc: 'Suministro e instalación de diques portátiles, cubetos flexibles y sistemas modulares de contención secundaria para tanques IBC, tambores y almacenamiento de sustancias peligrosas en operaciones industriales y empresariales.',
    category: 'Contención y Control de Derrames',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-contencion-1.png',
    features: [
      'Diques portátiles y cubetos flexibles para tanques IBC',
      'Sistemas modulares de contención para tambores y químicos',
      'Prevención de derrames y protección de suelos según normatividad',
      'Asesoría técnica en dimensionamiento y almacenamiento seguro'
    ],
    basePrice: 2200000,
    duration: 'Inmediata / Según requerimiento',
  },
  {
    id: 'srv-6',
    slug: 'reciclaje-bioingenieria',
    title: 'Reciclaje & Bioingeniería',
    shortDesc: 'Gestión integral de residuos, valorización de subproductos y bioingeniería aplicada al suelo.',
    fullDesc: 'Programas de aprovechamiento y economía circular de residuos sólidos e industriales, compostaje acelerado y obras de bioingeniería ambiental para control de erosión y taludes.',
    category: 'Bioingeniería y Reciclaje',
    icon: 'Scissors',
    imageUrl: '/images/banner-reciclaje-bioingenieria.jpg',
    features: ['Planes de Gestión Integral de Residuos (PGIR)', 'Bioingeniería para control de taludes', 'Aprovechamiento y valorización de biomasa', 'Certificados de disposición responsable'],
    basePrice: 1800000,
    duration: 'Planes continuos o por proyecto',
  },
  {
    id: 'srv-7',
    slug: 'gabinetes-seguridad',
    title: 'Gabinetes de Seguridad',
    shortDesc: 'Almacenamiento certificado FM / OSHA para sustancias inflamables, corrosivas y químicos peligrosos.',
    fullDesc: 'Suministro e instalación de gabinetes de seguridad industrial certificados para el almacenamiento normativo de líquidos inflamables, ácidos y sustancias químicas, garantizando contención y resistencia al fuego.',
    category: 'Seguridad Industrial',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-gabinetes-seguridad.jpg',
    features: ['Certificación internacional FM y OSHA', 'Cierre automático y ventilaciones con arrestallamas', 'Bandejas antiderrame ajustables', 'Pintura electrostática de alta resistencia'],
    basePrice: 3200000,
    duration: 'Entrega e instalación inmediata',
  },
  {
    id: 'srv-8',
    slug: 'linternas-antiexplosion-fulton',
    title: 'Linternas Antiexplosión Fulton',
    shortDesc: 'Linternas industriales Fulton intrínsecamente seguras con certificación ATEX / HazLoc para atmósferas explosivas.',
    fullDesc: 'Equipos de iluminación Fulton de seguridad intrínseca para zonas clasificadas con presencia de gases, vapores o polvos inflamables. Certificaciones Clase I, II, III Div 1 y normas internacionales ATEX / IECEx.',
    category: 'Seguridad Industrial',
    icon: 'Sparkles',
    imageUrl: '/images/banner-fulton.jpg',
    features: ['Marca líder Fulton certificada', 'Certificación ATEX / HazLoc / IECEx', 'Resistente a impactos y sumergible IP67', 'Haz de luz concentrado de alta potencia'],
    basePrice: 650000,
    duration: 'Disponibilidad inmediata',
  },
  {
    id: 'srv-9',
    slug: 'absorbentes-para-derrames',
    title: 'Absorbentes para Derrames',
    shortDesc: 'Kits y materiales absorbentes para contingencias ambientales de hidrocarburos y sustancias químicas.',
    fullDesc: 'Sistemas completos de respuesta rápida: paños, rollos, barreras, almohadillas y kits portátiles antiderrame para hidrocarburos, solventes y químicos agresivos en tierra y agua.',
    category: 'Control de Emergencias',
    icon: 'Droplets',
    imageUrl: '/images/banner-absorbentes-1.png',
    features: ['Absorción selectiva oleofílica e hidrofóbica', 'Kits móviles de 5 a 55 galones', 'Cumplimiento Decreto 1076 de 2015', 'Capacitación en uso y disposición'],
    basePrice: 480000,
    duration: 'Entrega inmediata',
  },
  {
    id: 'srv-10',
    slug: 'canecas-inoxidables',
    title: 'Canecas Inoxidables',
    shortDesc: 'Canecas y estaciones de reciclaje en acero inoxidable de alta durabilidad para separación de residuos.',
    fullDesc: 'Suministro e instalación de canecas, puntos ecológicos y estaciones de separación en acero inoxidable satinado y brillante (calibre 18 y 20). Diseñadas para ambientes institucionales, corporativos, hospitalarios y áreas públicas, cumpliendo con la resolución de código de colores normativo nacional.',
    category: 'Bioingeniería y Reciclaje',
    icon: 'Recycle',
    imageUrl: '/images/banner-canecas-inoxidables.jpg',
    features: ['Fabricación en acero inoxidable AISI 304 / 430', 'Puntos ecológicos de 2, 3 y 4 puestos', 'Tapas vaivén, pedal, aro y cenicero', 'Señalización según código de colores normativo'],
    basePrice: 420000,
    duration: 'Entrega e instalación inmediata',
  },
  {
    id: 'srv-11',
    slug: 'diseno-implementacion-sg-sst',
    title: 'Diseño e Implementación del SG-SST',
    shortDesc: 'Estructuración integral del Sistema de Gestión de Seguridad y Salud en el Trabajo según Decreto 1072 y Res. 0312.',
    fullDesc: 'Acompañamiento especializado en el diagnóstico inicial, diseño de políticas, objetivos, asignación de responsabilidades, identificación de peligros, evaluación y valoración de riesgos (GTC 45), conformación del COPASST o Vigía, Comité de Convivencia Laboral y planes de trabajo anuales.',
    category: 'Seguridad y Salud Laboral',
    icon: 'ShieldCheck',
    imageUrl: '/images/sg-sst-collage.jpg',
    features: [
      'Evaluación inicial y diagnóstico según estándares mínimos',
      'Matriz de identificación de peligros y valoración de riesgos GTC 45',
      'Conformación y capacitación COPASST / Vigía de Seguridad',
      'Elaboración del Plan Anual de Trabajo y cronograma de capacitaciones',
      'Políticas de Seguridad, Salud y prevención de acoso laboral',
    ],
    basePrice: 1200000,
    duration: '1 a 3 meses según tamaño de empresa',
  },
  {
    id: 'srv-12',
    slug: 'auditoria-estandares-minimos-sg-sst',
    title: 'Auditoría de Estándares Mínimos del SG-SST',
    shortDesc: 'Revisión y auditoría de cumplimiento normativo bajo los estándares mínimos de la Resolución 0312 de 2019.',
    fullDesc: 'Evaluación técnica y documental de la conformidad legal del Sistema de Gestión de Seguridad y Salud en el Trabajo. Generación de informes de auditoría, identificación de no conformidades, diseño de planes de mejoramiento y preparación para inspecciones del Ministerio del Trabajo.',
    category: 'Seguridad y Salud Laboral',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-auditoria-estandares-sgsst.jpg',
    features: [
      'Auditoría documental y en campo de los estándares mínimos Res. 0312',
      'Informe ejecutivo de hallazgos y nivel de cumplimiento porcentual',
      'Formulación del Plan de Mejoramiento con fechas y responsables',
      'Revisión por la alta dirección y preparación de soportes ante MinTrabajo',
      'Acompañamiento en radicación de autoevaluaciones anuales',
    ],
    basePrice: 950000,
    duration: '1 a 2 semanas',
  },
  {
    id: 'srv-13',
    slug: 'planes-estrategicos-seguridad-vial-pesv',
    title: 'Planes Estratégicos de Seguridad Vial (PESV)',
    shortDesc: 'Diseño, actualización y articulación del PESV bajo la Resolución 40595 de 2022 del Ministerio de Transporte.',
    fullDesc: 'Formulación y puesta en marcha del Plan Estratégico de Seguridad Vial para empresas con flotas vehiculares o personal que realiza desplazamientos misionales. Incluye diagnósticos viales, inspecciones preoperacionales, comités de seguridad vial, planes de mantenimiento vehicular y capacitación a conductores.',
    category: 'Seguridad y Salud Laboral',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-pesv.jpg',
    features: [
      'Diagnóstico de flota y caracterización de desplazamientos misionales',
      'Estructuración del PESV según nivel (Básico, Estándar, Avanzado)',
      'Protocolos de inspección preoperacional técnico-mecánica diaria',
      'Capacitación integral en manejo defensivo y seguridad vial',
      'Articulación metodológica directa con el SG-SST de la empresa',
    ],
    basePrice: 1500000,
    duration: '2 a 4 semanas',
  },
  {
    id: 'srv-14',
    slug: 'planes-saneamiento-basico-empresarial',
    title: 'Planes de Saneamiento Básico Empresarial',
    shortDesc: 'Programas de limpieza y desinfección, manejo integral de plagas, residuos sólidos y abastecimiento de agua potable.',
    fullDesc: 'Diseño y puesta en marcha de los cuatro programas obligatorios del Plan de Saneamiento Básico: Programa de Limpieza y Desinfección, Programa de Control Integral de Plagas (MIP), Programa de Manejo de Residuos Sólidos y Líquidos, y Programa de Calidad y Abastecimiento de Agua Potable, asegurando cumplimiento sanitario ante Secretarías de Salud e INVIMA.',
    category: 'Seguridad y Salud Laboral',
    icon: 'Sparkles',
    imageUrl: '/images/banner-saneamiento-basico.jpg',
    features: [
      'Programa de Limpieza y Desinfección con fichas técnicas y dosificaciones',
      'Programa de Control Integral de Plagas y roedores (MIP)',
      'Programa de Abastecimiento de Agua y lavado de tanques certificado',
      'Programa de Gestión y Separación de Residuos Sólidos',
      'Formatos de registro y verificación para visitas de inspección sanitaria',
    ],
    basePrice: 1100000,
    duration: '1 a 3 semanas',
  },
  {
    id: 'srv-15',
    slug: 'gestion-integral-residuos-pgirs',
    title: 'Gestión Integral de Residuos (PGIRS)',
    shortDesc: 'Diseño, actualización y ejecución del Plan de Gestión Integral de Residuos Sólidos institucionales y peligrosos.',
    fullDesc: 'Asesoría técnica y normativa en la formulación, implementación y seguimiento del PGIRS y PGIRASA (residuos hospitalarios y similares). Incluye diagnóstico de generación, plan de segregación en la fuente con código de colores nacional, adecuación de centros de acopio temporal, trazabilidad con gestores autorizados y reportes anuales ante las autoridades ambientales (RUA / RESPEL).',
    category: 'Consultoría Ambiental',
    icon: 'Recycle',
    imageUrl: '/images/banner-pgirs.png',
    features: [
      'Diagnóstico y caracterización cuantitativa y cualitativa de residuos',
      'Elaboración del documento técnico PGIRS bajo normativa ambiental vigente',
      'Protocolo de segregación en la fuente, rotulado y hojas de seguridad',
      'Diseño y señalización técnica del centro de almacenamiento temporal',
      'Reporte y seguimiento ante el Registro de Generadores de Residuos Peligrosos (RESPEL)',
    ],
    basePrice: 1300000,
    duration: '2 a 4 semanas',
  },
  {
    id: 'srv-16',
    slug: 'planes-emergencia-derrames-hidrocarburos-pec',
    title: 'Planes de Emergencia por Derrames de Hidrocarburos (PEC)',
    shortDesc: 'Planes de Contingencia para el manejo y control de derrames de hidrocarburos y sustancias nocivas (Decreto 1076 / 321).',
    fullDesc: 'Estructuración integral del Plan de Emergencia y Contingencia (PEC) para almacenamiento, transporte y manipulación de hidrocarburos y sustancias químicas peligrosas. Incluye análisis de vulnerabilidad, cálculo del potencial de derrame, definición de niveles de respuesta (Tier 1, 2 y 3), conformación de brigadas de atención ambiental y diseño de simulacros prácticos.',
    category: 'Consultoría Ambiental',
    icon: 'Waves',
    imageUrl: '/images/banner-absorbentes-3.png',
    features: [
      'Identificación de escenarios de riesgo y modelación de dispersión',
      'Protocolos operativos normalizados (PON) para contención y absorción rápida',
      'Dimensionamiento de kits antiderrame e insumos requeridos',
      'Conformación, capacitación y entrenamiento de brigadas de control de derrames',
      'Articulación con el Sistema Nacional de Gestión del Riesgo de Desastres',
    ],
    basePrice: 1600000,
    duration: '2 a 3 semanas',
  },
  {
    id: 'srv-17',
    slug: 'sistema-gestion-ambiental-sga',
    title: 'Sistema de Gestión Ambiental (SGA)',
    shortDesc: 'Diseño e implementación de Sistemas de Gestión Ambiental basados en la norma internacional ISO 14001:2015.',
    fullDesc: 'Acompañamiento especializado en la estructuración e implementación del Sistema de Gestión Ambiental (SGA) bajo el estándar ISO 14001:2015. Identificación y evaluación de aspectos e impactos ambientales significativos, matriz de requisitos legales ambientales, formulación de programas de gestión ambiental (ahorro de agua, energía y materias primas) y preparación para auditorías de certificación.',
    category: 'Consultoría Ambiental',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-sistema-gestion-ambiental-sga.jpg',
    features: [
      'Matriz de identificación y valoración de aspectos e impactos ambientales',
      'Matriz de normatividad y requisitos legales ambientales aplicables',
      'Programas de gestión: Uso eficiente y ahorro de agua (PUEAA) y energía',
      'Indicadores de desempeño ambiental y huella de carbono corporativa',
      'Auditorías internas previas a la certificación ISO 14001:2015',
    ],
    basePrice: 1800000,
    duration: '2 a 4 meses',
  },
  {
    id: 'srv-18',
    slug: 'auditoria-ambiental',
    title: 'Auditoría Ambiental',
    shortDesc: 'Diagnóstico integral de conformidad legal ambiental y planes de cumplimiento ante autoridades (CAR, ANLA, Secretarías).',
    fullDesc: 'Evaluación técnica minuciosa del estado de cumplimiento ambiental de las instalaciones, procesos y operaciones de su empresa. Verificación de permisos de vertimientos, concesiones de aguas, emisiones atmosféricas, licencias ambientales, salvoconductos y planes de manejo, con entrega de matriz de brechas legales y plan de acción preventivo.',
    category: 'Consultoría Ambiental',
    icon: 'ShieldCheck',
    imageUrl: '/images/banner-auditoria-ambiental.jpg',
    features: [
      'Inspección en sitio y revisión documental de permisos y autorizaciones ambientales',
      'Verificación de cumplimiento de resoluciones y autos de la autoridad ambiental',
      'Matriz de hallazgos, no conformidades y riesgos sancionatorios',
      'Plan de acción correctivo y preventivo con cronograma de cierre',
      'Acompañamiento técnico en visitas de inspección de la CAR o autoridad competente',
    ],
    basePrice: 1200000,
    duration: '1 a 2 semanas',
  },
  {
    id: 'srv-19',
    slug: 'estibas-antiderrame',
    title: 'Estibas Antiderrame',
    shortDesc: 'Plataformas y estibas de contención secundaria en polietileno de alta densidad (HDPE) para tambores y canecas.',
    fullDesc: 'Estibas modulares y tarimas de contención diseñadas para el almacenamiento seguro de tambores de 55 galones, tanques IBC / tote y recipientes con sustancias químicas o hidrocarburos. Fabricadas en polietileno 100% virgen resistente a la corrosión química y rayos UV, con rejillas antideslizantes removibles y tapón de drenaje para fácil limpieza. Cumplimiento normativo EPA 40 CFR 264.175 y estándares SPCC.',
    category: 'Contención',
    icon: 'Layers',
    imageUrl: '/images/banner-estibas-antiderrame-1.png',
    features: [
      'Capacidad para 1, 2 y 4 tambores y contenedores IBC',
      'Fabricadas en polietileno de alta densidad (HDPE) resistente a ácidos y solventes',
      'Rejilla superior desmontable para inspección y lavado rápido',
      'Diseño encajable para fácil manipulación con montacargas o estibador',
      'Cumple requerimientos de contención secundaria EPA y OSHA',
    ],
    basePrice: 650000,
    duration: 'Disponibilidad inmediata / Envíos nacionales',
  },
  {
    id: 'srv-20',
    slug: 'barreras-de-contencion',
    title: 'Barreras de Contención',
    shortDesc: 'Barreras flotantes y mecánicas para confinamiento y control de hidrocarburos en cuerpos de agua y zonas terrestres.',
    fullDesc: 'Barreras de contención oleofílicas, flotantes marinas y fluviales con flotadores cilíndricos de espuma de célula cerrada y faldón lastrado con cadena de acero galvanizado. Esenciales para la protección de tomas de agua, puertos, ríos y lagunas ante fugas de hidrocarburos o sedimentos. Disponibles en secciones de 15 y 30 metros con acoples rápidos universales.',
    category: 'Contención',
    icon: 'Waves',
    imageUrl: '/images/banner-barreras-contencion-1.png',
    features: [
      'Tejido de poliéster recubierto en PVC resistente a hidrocarburos y rayos UV',
      'Faldón sumergido con lastre continuo para máxima estabilidad en corriente',
      'Conectores rápidos de aluminio tipo ASTM para acople ilimitado',
      'Despliegue rápido para emergencias en muelles, ríos y canales',
      'Alta flotabilidad y resistencia a corrientes y oleaje',
    ],
    basePrice: 1250000,
    duration: 'Disponibilidad inmediata',
  },
  {
    id: 'srv-21',
    slug: 'geomembranas',
    title: 'Geomembranas',
    shortDesc: 'Láminas impermeables de polietileno (HDPE / LLDPE) para revestimiento de reservorios, lagunas y rellenos.',
    fullDesc: 'Suministro e instalación termofusionada de geomembranas de polietileno de alta y baja densidad (HDPE/LLDPE) en calibres de 30 a 60 mils (0.75 mm a 1.5 mm). Solución definitiva para la impermeabilización de reservorios de agua agrícola, lagunas de oxidación, plantas de tratamiento PTAR, lixiviados de rellenos sanitarios y biodigestores. Garantía de estanqueidad y resistencia química certificada.',
    category: 'Contención',
    icon: 'Layers',
    imageUrl: '/images/banner-geomembranas-1.png',
    features: [
      'Resistencia superior a químicos agresivos, lixiviados y rayos UV',
      'Instalación en campo con equipo técnico de cuña caliente y extrusión',
      'Pruebas de control de calidad no destructivas (presión de aire y chispero)',
      'Excelente elasticidad y adaptabilidad a irregularidades del terreno',
      'Cumple norma internacional GRI-GM13 / ASTM',
    ],
    basePrice: 1850000,
    duration: 'Suministro inmediato / Instalación según área en m²',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'residencia-bosque-alto',
    title: 'Remodelación Paisajística Bosque Alto',
    category: 'Residencial',
    client: 'Familia Restrepo Cadavid',
    location: 'Rionegro, Antioquia',
    area: '620 m²',
    year: '2025',
    summary: 'Transformación integral de un terreno con pendientes pronunciadas en un jardín escalonado con especies nativas y zona de descanso.',
    challenge: 'El terreno presentaba severa erosión por escorrentía superficial y suelo arcilloso saturado en épocas de lluvia.',
    solution: 'Se implementaron terrazas de contención con gaviones de piedra natural, drenajes profundos y siembra de gramíneas de arraigo profundo.',
    results: [
      'Control total de la erosión en taludes del 35%',
      'Recuperación de 3 fuentes hídricas secundarias',
      'Creación de un sendero ecológico y fogatero exterior'
    ],
    coverImage: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'proj-2',
    slug: 'complejo-biomax-corporate',
    title: 'Parque Empresarial BioMax Eco-Lounge',
    category: 'Comercial',
    client: 'Inversiones Corporativas BioMax',
    location: 'Chía, Cundinamarca',
    area: '2.400 m²',
    year: '2025',
    summary: 'Diseño paisajístico corporativo con certificación sostenible y espacios de co-working al aire libre.',
    challenge: 'Optimizar el consumo hídrico del parque empresarial manteniendo un paisajismo exuberante de bajo mantenimiento.',
    solution: 'Instalación de sistema de riego con reuso de aguas lluvias tratadas y diseño xeropaisajístico con especies melíferas.',
    results: [
      'Reducción de consumo de agua potable en un 52%',
      'Aumento del 60% en polinización de abejas nativas',
      'Certificación LEED Silver para el complejo'
    ],
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'proj-3',
    slug: 'hacienda-la-montana',
    title: 'Restauración Silvopastoril & Praderas Nativas',
    category: 'Rural',
    client: 'Agropecuaria San Francisco',
    location: 'La Ceja, Antioquia',
    area: '5.800 m²',
    year: '2024',
    summary: 'Recuperación de praderas degradadas y creación de corredores biológicos florales.',
    challenge: 'Suelo compactado por ganadería extensiva con baja permeabilidad y pérdida de capa orgánica vegetal.',
    solution: 'Subsolado mecánico, incorporación de compost microbiológico y siembra de árboles forrajeros y cercas vivas.',
    results: [
      'Regeneración del estrato humífero en un 28%',
      'Establecimiento de 450 árboles nativos en cerramientos',
      'Atracción de más de 30 especies de aves silvestres'
    ],
    coverImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'proj-4',
    slug: 'skyview-terrazas-verdes',
    title: 'Jardines Colgantes & Cubierta SkyView',
    category: 'Terrazas y Muros',
    client: 'Torre Residencial Altos del Parque',
    location: 'Bogotá D.C.',
    area: '380 m²',
    year: '2025',
    summary: 'Muro vegetal de 12 metros de altura y terraza ajardinada comunitaria con vista panorámica a la ciudad.',
    challenge: 'Restricción de peso estructural en la losa de cubierta y vientos de alta velocidad.',
    solution: 'Uso de sustratos volcánicos ultralivianos y paneles modulares con especies perennes resistentes a fuertes corrientes de aire.',
    results: [
      'Aislamiento térmico superior que redujo en 3°C la temperatura del ático',
      'Sistema de riego recirculante con residuo cero',
      'Premio Nacional de Diseño de Paisaje Urbano 2025'
    ],
    coverImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80',
    afterImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ing. Carlos E. Restrepo',
    role: 'Gerente de Infraestructura',
    companyOrLocation: 'Parque Industrial Las Américas',
    rating: 5,
    quote: 'El nivel de profesionalismo de Gardon superó nuestras expectativas corporativas. Su equipo no solo rediseñó 4.000 m² de zonas verdes, sino que implementó un riego por goteo con sensores IoT que redujo nuestra factura de agua en un 44%. Cumplimiento riguroso de normativas y tiempos.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    verified: true,
  },
  {
    id: 'test-2',
    name: 'Dra. Marcela Gómez',
    role: 'Propietaria Residencia',
    companyOrLocation: 'Condominio Encenillo, La Calera',
    rating: 5,
    quote: 'Queríamos un jardín que respetara la vegetación nativa de la sabana y resistiera el frío nocturno. Desde la presentación del modelo 3D supimos que estábamos en manos expertas. El resultado es mágico: cascadas de piedra, orquídeas y una iluminación nocturna encantadora.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    verified: true,
  },
  {
    id: 'test-3',
    name: 'Arq. Alejandro Villamizar',
    role: 'Director de Proyectos Bioclimáticos',
    companyOrLocation: 'Habitat & Diseño S.A.',
    rating: 5,
    quote: 'Como arquitecto, la precisión técnica en drenajes, taludes y muros verdes es innegociable. Gardon entrega memorias de cálculo, planos as-built y un servicio post-entrega impecable. Son nuestros aliados estratégicos en todos los proyectos de alta gama.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    verified: true,
  },
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico & Asesoría Inicial',
    desc: 'Visita técnica o telemática para evaluar condiciones del suelo, asoleamiento, topografía y necesidades de uso.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Propuesta de Diseño & Renders 3D',
    desc: 'Elaboración de planos paisajísticos fotorealistas, selección botánica y cotización con desglose transparente.',
    icon: 'Layers',
  },
  {
    step: '03',
    title: 'Ejecución & Siembra Especializada',
    desc: 'Preparación de terreno, enmiendas orgánicas, instalación de riego, hardscaping y siembra de ejemplares sanos.',
    icon: 'Sprout',
  },
  {
    step: '04',
    title: 'Entrega, Garantía & Disfrute',
    desc: 'Pruebas hidráulicas, manual de cuidados personalizados y plan de acompañamiento para garantizar el arraigo.',
    icon: 'CheckCircle2',
  },
];

export const COMPANY_STATS = [
  { value: '18+', label: 'Años de Trayectoria', detail: 'Fundada en 2008' },
  { value: '450+', label: 'Proyectos Entregados', detail: '100% a satisfacción' },
  { value: '1.2M', label: 'm² Intervenidos', detail: 'En 6 departamentos' },
  { value: '98.6%', label: 'Índice de Aprobación', detail: 'Calificación de clientes' },
];
