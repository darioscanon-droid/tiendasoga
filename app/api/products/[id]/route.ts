import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { productUpdateSchema } from '@/lib/schemas/backend';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('products')
      .select('*, product_images(*)')
      .or(`id.eq.${params.id},slug.eq.${params.id}`)
      .maybeSingle();

    if (error) {
      return fail(error.message, 500);
    }
    if (!data) {
      return fail('Producto no encontrado', 404);
    }

    if (!data.is_active) {
      const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
      if (!auth.authorized) {
        return fail('Producto no encontrado', 404);
      }
    }

    return ok(data);
  } catch (err) {
    console.error('GET /api/products/[id] error:', err);
    return fail('Error al consultar el producto', 500);
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    if (typeof body.sku === 'string' && !body.sku.trim()) {
      body.sku = null;
    }
    const parsed = productUpdateSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const summary = Object.entries(fieldErrors)
        .map(([k, v]) => `${k}: ${(v || []).join(', ')}`)
        .join(' | ');
      return fail(`Datos de producto inválidos (${summary})`, 422, fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (
      typeof parsed.data.metadata?.datasheet_url === 'string' &&
      parsed.data.metadata.datasheet_url.trim()
    ) {
      updatePayload.ficha_tecnica_url = parsed.data.metadata.datasheet_url.trim();
    }
    const { data, error } = await sb
      .from('products')
      .update(updatePayload)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error) {
      return fail(error.message, 400);
    }

    if (Array.isArray(parsed.data.metadata?.images)) {
      const metaImages = (parsed.data.metadata!.images as unknown[])
        .map((u) => String(u || '').trim())
        .filter(Boolean);
      try {
        await sb.from('product_images').delete().eq('product_id', params.id);
        if (metaImages.length > 0) {
          await sb.from('product_images').insert(
            metaImages.map((url, idx) => ({
              product_id: params.id,
              url,
              alt_text: data.title || '',
              is_primary: idx === 0,
              sort_order: idx,
            }))
          );
        }
      } catch {
        // metadata.images remains the source of truth if product_images sync fails
      }
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_PRODUCT',
      entityType: 'product',
      entityId: params.id,
      details: parsed.data,
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/products/[id] error:', err);
    return fail('Error al actualizar el producto', 500);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const sb = getSupabaseAdmin();
    // Soft deactivation by default unless ?hard=true
    const hard = request.nextUrl.searchParams.get('hard') === 'true';

    if (hard) {
      const { error } = await sb.from('products').delete().eq('id', params.id);
      if (error) return fail(error.message, 400);
    } else {
      const { error } = await sb.from('products').update({ is_active: false }).eq('id', params.id);
      if (error) return fail(error.message, 400);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: hard ? 'DELETE_PRODUCT_HARD' : 'DEACTIVATE_PRODUCT',
      entityType: 'product',
      entityId: params.id,
      ipAddress: getClientIp(request),
    });

    return ok({ id: params.id, deactivated: !hard, deleted: hard });
  } catch (err) {
    console.error('DELETE /api/products/[id] error:', err);
    return fail('Error al eliminar/desactivar el producto', 500);
  }
}
