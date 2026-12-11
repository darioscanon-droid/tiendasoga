import { NextRequest } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { verifyRequestRole, logActivity } from '@/lib/backend/auth';
import { created, fail, getClientIp } from '@/lib/backend/http';
import { MediaFolder, uploadMediaFile } from '@/lib/backend/storage';

const VALID_FOLDERS = new Set<MediaFolder>(['products', 'categories', 'services', 'documents']);

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyRequestRole(request.headers.get('authorization'), ['admin', 'editor']);
    if (!auth.authorized) {
      return fail(auth.error, auth.status);
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const rawFolder = (formData.get('folder') as string | null) || 'products';
    const productId = (formData.get('productId') as string | null)?.trim() || null;
    const altText = (formData.get('altText') as string | null)?.trim() || '';
    const isPrimary = formData.get('isPrimary') === 'true';

    if (!(file instanceof File)) {
      return fail('Debe adjuntar un archivo en el campo "file".', 400);
    }

    if (!VALID_FOLDERS.has(rawFolder as MediaFolder)) {
      return fail('Carpeta de destino inválida.', 400);
    }

    const uploaded = await uploadMediaFile(file, rawFolder as MediaFolder);

    if (productId && rawFolder === 'products') {
      const sb = getSupabaseAdmin();
      await sb.from('product_images').insert({
        product_id: productId,
        url: uploaded.publicUrl,
        storage_path: uploaded.storagePath,
        alt_text: altText,
        is_primary: isPrimary,
      });
    }

    await logActivity({
      actorId: auth.actor.user.id,
      actorEmail: auth.actor.user.email,
      action: 'UPLOAD_MEDIA',
      entityType: rawFolder,
      entityId: productId || uploaded.storagePath,
      details: { bucket: uploaded.bucket, storagePath: uploaded.storagePath, size: uploaded.size },
      ipAddress: getClientIp(request),
    });

    return created(uploaded, 'Archivo cargado correctamente');
  } catch (err) {
    console.error('POST /api/storage/upload error:', err);
    return fail(err instanceof Error ? err.message : 'Error al subir archivo', 400);
  }
}
