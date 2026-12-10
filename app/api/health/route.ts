import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const sb = getSupabaseAdmin();
    const { error: dbError } = await sb.from('leads').select('id').limit(1);
    const { error: authError } = await sb.auth.admin.listUsers({ perPage: 1 });

    return NextResponse.json({
      success: true,
      supabase: {
        authConnected: !authError,
        databaseReady: !dbError,
        databaseMessage: dbError ? dbError.message : 'Tabla public.leads operativa',
      },
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Error verificando conexión con Supabase',
      },
      { status: 500 }
    );
  }
}
