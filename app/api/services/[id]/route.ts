import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { serviceUpdateSchema } from '@/lib/schemas/backend';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = serviceUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de servicio inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('services')
      .update(parsed.data)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_SERVICE',
      entityType: 'service',
      entityId: params.id,
      details: parsed.data,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/services/[id] error:', err);
    return fail('Error al actualizar el servicio', 500);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { error } = await sb.from('services').delete().eq('id', params.id);
    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'DELETE_SERVICE',
      entityType: 'service',
      entityId: params.id,
      ipAddress: getClientIp(request),
    });

    return ok({ id: params.id, deleted: true });
  } catch (err) {
    console.error('DELETE /api/services/[id] error:', err);
    return fail('Error al eliminar el servicio', 500);
  }
}
