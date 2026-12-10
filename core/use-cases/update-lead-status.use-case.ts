import { LeadEntity, LeadStatus } from '../domain/lead.entity';
import { updateLeadStatus } from '@/lib/store/leads-store';
import { getSupabaseAdmin } from '@/lib/supabase';
import { SERVICES_DATA } from '@/lib/data/initial-data';

export class UpdateLeadStatusUseCase {
  async execute(
    id: string,
    status: LeadStatus,
    notes?: string,
    authorId?: string
  ): Promise<LeadEntity | null> {
    try {
      const sb = getSupabaseAdmin();
      const updatePayload: Record<string, unknown> = { status };
      if (notes !== undefined) {
        updatePayload.internal_notes = notes;
      }

      const { data, error } = await sb
        .from('leads')
        .update(updatePayload)
        .eq('id', id)
        .select('*')
        .maybeSingle();

      if (!error && data) {
        if (notes && notes.trim().length > 0) {
          await sb.from('lead_notes').insert({
            lead_id: id,
            author_id: authorId || null,
            note: notes.trim(),
            status_snapshot: status,
          });
        }
        const svc = SERVICES_DATA.find((s) => s.id === data.service_id);
        return {
          id: data.id,
          fullName: data.full_name,
          email: data.email,
          phone: data.phone,
          serviceId: data.service_id,
          serviceName: data.service_name || svc?.title || 'Servicio Tienda SOGA',
          address: data.address || '',
          propertyType: data.property_type || 'residential',
          estimatedAreaM2: Number(data.estimated_area_m2 || 0),
          message: data.message,
          status: data.status,
          notes: data.internal_notes || undefined,
          privacyAccepted: Boolean(data.privacy_accepted),
          ipAddress: data.ip_address || undefined,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        };
      }
    } catch (err) {
      console.warn('Supabase update fallback:', err);
    }

    const updated = updateLeadStatus(id, status, notes);
    return updated as LeadEntity | null;
  }
}
