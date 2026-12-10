import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { fail, getClientIp, ok } from '@/lib/backend/http';
import { deleteMediaFile } from '@/lib/backend/storage';

const deleteSchema = z.object({
  bucket: z.enum(['soga-media', 'soga-documents']).default('soga-media'),
  storagePath: z.string().min(3),
  imageId: z.string().uuid().optional(),
});

export async function DELETE(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const body = await request.json();
    const parsed = deleteSchema.safeParse(body);
    if (!parsed.success) {
      return fail('Parámetros de eliminación inválidos', 422, parsed.error.flatten().fieldErrors);
    }

    await deleteMediaFile(parsed.data.bucket, parsed.data.storagePath);

    if (parsed.data.imageId) {
      const sb = getSupabaseAdmin();
      await sb.from('product_images').delete().eq('id', parsed.data.imageId);
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'DELETE_MEDIA',
      entityType: 'storage',
      entityId: parsed.data.storagePath,
      details: { bucket: parsed.data.bucket },
      ipAddress: getClientIp(request),
    });

    return ok({ deleted: true, storagePath: parsed.data.storagePath });
  } catch (err) {
    console.error('DELETE /api/storage/delete error:', err);
    return fail(err instanceof Error ? err.message : 'Error al eliminar archivo', 400);
  }
}
