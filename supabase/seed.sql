-- ==============================================================================
-- SEED INICIAL: CATÁLOGO DE PRODUCTOS Y SERVICIOS TIENDA SOGA
-- ==============================================================================

INSERT INTO public.products (id, slug, title, category, badge, short_desc, full_desc, image_url, ficha_tecnica_url, base_price)
VALUES
  (
    'prod-solar-kits',
    'kits-solares-autonomos-hibridos',
    'Kits Solares Autónomos e Híbridos',
    'Línea Solar',
    'Más Vendido',
    'Sistemas completos con paneles, inversor y almacenamiento para autogeneración en zonas aisladas o comerciales.',
    'Kits solares integrales desde 1kW hasta 10kW con paneles monocristalinos bifaciales, controlador MPPT, inversor onda pura y banco de baterías.',
    '/images/kit-solar-1kw/kit-1kw-1.png',
    '/docs/ficha-tecnica-kit-solar-1kw.pdf',
    0
  ),
  (
    'prod-solar-paneles',
    'paneles-solares-fotovoltaicos',
    'Paneles Solares Fotovoltaicos Tier-1',
    'Línea Solar',
    'Alta Eficiencia',
    'Paneles monocristalinos y bifaciales de hasta 720W con garantía lineal de generación.',
    'Módulos fotovoltaicos N-Type i-TOPCon de alta eficiencia certificados para proyectos residenciales, comerciales e industriales.',
    '/images/panel-solar-bifacial-720w.png',
    '/docs/ficha-tecnica-panel-solar-bifacial-720w.pdf',
    0
  ),
  (
    'prod-solar-lamparas',
    'lamparas-solares-alumbrado-publico',
    'Lámparas y Luminarias Solares All-in-One',
    'Línea Solar',
    'Alumbrado Público Autónomo',
    'Luminarias solares LED autónomas para parqueaderos, perímetros industriales, condominios, vías rurales y parques.',
    'Luminarias solares con panel monocristalino integrado, batería LiFePO4 y protección IP65/IP66.',
    '/images/banner-lamparas-solares.png',
    NULL,
    380000
  )
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  image_url = EXCLUDED.image_url,
  ficha_tecnica_url = EXCLUDED.ficha_tecnica_url;

INSERT INTO public.services (id, slug, title, category, short_desc, full_desc, icon_name, image_url, base_price, duration, sort_order)
VALUES
  ('srv-1', 'sg-sst-seguridad-salud-laboral', 'SG-SST - Seguridad y Salud Laboral', 'Consultoría SST', 'Diseño, implementación y auditoría del Sistema de Gestión de Seguridad y Salud en el Trabajo.', 'Acompañamiento integral bajo Decreto 1072 de 2015 y Resolución 0312 de 2019.', 'ShieldAlert', '/images/sg-sst-collage.jpg', 1800000, '2 a 6 semanas', 1),
  ('srv-3', 'tratamiento-de-aguas', 'Tratamiento de Aguas', 'Ingeniería Hídrica', 'Plantas PTAR, PTAP, potabilización y reutilización de aguas residuales e industriales.', 'Diseño, mantenimiento e interventoría para plantas PTAR y PTAP.', 'Droplets', '/images/banner-tratamiento-aguas-hd.png', 2800000, '1 a 4 semanas', 2),
  ('srv-7', 'gabinetes-seguridad', 'Gabinetes de Seguridad', 'Seguridad Industrial', 'Almacenamiento certificado FM / OSHA para sustancias inflamables, corrosivas y químicos peligrosos.', 'Suministro e instalación de gabinetes certificados con contención antiderrame.', 'ShieldCheck', '/images/banner-gabinetes-seguridad.jpg', 3200000, 'Entrega inmediata', 3)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  image_url = EXCLUDED.image_url;
