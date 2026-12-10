import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';

export const dynamic = 'force-dynamic';

const updateUserSchema = z.object({
  userId: z.string().uuid(),
  role: z.enum(['admin', 'editor', 'client', 'viewer']).optional(),
  is_active: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('profiles')
      .select('id, email, full_name, role, is_active, created_at, updated_at')
      .order('created_at', { ascending: false });

    if (error) return fail(error.message, 500);
    return ok(data || []);
  } catch (err) {
    console.error('GET /api/auth/users error:', err);
    return fail('Error al listar usuarios', 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    if (parsed.data.userId === auth.actor.user.id && parsed.data.role && parsed.data.role !== 'admin') {
      return fail('No puede degradar su propio rol de administrador.', 400);
    }

    const sb = getSupabaseAdmin();
    const updatePayload: Record<string, unknown> = {};
    if (parsed.data.role !== undefined) updatePayload.role = parsed.data.role;
    if (parsed.data.is_active !== undefined) updatePayload.is_active = parsed.data.is_active;

    const { data, error } = await sb
      .from('profiles')
      .update(updatePayload)
      .eq('id', parsed.data.userId)
      .select('id, email, full_name, role, is_active, updated_at')
      .single();

    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_USER_PERMISSIONS',
      entityType: 'profile',
      entityId: parsed.data.userId,
      details: updatePayload,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/auth/users error:', err);
    return fail('Error al actualizar permisos de usuario', 500);
  }
}
