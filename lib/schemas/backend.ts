import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const categoryCreateSchema = z.object({
  id: z.string().min(2).max(80).optional(),
  slug: z.string().min(2).max(100).regex(slugRegex, 'Slug inválido (use minúsculas y guiones)'),
  name: z.string().min(2, 'Nombre requerido').max(120),
  description: z.string().max(1000).optional().default(''),
  image_url: z.string().max(500).nullable().optional(),
  is_active: z.boolean().optional().default(true),
  sort_order: z.coerce.number().int().min(0).optional().default(0),
});

export const categoryUpdateSchema = categoryCreateSchema.partial();

export const productCreateSchema = z.object({
  id: z.string().min(2).max(120).optional(),
  slug: z.string().min(1).max(220).regex(slugRegex, 'Slug inválido (use minúsculas y guiones)'),
  title: z.string().min(1, 'Título requerido').max(300),
  category: z.string().min(1, 'Categoría requerida').max(160),
  category_id: z.string().max(120).nullable().optional(),
  sku: z.string().max(120).nullable().optional(),
  badge: z.string().max(100).nullable().optional(),
  short_desc: z.string().min(1, 'Descripción corta requerida').max(5000),
  full_desc: z.string().min(1, 'Descripción completa requerida').max(20000),
  image_url: z.string().min(1, 'Imagen requerida').max(2000),
  ficha_tecnica_url: z.string().max(2000).nullable().optional(),
  base_price: z.coerce.number().min(0).default(0),
  stock: z.coerce.number().int().min(0).default(0),
  is_featured: z.boolean().optional().default(false),
  is_active: z.boolean().optional().default(true),
  metadata: z.record(z.unknown()).optional().default({}),
});

export const productUpdateSchema = productCreateSchema.partial();

export const serviceCreateSchema = z.object({
  id: z.string().min(2).max(80).optional(),
  slug: z.string().min(2).max(120).regex(slugRegex, 'Slug inválido (use minúsculas y guiones)'),
  title: z.string().min(2, 'Título requerido').max(180),
  category: z.string().min(2, 'Categoría requerida').max(120),
  short_desc: z.string().min(5).max(500),
  full_desc: z.string().min(5).max(5000),
  icon_name: z.string().max(60).optional().default('ShieldCheck'),
  image_url: z.string().min(1).max(500),
  base_price: z.coerce.number().min(0).default(0),
  duration: z.string().max(120).nullable().optional(),
  is_active: z.boolean().optional().default(true),
  sort_order: z.coerce.number().int().min(0).optional().default(0),
});

export const serviceUpdateSchema = serviceCreateSchema.partial();

export const customerCreateSchema = z.object({
  user_id: z.string().uuid().nullable().optional(),
  document_type: z.enum(['NIT', 'CC', 'CE', 'PASAPORTE']).optional().default('NIT'),
  document_number: z.string().max(40).optional().default(''),
  full_name: z.string().min(2, 'Nombre requerido').max(150),
  company_name: z.string().max(150).nullable().optional(),
  email: z.string().email('Correo inválido').max(150),
  phone: z.string().max(30).optional().default(''),
  address: z.string().max(250).optional().default(''),
  city: z.string().max(100).optional().default(''),
  notes: z.string().max(1000).nullable().optional(),
  is_active: z.boolean().optional().default(true),
});

export const customerUpdateSchema = customerCreateSchema.partial();

export const quotationItemInputSchema = z.object({
  product_id: z.string().max(80).nullable().optional(),
  service_id: z.string().max(80).nullable().optional(),
  description: z.string().min(2, 'Descripción requerida').max(300),
  quantity: z.coerce.number().positive('La cantidad debe ser mayor a 0'),
  unit_price: z.coerce.number().min(0, 'El precio unitario no puede ser negativo'),
});

export const quotationCreateSchema = z.object({
  customer_id: z.string().uuid('ID de cliente inválido'),
  status: z.enum(['DRAFT', 'SENT', 'APPROVED', 'REJECTED', 'EXPIRED']).optional().default('DRAFT'),
  tax_rate: z.coerce.number().min(0).max(100).optional(),
  discount_amount: z.coerce.number().min(0).optional().default(0),
  currency: z.string().max(10).optional().default('COP'),
  valid_until: z.string().nullable().optional(),
  notes: z.string().max(2000).nullable().optional(),
  items: z.array(quotationItemInputSchema).min(1, 'Debe incluir al menos un ítem'),
});

export const quotationUpdateSchema = z.object({
  status: z.enum(['DRAFT', 'SENT', 'APPROVED', 'REJECTED', 'EXPIRED']).optional(),
  tax_rate: z.coerce.number().min(0).max(100).optional(),
  discount_amount: z.coerce.number().min(0).optional(),
  valid_until: z.string().nullable().optional(),
  notes: z.string().max(2000).nullable().optional(),
  items: z.array(quotationItemInputSchema).min(1).optional(),
});

export const contactMessageCreateSchema = z.object({
  fullName: z.string().min(3, 'El nombre debe tener al menos 3 caracteres').max(120),
  email: z.string().email('Correo inválido').max(150),
  phone: z.string().max(30).optional().default(''),
  subject: z.string().max(150).optional().default('Solicitud Web'),
  serviceId: z.string().max(120).optional(),
  message: z.string().min(5, 'El mensaje debe tener al menos 5 caracteres').max(2000),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: 'Debe aceptar el tratamiento de datos personales' }),
  }),
  honeypot: z.string().max(0).optional(),
});

export const contactMessageUpdateSchema = z.object({
  status: z.enum(['NEW', 'IN_PROGRESS', 'REPLIED', 'ARCHIVED']),
});

export const siteSettingUpdateSchema = z.object({
  key: z.string().min(2).max(80),
  value: z.record(z.unknown()),
  description: z.string().max(300).optional(),
  is_public: z.boolean().optional(),
});
