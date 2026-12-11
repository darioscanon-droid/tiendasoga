import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { customerUpdateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor', 'client']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('customers')
      .select('*, quotations(*)')
      .eq('id', params.id)
      .maybeSingle();

    if (error) return fail(error.message, 500);
    if (!data) return fail('Cliente no encontrado', 404);

    if (auth.actor.role === 'client' && data.user_id !== auth.actor.user.id) {
      return fail('Acceso denegado a este cliente', 403);
    }

    return ok(data);
  } catch (err) {
    console.error('GET /api/customers/[id] error:', err);
    return fail('Error al consultar el cliente', 500);
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = customerUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de cliente inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('customers')
      .update(parsed.data)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_CUSTOMER',
      entityType: 'customer',
      entityId: params.id,
      details: parsed.data,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/customers/[id] error:', err);
    return fail('Error al actualizar el cliente', 500);
  }
}
