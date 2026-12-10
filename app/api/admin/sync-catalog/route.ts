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

    // 1. Seed default categories (non-destructive)
    const defaultCategories = [
      { id: 'cat-solar', slug: 'energia-solar', name: 'Energía Solar', description: 'Paneles, kits y luminarias solares LED', is_active: true, sort_order: 1 },
      { id: 'cat-ambiental', slug: 'gestion-ambiental', name: 'Gestión Ambiental & PGIRS', description: 'Asesoría ambiental, saneamiento y tratamiento de aguas', is_active: true, sort_order: 2 },
      { id: 'cat-sst', slug: 'seguridad-industrial-sst', name: 'Seguridad Industrial & SG-SST', description: 'Equipos de contención, barreras, linternas y SG-SST', is_active: true, sort_order: 3 },
      { id: 'cat-reciclaje', slug: 'reciclaje-bioingenieria', name: 'Reciclaje & Bioingeniería', description: 'Canecas inoxidables, contenedores HDPE y puntos ecológicos', is_active: true, sort_order: 4 },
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
        category_id: p.category.toLowerCase().includes('solar') ? 'cat-solar' : 'cat-sst',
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
        category_id: 'cat-solar',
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
