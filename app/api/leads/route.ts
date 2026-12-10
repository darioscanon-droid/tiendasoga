import { NextRequest, NextResponse } from 'next/server';
import { leadContactSchema } from '@/lib/schemas';
import { checkRateLimit } from '@/lib/security';
import { CreateLeadUseCase } from '@/core/use-cases/create-lead.use-case';
import { GetLeadsUseCase } from '@/core/use-cases/get-leads.use-case';
import { LeadStatus } from '@/core/domain/lead.entity';
import { getSupabaseAdmin, verifyAdminRequest } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';

    // 1. Rate Limiting Check
    const rateCheck = checkRateLimit(clientIp, 10, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Demasiadas solicitudes. Por favor intente nuevamente en unos minutos.',
        },
        { status: 429, headers: { 'Retry-After': '60' } }
      );
    }

    const body = await request.json();

    // 2. Honeypot Anti-Spam Check
    if (body.honeypot && body.honeypot.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Solicitud rechazada por sospecha de bot.' },
        { status: 400 }
      );
    }

    // 3. Zod Server Validation
    const validationResult = leadContactSchema.safeParse(body);
    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          error: 'Datos de formulario inválidos',
          details: fieldErrors,
        },
        { status: 422 }
      );
    }

    // 4. Clean Architecture Execution
    const useCase = new CreateLeadUseCase();
    const createdLead = await useCase.execute(validationResult.data, clientIp);

    // Non-blocking sync to contact_messages table if migrated
    try {
      const sb = getSupabaseAdmin();
      await sb.from('contact_messages').insert({
        lead_id: createdLead.id,
        full_name: createdLead.fullName,
        email: createdLead.email,
        phone: createdLead.phone,
        subject: `Solicitud ${createdLead.serviceName}`,
        service_id: createdLead.serviceId,
        message: createdLead.message,
        privacy_accepted: true,
        ip_address: clientIp,
      });
    } catch {
      // Ignore if contact_messages migration hasn't been applied yet
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Su solicitud ha sido radicada con éxito. Un asesor técnico se comunicará en menos de 24 horas.',
        data: createdLead,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error handling lead submission:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Ocurrió un error interno al procesar su solicitud. Por favor contáctenos por vía telefónica.',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyAdminRequest(request.headers.get('authorization'));
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status') as LeadStatus | null;

    const useCase = new GetLeadsUseCase();
    const result = await useCase.execute(status || undefined);

    return NextResponse.json({
      success: true,
      data: result.leads,
      total: result.leads.length,
      source: result.source,
      warning: result.warning,
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { success: false, error: 'Error al consultar las solicitudes' },
      { status: 500 }
    );
  }
}
