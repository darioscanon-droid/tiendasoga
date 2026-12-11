import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole } from '@/lib/backend/auth';
import { fail, ok, parsePagination } from '@/lib/backend/http';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { page, limit, from, to } = parsePagination(request.nextUrl.searchParams);
    const { data, error, count } = await sb
      .from('activity_logs')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) return fail(error.message, 500);

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/activity-logs error:', err);
    return fail('Error al consultar bitácora de actividades', 500);
  }
}
