import { randomUUID } from 'crypto';
import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import { productCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const search = searchParams.get('q')?.trim();
    const category = searchParams.get('category')?.trim();
    const categoryId = searchParams.get('categoryId')?.trim();
    const featured = searchParams.get('featured');
    const includeInactive = searchParams.get('includeInactive') === 'true';

    let canSeeInactive = false;
    if (includeInactive) {
      const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
      canSeeInactive = auth.authorized;
    }

    const { page, limit, from, to } = parsePagination(searchParams);
    let query = sb
      .from('products')
      .select('*, product_images(*)', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (!canSeeInactive) {
      query = query.eq('is_active', true);
    }
    if (category) {
      query = query.eq('category', category);
    }
    if (categoryId) {
      query = query.eq('category_id', categoryId);
    }
    if (featured === 'true') {
      query = query.eq('is_featured', true);
    }
    if (search) {
      const safeSearch = search.replace(/[%_,]/g, '');
      query = query.or(`title.ilike.%${safeSearch}%,sku.ilike.%${safeSearch}%,short_desc.ilike.%${safeSearch}%`);
    }

    const { data, error, count } = await query;
    if (error) {
      return fail(error.message, 500);
    }

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/products error:', err);
    return fail('Error al consultar productos', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    if (typeof body.sku === 'string' && !body.sku.trim()) {
      body.sku = null;
    }
    const parsed = productCreateSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const summary = Object.entries(fieldErrors)
        .map(([k, v]) => `${k}: ${(v || []).join(', ')}`)
        .join(' | ');
      return fail(`Datos de producto inválidos (${summary})`, 422, fieldErrors);
    }

    const id = parsed.data.id || `prd-${randomUUID().slice(0, 8)}`;
    const sb = getSupabaseAdmin();

    // Auto-deduplicate slug so creating products with similar titles never fails
    let finalSlug = parsed.data.slug;
    const { data: existingSlug } = await sb
      .from('products')
      .select('id')
      .eq('slug', finalSlug)
      .maybeSingle();
    if (existingSlug) {
      finalSlug = `${finalSlug}-${id.replace(/^prd-/, '').slice(0, 6)}`;
    }

    const cleanSku = parsed.data.sku?.trim() ? parsed.data.sku.trim() : null;
    if (cleanSku) {
      const { data: existingSku } = await sb
        .from('products')
        .select('id, title')
        .eq('sku', cleanSku)
        .maybeSingle();
      if (existingSku) {
        return fail(
          `El SKU "${cleanSku}" ya está registrado en el producto "${existingSku.title}". Use otro SKU o déjelo vacío.`,
          400
        );
      }
    }

    const metaDatasheet =
      typeof parsed.data.metadata?.datasheet_url === 'string' && parsed.data.metadata.datasheet_url.trim()
        ? parsed.data.metadata.datasheet_url.trim()
        : null;

    const { data, error } = await sb
      .from('products')
      .insert({
        ...parsed.data,
        id,
        slug: finalSlug,
        sku: cleanSku,
        ficha_tecnica_url: parsed.data.ficha_tecnica_url || metaDatasheet,
      })
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    const metaImages = Array.isArray(parsed.data.metadata?.images)
      ? (parsed.data.metadata!.images as unknown[])
          .map((u) => String(u || '').trim())
          .filter(Boolean)
      : [];
    if (metaImages.length > 0) {
      try {
        await sb.from('product_images').insert(
          metaImages.map((url, idx) => ({
            product_id: data.id,
            url,
            alt_text: data.title || '',
            is_primary: idx === 0,
            sort_order: idx,
          }))
        );
      } catch {
        // metadata.images remains the source of truth if product_images insert fails
      }
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'CREATE_PRODUCT',
      entityType: 'product',
      entityId: data.id,
      details: { slug: data.slug, title: data.title, sku: data.sku },
      ipAddress: getClientIp(request),
    });

    return created(data, 'Producto registrado correctamente');
  } catch (err) {
    console.error('POST /api/products error:', err);
    return fail('Error al registrar el producto', 500);
  }
}
