import { randomUUID } from 'crypto';
import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import { categoryCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const includeInactive = searchParams.get('includeInactive') === 'true';

    let canSeeInactive = false;
    if (includeInactive) {
      const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
      canSeeInactive = auth.authorized;
    }

    const { page, limit, from, to } = parsePagination(searchParams);
    let query = sb
      .from('categories')
      .select('*', { count: 'exact' })
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .range(from, to);

    if (!canSeeInactive) {
      query = query.eq('is_active', true);
    }

    const { data, error, count } = await query;
    if (error) {
      return fail(error.message, 500);
    }

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/categories error:', err);
    return fail('Error al consultar categorías', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = categoryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de categoría inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const id = parsed.data.id || `cat-${randomUUID().slice(0, 8)}`;
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('categories')
      .insert({ ...parsed.data, id })
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'CREATE_CATEGORY',
      entityType: 'category',
      entityId: data.id,
      details: { slug: data.slug, name: data.name },
      ipAddress: getClientIp(request),
    });

    return created(data, 'Categoría creada correctamente');
  } catch (err) {
    console.error('POST /api/categories error:', err);
    return fail('Error al crear la categoría', 500);
  }
}
