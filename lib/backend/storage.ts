import { randomUUID } from 'crypto';
import { getSupabaseAdmin } from '@/lib/supabase';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'pdf']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export type MediaFolder = 'products' | 'categories' | 'services' | 'documents';

export function validateUploadFile(file: File): { valid: true; ext: string } | { valid: false; error: string } {
  if (!file || file.size === 0) {
    return { valid: false, error: 'Archivo vacío o no proporcionado.' };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: 'El archivo supera el límite máximo permitido de 5 MB.' };
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return { valid: false, error: `Tipo MIME no permitido (${file.type}). Use JPG, PNG, WEBP o PDF.` };
  }

  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return { valid: false, error: `Extensión de archivo no permitida (.${ext}).` };
  }

  return { valid: true, ext };
}

export async function uploadMediaFile(file: File, folder: MediaFolder) {
  const validation = validateUploadFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const bucket = folder === 'documents' ? 'soga-documents' : 'soga-media';
  const fileName = `${Date.now()}-${randomUUID()}.${validation.ext}`;
  const storagePath = `${folder}/${fileName}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const sb = getSupabaseAdmin();

  const { error } = await sb.storage.from(bucket).upload(storagePath, buffer, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(`Error subiendo archivo a Supabase Storage: ${error.message}`);
  }

  const { data: publicUrlData } = sb.storage.from(bucket).getPublicUrl(storagePath);

  return {
    bucket,
    storagePath,
    publicUrl: publicUrlData.publicUrl,
    mimeType: file.type,
    size: file.size,
  };
}

export async function deleteMediaFile(bucket: 'soga-media' | 'soga-documents', storagePath: string) {
  const sb = getSupabaseAdmin();
  const { error } = await sb.storage.from(bucket).remove([storagePath]);
  if (error) {
    throw new Error(`Error eliminando archivo: ${error.message}`);
  }
}
