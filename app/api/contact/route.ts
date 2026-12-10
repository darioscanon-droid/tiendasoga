import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { checkRateLimit, sanitizeString } from '@/lib/security';
import { verifyRequestRole } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import { contactMessageCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const { page, limit, from, to } = parsePagination(searchParams);
    const status = searchParams.get('status')?.trim();

    let query = sb
      .from('contact_messages')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error, count } = await query;
    if (error) return fail(error.message, 500);

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/contact error:', err);
    return fail('Error al consultar mensajes de contacto', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(`contact:${clientIp}`, 10, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Demasiadas solicitudes. Intente nuevamente en un minuto.' },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }

    const body = await request.json();
    if (body.honeypot && String(body.honeypot).length > 0) {
      return fail('Solicitud rechazada por sospecha de spam.', 400);
    }

    const parsed = contactMessageCreateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de contacto inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('contact_messages')
      .insert({
        full_name: sanitizeString(parsed.data.fullName),
        email: parsed.data.email.trim().toLowerCase(),
        phone: sanitizeString(parsed.data.phone || ''),
        subject: sanitizeString(parsed.data.subject || 'Solicitud Web'),
        service_id: parsed.data.serviceId || null,
        message: sanitizeString(parsed.data.message),
        privacy_accepted: true,
        ip_address: clientIp,
      })
      .select('*')
      .single();

    if (error) return fail(error.message, 400);

    return created(data, 'Mensaje recibido correctamente');
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return fail('Error interno al procesar el mensaje de contacto', 500);
  }
}
