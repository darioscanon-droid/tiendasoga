import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { contactMessageUpdateSchema } from '@/lib/schemas/backend';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = contactMessageUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Estado de mensaje inválido', 422, parsed.error.flatten().fieldErrors);
    }

    const sb = getSupabaseAdmin();
    const updateData: Record<string, unknown> = { status: parsed.data.status };
    if (parsed.data.status === 'REPLIED') {
      updateData.replied_by = auth.actor.user.id;
      updateData.replied_at = new Date().toISOString();
    }

    const { data, error } = await sb
      .from('contact_messages')
      .update(updateData)
      .eq('id', params.id)
      .select('*')
      .single();

    if (error) return fail(error.message, 400);

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPDATE_CONTACT_MESSAGE',
      entityType: 'contact_message',
      entityId: params.id,
      details: { status: parsed.data.status },
      ipAddress: getClientIp(request),
    });

    return ok(data);
  } catch (err) {
    console.error('PATCH /api/contact/[id] error:', err);
    return fail('Error al actualizar el mensaje', 500);
  }
}
