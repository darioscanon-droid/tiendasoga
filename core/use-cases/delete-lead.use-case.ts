import { deleteLead } from '@/lib/store/leads-store';
import { getSupabaseAdmin } from '@/lib/supabase';

export class DeleteLeadUseCase {
  async execute(id: string): Promise<boolean> {
    try {
      const sb = getSupabaseAdmin();
      const { error, count } = await sb
        .from('leads')
        .delete({ count: 'exact' })
        .eq('id', id);

      if (!error) {
        if ((count ?? 0) > 0) return true;
      } else {
        console.warn('Supabase delete fallback:', error.message);
      }
    } catch (err) {
      console.warn('Supabase delete error, intentando respaldo local:', err);
    }

    return deleteLead(id);
  }
}
