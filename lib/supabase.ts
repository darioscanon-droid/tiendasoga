import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import ws from 'ws';

if (typeof globalThis.WebSocket === 'undefined') {
  (globalThis as unknown as { WebSocket: typeof ws }).WebSocket = ws;
}

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '';

let adminClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      'Faltan variables de entorno de Supabase en el servidor (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).'
    );
  }

  if (!adminClient) {
    adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return adminClient;
}

export interface VerifiedAdmin {
  user: User;
  role: string;
}

export async function verifyAdminRequest(
  authHeader: string | null
): Promise<{ authorized: true; admin: VerifiedAdmin } | { authorized: false; status: 401 | 403; error: string }> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { authorized: false, status: 401, error: 'Sesión no proporcionada. Inicie sesión en /admin/login.' };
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

    // Check role in profiles table first, fallback to user_metadata.role
    let role = (data.user.user_metadata?.role as string | undefined) || 'viewer';
    const { data: profile, error: profileErr } = await sb
      .from('profiles')
      .select('role, is_active')
      .eq('id', data.user.id)
      .maybeSingle();

    if (!profileErr && profile) {
      if (!profile.is_active) {
        return { authorized: false, status: 403, error: 'Su cuenta está desactivada.' };
      }
      role = profile.role;
    }

    if (role !== 'admin' && role !== 'editor') {
      return {
        authorized: false,
        status: 403,
        error: 'Acceso denegado: se requiere rol de administrador o editor.',
      };
    }

    return { authorized: true, admin: { user: data.user, role } };
  } catch (err) {
    console.error('Error verifying admin token:', err);
    return { authorized: false, status: 401, error: 'No se pudo validar la sesión.' };
  }
}
