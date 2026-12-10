import { LeadEntity } from '../domain/lead.entity';
import { addLead } from '@/lib/store/leads-store';
import { SERVICES_DATA } from '@/lib/data/initial-data';
import { sanitizeString } from '@/lib/security';
import { LeadContactInput } from '@/lib/schemas';
import { getSupabaseAdmin } from '@/lib/supabase';

export class CreateLeadUseCase {
  async execute(input: LeadContactInput, clientIp: string): Promise<LeadEntity> {
    const service = SERVICES_DATA.find((s) => s.id === input.serviceId) || {
      id: input.serviceId,
      title: 'Servicio General Tienda Soga',
    };

    const sanitizedFullName = sanitizeString(input.fullName);
    const sanitizedEmail = input.email.trim().toLowerCase();
    const sanitizedPhone = input.phone.trim();
    const sanitizedMessage = sanitizeString(input.message);
    const sanitizedAddress = sanitizeString(input.address || '');

    const leadId = `RAD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const nowIso = new Date().toISOString();

    try {
      const sb = getSupabaseAdmin();
      const { data, error } = await sb
        .from('leads')
        .insert({
          id: leadId,
          full_name: sanitizedFullName,
          email: sanitizedEmail,
          phone: sanitizedPhone,
          service_id: input.serviceId,
          service_name: service.title,
          address: sanitizedAddress,
          property_type: input.propertyType || 'residential',
          estimated_area_m2: input.estimatedAreaM2 || 0,
          message: sanitizedMessage,
          privacy_accepted: input.privacyAccepted,
          status: 'NEW',
          ip_address: clientIp,
        })
        .select('*')
        .single();

      if (!error && data) {
        return {
          id: data.id,
          fullName: data.full_name,
          email: data.email,
          phone: data.phone,
          serviceId: data.service_id,
          serviceName: data.service_name || service.title,
          address: data.address,
          propertyType: data.property_type,
          estimatedAreaM2: Number(data.estimated_area_m2 || 0),
          message: data.message,
          status: data.status,
          notes: data.internal_notes || undefined,
          privacyAccepted: data.privacy_accepted,
          ipAddress: data.ip_address || clientIp,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        };
      }
      if (error) {
        console.warn('Supabase insert fallback:', error.message);
      }
    } catch (dbErr) {
      console.warn('Supabase no disponible al crear lead, usando respaldo local:', dbErr);
    }

    const created = addLead({
      fullName: sanitizedFullName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      serviceId: input.serviceId,
      serviceName: service.title,
      address: sanitizedAddress,
      propertyType: input.propertyType || 'residential',
      estimatedAreaM2: input.estimatedAreaM2 || 0,
      message: sanitizedMessage,
      status: 'NEW',
      privacyAccepted: input.privacyAccepted,
      ipAddress: clientIp,
    });

    return { ...created, createdAt: created.createdAt || nowIso } as LeadEntity;
  }
}
