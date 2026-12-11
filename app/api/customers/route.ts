import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import { customerCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor', 'client']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const { page, limit, from, to } = parsePagination(searchParams);
    const search = searchParams.get('q')?.trim();

    let query = sb
      .from('customers')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    // Clients can only query their own customer profile
    if (auth.actor.role === 'client') {
      query = query.eq('user_id', auth.actor.user.id);
    } else if (search) {
      const safeSearch = search.replace(/[%_,]/g, '');
      query = query.or(
        `full_name.ilike.%${safeSearch}%,company_name.ilike.%${safeSearch}%,email.ilike.%${safeSearch}%,document_number.ilike.%${safeSearch}%`
      );
    }

    const { data, error, count } = await query;
    if (error) {
      return fail(error.message, 500);
    }

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/customers error:', err);
    return fail('Error al consultar clientes', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = customerCreateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de cliente inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('customers')
      .insert(parsed.data)
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'CREATE_CUSTOMER',
      entityType: 'customer',
      entityId: data.id,
      details: { full_name: data.full_name, email: data.email },
      ipAddress: getClientIp(request),
    });

    return created(data, 'Cliente registrado correctamente');
  } catch (err) {
    console.error('POST /api/customers error:', err);
    return fail('Error al registrar el cliente', 500);
  }
}
