import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { PRODUCTS_DATA, SERVICES_DATA } from '@/lib/data/initial-data';
import { SOLAR_VARIANT_DATA } from '@/lib/data/solar-catalog-data';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();

    // 1. Seed all SOGA product & service categories (non-destructive)
    const defaultCategories = [
      { id: 'cat-linea-solar', slug: 'linea-solar', name: 'Línea Solar', description: 'Generación fotovoltaica y transición energética sostenible.', is_active: true, sort_order: 1 },
      { id: 'cat-paneles-solares', slug: 'paneles-solares', name: 'Paneles Solares', description: 'Módulos fotovoltaicos monocristalinos y kits de generación.', is_active: true, sort_order: 2 },
      { id: 'cat-kit-solar', slug: 'kit-solar', name: 'Kit Solar', description: 'Kits solares autónomos e híbridos completos.', is_active: true, sort_order: 3 },
      { id: 'cat-lamparas-solares', slug: 'lamparas-solares', name: 'Lámparas Solares', description: 'Luminarias y reflectores solares LED para alumbrado público e industrial.', is_active: true, sort_order: 4 },
      { id: 'cat-linea-ecologica', slug: 'linea-ecologica', name: 'Línea Ecológica', description: 'Insumos y productos biológicos biodegradables amigables con el medio ambiente.', is_active: true, sort_order: 5 },
      { id: 'cat-contencion-ambiental', slug: 'linea-contencion-ambiental', name: 'Línea Contención Ambiental', description: 'Bioingeniería de taludes, geomallas y control de erosión.', is_active: true, sort_order: 6 },
      { id: 'cat-estibas-antiderrame', slug: 'estibas-antiderrame', name: 'Estibas Antiderrame', description: 'Estibas antiderrame de alta resistencia para contención de líquidos.', is_active: true, sort_order: 7 },
      { id: 'cat-barreras-contencion', slug: 'barreras-de-contencion', name: 'Barreras de Contención', description: 'Barreras oleofílicas y de contención para cuerpos de agua y derrames.', is_active: true, sort_order: 8 },
      { id: 'cat-geomembranas', slug: 'geomembranas', name: 'Geomembranas', description: 'Geomembranas impermeables para contención industrial y ambiental.', is_active: true, sort_order: 9 },
      { id: 'cat-linternas-fulton', slug: 'linternas-antiexplosion-fulton', name: 'Linternas Antiexplosión Fulton', description: 'Linternas industriales Fulton intrínsecamente seguras con certificación HazLoc.', is_active: true, sort_order: 10 },
      { id: 'cat-limpieza-verde', slug: 'limpieza-verde', name: 'Limpieza Verde', description: 'Protocolos ecológicos con insumos biodegradables libres de químicos.', is_active: true, sort_order: 11 },
      { id: 'cat-tratamiento-aguas', slug: 'tratamiento-de-aguas', name: 'Tratamiento de Aguas', description: 'Purificación, biofiltración, captación de aguas lluvias y reuso.', is_active: true, sort_order: 12 },
      { id: 'cat-gabinetes-seguridad', slug: 'gabinetes-de-seguridad', name: 'Gabinetes de Seguridad', description: 'Gabinetes certificados para almacenamiento seguro de químicos e inflamables.', is_active: true, sort_order: 13 },
      { id: 'cat-absorbentes-derrames', slug: 'absorbente-para-derrames', name: 'Absorbente Para Derrames', description: 'Kits y materiales absorbentes para control de hidrocarburos.', is_active: true, sort_order: 14 },
      { id: 'cat-reciclaje', slug: 'reciclaje', name: 'Reciclaje', description: 'Economía circular, canecas inoxidables y biocompostaje.', is_active: true, sort_order: 15 },
      { id: 'cat-puntos-ecologicos', slug: 'puntos-ecologicos', name: 'Puntos Ecológicos', description: 'Puntos ecológicos y canecas en acero inoxidable para separación de residuos.', is_active: true, sort_order: 16 },
      { id: 'cat-consultoria-ambiental', slug: 'consultoria-ambiental', name: 'Consultoría Ambiental', description: 'PGIRS, PEC, Sistema de Gestión Ambiental (SGA) y Auditoría Ambiental.', is_active: true, sort_order: 17 },
      { id: 'cat-sgsst', slug: 'sg-sst-seguridad-salud-laboral', name: 'SG-SST - Seguridad y Salud Laboral', description: 'Diseño SG-SST, Auditoría Estándares Mínimos, PESV y Saneamiento Básico.', is_active: true, sort_order: 18 },
    ];
    await sb.from('categories').upsert(defaultCategories, { onConflict: 'id', ignoreDuplicates: true });

    // 2. Seed services from initial-data.ts (non-destructive)
    const servicesRows = SERVICES_DATA.map((s, idx) => ({
      id: s.id,
      slug: s.slug,
      title: s.title,
      category: s.category,
      short_desc: s.shortDesc,
      full_desc: s.fullDesc,
      icon_name: 'ShieldCheck',
      image_url: s.imageUrl,
      base_price: s.basePrice || 0,
      duration: s.duration || null,
      is_active: true,
      sort_order: idx + 1,
    }));
    await sb.from('services').upsert(servicesRows, { onConflict: 'id', ignoreDuplicates: true });

    // 3. Seed products from PRODUCTS_DATA + solar lamps configs (non-destructive)
    const productRows = [
      ...PRODUCTS_DATA.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        category: p.category,
        category_id: p.category.toLowerCase().includes('solar') ? 'cat-linea-solar' : 'cat-consultoria-ambiental',
        sku: `SOGA-${p.id.toUpperCase()}`,
        badge: p.badge || null,
        short_desc: p.shortDesc,
        full_desc: p.fullDesc,
        image_url: p.imageUrl,
        ficha_tecnica_url: null,
        base_price: 0,
        stock: 10,
        is_featured: true,
        is_active: true,
      })),
      ...SOLAR_VARIANT_DATA['lamparas-solares'].configs.map((cfg) => ({
        id: `lampara-${cfg.id}`,
        slug: `lampara-solar-${cfg.id}`,
        title: cfg.label,
        category: 'Lámparas Solares',
        category_id: 'cat-lamparas-solares',
        sku: `SOGA-LAM-${cfg.id.toUpperCase()}`,
        badge: cfg.badge || null,
        short_desc: `${cfg.uso} — ${cfg.sistema}`,
        full_desc: `${cfg.label}. Uso: ${cfg.uso}. Sistema: ${cfg.sistema}. Almacenamiento: ${cfg.almacenamiento}.`,
        image_url: cfg.image || '/images/lampara-solar-1.jpg',
        base_price: Number(cfg.price.replace(/[^0-9]/g, '')) || 0,
        stock: 15,
        is_featured: true,
        is_active: true,
      })),
    ];

    const { error: prodErr } = await sb
      .from('products')
      .upsert(productRows, { onConflict: 'id', ignoreDuplicates: true });

    if (prodErr) {
      return fail(prodErr.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'SYNC_INITIAL_CATALOG',
      entityType: 'system',
      details: {
        categories: defaultCategories.length,
        services: servicesRows.length,
        products: productRows.length,
      },
      ipAddress: getClientIp(request),
    });

    return ok({
      synced: {
        categories: defaultCategories.length,
        services: servicesRows.length,
        products: productRows.length,
      },
    });
  } catch (err) {
    console.error('POST /api/admin/sync-catalog error:', err);
    return fail('Error al sincronizar el catálogo inicial', 500);
  }
}
