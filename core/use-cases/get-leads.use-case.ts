import { LeadEntity, LeadStatus } from '../domain/lead.entity';
import { getAllLeads } from '@/lib/store/leads-store';
import { getSupabaseAdmin } from '@/lib/supabase';
import { SERVICES_DATA } from '@/lib/data/initial-data';

export interface GetLeadsResult {
  leads: LeadEntity[];
  source: 'supabase' | 'local-fallback';
  warning?: string;
}

export class GetLeadsUseCase {
  async execute(filterStatus?: LeadStatus): Promise<GetLeadsResult> {
    try {
      const sb = getSupabaseAdmin();
      let query = sb.from('leads').select('*').order('created_at', { ascending: false });
      if (filterStatus) {
        query = query.eq('status', filterStatus);
      }
      const { data, error } = await query;

      if (!error && data) {
        const leads: LeadEntity[] = data.map((row) => {
          const svc = SERVICES_DATA.find((s) => s.id === row.service_id);
          return {
            id: row.id,
            fullName: row.full_name,
            email: row.email,
            phone: row.phone,
            serviceId: row.service_id,
            serviceName: row.service_name || svc?.title || 'Servicio Tienda SOGA',
            address: row.address || '',
            propertyType: row.property_type || 'residential',
            estimatedAreaM2: Number(row.estimated_area_m2 || 0),
            message: row.message,
            status: row.status,
            notes: row.internal_notes || undefined,
            privacyAccepted: Boolean(row.privacy_accepted),
            ipAddress: row.ip_address || undefined,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
          };
        });
        return { leads, source: 'supabase' };
      }

      if (error) {
        console.warn('Supabase GET leads fallback:', error.message);
        const local = getAllLeads();
        return {
          leads: (filterStatus ? local.filter((l) => l.status === filterStatus) : local) as LeadEntity[],
          source: 'local-fallback',
          warning: error.message,
        };
      }
    } catch (err) {
      console.warn('Error consultando Supabase leads:', err);
    }

    const leads = getAllLeads();
    return {
      leads: (filterStatus ? leads.filter((l) => l.status === filterStatus) : leads) as LeadEntity[],
      source: 'local-fallback',
      warning: 'Usando almacenamiento local (ejecute la migración SQL en Supabase).',
    };
  }
}
