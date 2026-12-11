import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { computeQuotationTotals } from '@/lib/backend/quotations';
import { quotationUpdateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor', 'client']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('quotations')
      .select('*, customers(*), quotation_items(*)')
      .eq('id', params.id)
      .maybeSingle();

    if (error) return fail(error.message, 500);
    if (!data) return fail('Cotización no encontrada', 404);

    if (auth.actor.role === 'client') {
      const customer = data.customers as { user_id?: string | null } | null;
      if (!customer || customer.user_id !== auth.actor.user.id) {
        return fail('Acceso denegado a esta cotización', 403);
      }
    }

    return ok(data);
  } catch (err) {
    console.error('GET /api/quotations/[id] error:', err);
    return fail('Error al consultar la cotización', 500);
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = quotationUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Datos de actualización inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const { data: existing, error: fetchErr } = await sb
      .from('quotations')
      .select('*')
      .eq('id', params.id)
      .maybeSingle();

    if (fetchErr) return fail(fetchErr.message, 500);
    if (!existing) return fail('Cotización no encontrada', 404);

    const updatePayload: Record<string, unknown> = {
      ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
      ...(parsed.data.valid_until !== undefined ? { valid_until: parsed.data.valid_until } : {}),
      ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
    };

    if (parsed.data.items) {
      const taxRate = parsed.data.tax_rate ?? Number(existing.tax_rate);
      const discount = parsed.data.discount_amount ?? Number(existing.discount_amount);
      const calc = computeQuotationTotals(parsed.data.items, taxRate, discount);

      updatePayload.subtotal = calc.subtotal;
      updatePayload.tax_rate = calc.tax_rate;
      updatePayload.tax_amount = calc.tax_amount;
      updatePayload.discount_amount = calc.discount_amount;
      updatePayload.total = calc.total;

      await sb.from('quotation_items').delete().eq('quotation_id', params.id);
      const { error: itemsErr } = await sb
        .from('quotation_items')
        .insert(calc.items.map((it) => ({ ...it, quotation_id: params.id })));

      if (itemsErr) return fail(itemsErr.message, 400);
    }

    const { data: updated, error: updateErr } = await sb
      .from('quotations')
      .update(updatePayload)
      .eq('id', params.id)
      .select('*, quotation_items(*)')
      .single();

    if (updateErr) return fail(updateErr.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_QUOTATION',
      entityType: 'quotation',
      entityId: params.id,
      details: { status: updated.status, total: updated.total },
      ipAddress: getClientIp(request),
    });

    return ok(updated);
  } catch (err) {
    console.error('PATCH /api/quotations/[id] error:', err);
    return fail('Error al actualizar la cotización', 500);
  }
}
