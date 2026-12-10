import { randomUUID } from 'crypto';
import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import { serviceCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const category = searchParams.get('category')?.trim();
    const includeInactive = searchParams.get('includeInactive') === 'true';

    let canSeeInactive = false;
    if (includeInactive) {
      const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
      canSeeInactive = auth.authorized;
    }

    const { page, limit, from, to } = parsePagination(searchParams);
    let query = sb
      .from('services')
      .select('*', { count: 'exact' })
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true })
      .range(from, to);

    if (!canSeeInactive) {
      query = query.eq('is_active', true);
    }
    if (category) {
      query = query.eq('category', category);
    }

    const { data, error, count } = await query;
    if (error) {
      return fail(error.message, 500);
    }

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/services error:', err);
    return fail('Error al consultar servicios', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = serviceCreateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de servicio inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const id = parsed.data.id || `srv-${randomUUID().slice(0, 8)}`;
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('services')
      .insert({ ...parsed.data, id })
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'CREATE_SERVICE',
      entityType: 'service',
      entityId: data.id,
      details: { slug: data.slug, title: data.title },
      ipAddress: getClientIp(request),
    });

    return created(data, 'Servicio registrado correctamente');
  } catch (err) {
    console.error('POST /api/services error:', err);
    return fail('Error al registrar el servicio', 500);
  }
}
