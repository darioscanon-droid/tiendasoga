import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { categoryUpdateSchema } from '@/lib/schemas/backend';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = categoryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de actualización inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('categories')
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
      action: 'UPDATE_CATEGORY',
      entityType: 'category',
      entityId: params.id,
      details: parsed.data,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/categories/[id] error:', err);
    return fail('Error al actualizar la categoría', 500);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { error } = await sb.from('categories').delete().eq('id', params.id);
    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'DELETE_CATEGORY',
      entityType: 'category',
      entityId: params.id,
      ipAddress: getClientIp(request),
    });

    return ok({ id: params.id, deleted: true });
  } catch (err) {
    console.error('DELETE /api/categories/[id] error:', err);
    return fail('Error al eliminar la categoría', 500);
  }
}
