import { User } from '@supabase/supabase-js';
import { getSupabaseAdmin } from '@/lib/supabase';

export type AppRole = 'admin' | 'editor' | 'client' | 'viewer';

export interface AuthenticatedActor {
  user: User;
  role: AppRole;
}

export async function verifyRequestRole(
  authHeader: string | null,
  allowedRoles: AppRole[] = ['admin', 'editor']
): Promise<
  | { authorized: true; actor: AuthenticatedActor }
  | { authorized: false; status: 401 | 403; error: string }
> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      authorized: false,
      status: 401,
      error: 'Sesión no proporcionada. Inicie sesión para continuar.',
    };
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return { authorized: false, status: 401, error: 'Token de sesión inválido.' };
  }

  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb.auth.getUser(token);
    if (error || !data?.user) {
      return { authorized: false, status: 401, error: 'Sesión expirada o inválida.' };
    }

    const { data: profile, error: profileErr } = await sb
      .from('profiles')
      .select('role, is_active')
      .eq('id', data.user.id)
      .maybeSingle();

    if (profileErr) {
      return { authorized: false, status: 403, error: 'No se pudo verificar el perfil del usuario.' };
    }

    if (profile && !profile.is_active) {
      return { authorized: false, status: 403, error: 'Su cuenta está desactivada.' };
    }

    const role = ((profile?.role as AppRole | undefined) || 'viewer');
    if (!allowedRoles.includes(role)) {
      return {
        authorized: false,
        status: 403,
        error: 'No cuenta con permisos suficientes para esta operación.',
      };
    }

    return { authorized: true, actor: { user: data.user, role } };
  } catch (err) {
    console.error('Error verifying request role:', err);
    return { authorized: false, status: 401, error: 'No se pudo validar la sesión.' };
  }
}

export async function logActivity(params: {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
  ipAddress?: string | null;
}) {
  try {
    const sb = getSupabaseAdmin();
    await sb.from('activity_logs').insert({
      actor_id: params.actorId || null,
      actor_email: params.actorEmail || null,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId || null,
      details: params.details || {},
      ip_address: params.ipAddress || null,
    });
  } catch (err) {
    console.warn('Activity log skipped:', err);
  }
}
