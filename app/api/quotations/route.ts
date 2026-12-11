import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp, ok, parsePagination } from '@/lib/backend/http';
import {
  computeQuotationTotals,
  generateQuoteNumber,
  getDefaultTaxRate,
} from '@/lib/backend/quotations';
import { quotationCreateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor', 'client']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { searchParams } = request.nextUrl;
    const { page, limit, from, to } = parsePagination(searchParams);
    const status = searchParams.get('status')?.trim();

    let query = sb
      .from('quotations')
      .select('*, customers(id, full_name, company_name, email), quotation_items(*)', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (status) {
      query = query.eq('status', status);
    }

    if (auth.actor.role === 'client') {
      const { data: ownCustomer } = await sb
        .from('customers')
        .select('id')
        .eq('user_id', auth.actor.user.id)
        .maybeSingle();

      if (!ownCustomer) {
        return ok([], { page, limit, total: 0 });
      }
      query = query.eq('customer_id', ownCustomer.id);
    }

    const { data, error, count } = await query;
    if (error) return fail(error.message, 500);

    return ok(data || [], { page, limit, total: count || 0 });
  } catch (err) {
    console.error('GET /api/quotations error:', err);
    return fail('Error al consultar cotizaciones', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = quotationCreateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de cotización inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const taxRate =
      parsed.data.tax_rate !== undefined ? parsed.data.tax_rate : await getDefaultTaxRate();
    const calc = computeQuotationTotals(
      parsed.data.items,
      taxRate,
      parsed.data.discount_amount
    );
    const quoteNumber = await generateQuoteNumber();

    const sb = getSupabaseAdmin();
    const { data: quotation, error: quoteErr } = await sb
      .from('quotations')
      .insert({
        quote_number: quoteNumber,
        customer_id: parsed.data.customer_id,
        status: parsed.data.status,
        subtotal: calc.subtotal,
        tax_rate: calc.tax_rate,
        tax_amount: calc.tax_amount,
        discount_amount: calc.discount_amount,
        total: calc.total,
        currency: parsed.data.currency,
        valid_until: parsed.data.valid_until || null,
        notes: parsed.data.notes || null,
        created_by: auth.actor.user.id,
      })
      .select('*')
      .single();

    if (quoteErr || !quotation) {
      return fail(quoteErr?.message || 'Error al crear la cotización', 400);
    }

    const itemsToInsert = calc.items.map((it) => ({
      ...it,
      quotation_id: quotation.id,
    }));

    const { data: insertedItems, error: itemsErr } = await sb
      .from('quotation_items')
      .insert(itemsToInsert)
      .select('*');

    if (itemsErr) {
      await sb.from('quotations').delete().eq('id', quotation.id);
      return fail(`Error al guardar ítems de cotización: ${itemsErr.message}`, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'CREATE_QUOTATION',
      entityType: 'quotation',
      entityId: quotation.id,
      details: { quote_number: quotation.quote_number, total: quotation.total },
      ipAddress: getClientIp(request),
    });

    return created({ ...quotation, quotation_items: insertedItems || [] }, 'Cotización creada');
  } catch (err) {
    console.error('POST /api/quotations error:', err);
    return fail('Error al crear la cotización', 500);
  }
}
