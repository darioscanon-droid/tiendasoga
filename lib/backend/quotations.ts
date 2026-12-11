import { getSupabaseAdmin } from '@/lib/supabase';

export interface QuotationItemInput {
  product_id?: string | null;
  service_id?: string | null;
  description: string;
  quantity: number;
  unit_price: number;
}

export async function getDefaultTaxRate(): Promise<number> {
  try {
    const sb = getSupabaseAdmin();
    const { data } = await sb
      .from('site_settings')
      .select('value')
      .eq('key', 'tax_rate')
      .maybeSingle();

    const rate = Number((data?.value as { rate?: number } | null)?.rate);
    return Number.isFinite(rate) && rate >= 0 && rate <= 100 ? rate : 19;
  } catch {
    return 19;
  }
}

export function computeQuotationTotals(
  items: QuotationItemInput[],
  taxRate: number,
  discountAmount = 0
) {
  const normalizedItems = items.map((item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unit_price);
    const lineTotal = Math.round(quantity * unitPrice * 100) / 100;
    return {
      product_id: item.product_id || null,
      service_id: item.service_id || null,
      description: item.description.trim(),
      quantity,
      unit_price: unitPrice,
      line_total: lineTotal,
    };
  });

  const subtotal =
    Math.round(normalizedItems.reduce((acc, it) => acc + it.line_total, 0) * 100) / 100;
  const safeDiscount = Math.min(subtotal, Math.max(0, Number(discountAmount) || 0));
  const taxableBase = Math.max(0, subtotal - safeDiscount);
  const taxAmount = Math.round(taxableBase * (taxRate / 100) * 100) / 100;
  const total = Math.round((taxableBase + taxAmount) * 100) / 100;

  return {
    items: normalizedItems,
    subtotal,
    discount_amount: safeDiscount,
    tax_rate: taxRate,
    tax_amount: taxAmount,
    total,
  };
}

export async function generateQuoteNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const ts = Date.now().toString().slice(-4);
  return `COT-${year}-${suffix}${ts}`;
}
