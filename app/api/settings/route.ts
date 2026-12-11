import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { siteSettingUpdateSchema } from '@/lib/schemas/backend';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    const sb = getSupabaseAdmin();

    let query = sb.from('site_settings').select('*').order('key', { ascending: true });
    if (!auth.authorized) {
      query = query.eq('is_public', true);
    }

    const { data, error } = await query;
    if (error) return fail(error.message, 500);

    return ok(data || []);
  } catch (err) {
    console.error('GET /api/settings error:', err);
    return fail('Error al consultar configuración del sitio', 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = siteSettingUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Configuración inválida', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('site_settings')
      .upsert(
        {
          key: parsed.data.key,
          value: parsed.data.value,
          ...(parsed.data.description !== undefined ? { description: parsed.data.description } : {}),
          ...(parsed.data.is_public !== undefined ? { is_public: parsed.data.is_public } : {}),
          updated_by: auth.actor.user.id,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'key' }
      )
      .select('*')
      .single();

    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_SETTING',
      entityType: 'site_settings',
      entityId: parsed.data.key,
      details: parsed.data.value,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/settings error:', err);
    return fail('Error al actualizar configuración', 500);
  }
}
