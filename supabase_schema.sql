-- ==============================================================================
-- SCHEMA SUPABASE: TIENDA SOGA - COTIZACIONES & CLIENTES (LEADS)
-- ==============================================================================

-- 1. Habilitar extensión para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Crear tabla de Leads (Solicitudes de Cotización y Visita Técnica)
CREATE TABLE IF NOT EXISTS public.leads (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_id TEXT NOT NULL,
    address TEXT NOT NULL,
    property_type TEXT DEFAULT 'residential',
    estimated_area_m2 NUMERIC DEFAULT 0,
    message TEXT NOT NULL,
    privacy_accepted BOOLEAN NOT NULL DEFAULT true,
    status TEXT NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    assigned_to TEXT,
    internal_notes TEXT
);

-- 3. Crear índices de búsqueda rápida
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON public.leads (email);

-- 4. Habilitar Row Level Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 5. Políticas de Acceso:
-- A) Permitir inserción anónima para que los clientes desde la web envíen cotizaciones
CREATE POLICY "Permitir inserción pública de cotizaciones" 
ON public.leads FOR INSERT 
TO anon, authenticated
WITH CHECK (true);

-- B) Permitir lectura, actualización y eliminación al rol de servicio / administradores
CREATE POLICY "Permitir lectura y gestión a servicio y administradores" 
ON public.leads FOR ALL 
TO service_role, authenticated
USING (true)
WITH CHECK (true);

-- 6. Insertar registros de prueba iniciales
INSERT INTO public.leads (
    id, full_name, email, phone, service_id, address, property_type, estimated_area_m2, message, status, internal_notes
) VALUES 
(
    'RAD-2026-001', 
    'Carlos Mendoza', 
    'carlos.mendoza@empresa.com.co', 
    '+57 315 220 4455', 
    'srv-4', 
    'Km 8 Vía Las Palmas, Medellín', 
    'commercial', 
    850, 
    'Requerimos cotización e instalación de kit solar fotovoltaico on-grid para reducción de consumo energético industrial.', 
    'IN_REVIEW', 
    'Contacto inicial muy interesado en paneles monocristalinos.'
),
(
    'RAD-2026-002', 
    'Marcela Gómez', 
    'marcela.gomez@gmail.com', 
    '+57 320 890 1122', 
    'srv-7', 
    'Calle 2 No. 25A- 55 BOGOTA', 
    'industrial', 
    120, 
    'Cotización para 3 gabinetes de seguridad certificados para inflamables y líquidos corrosivos.', 
    'NEW', 
    NULL
)
ON CONFLICT (id) DO NOTHING;
