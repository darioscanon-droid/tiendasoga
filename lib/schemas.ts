import { z } from 'zod';

export const PropertyTypeEnum = z.enum(['residential', 'commercial', 'rural', 'urban_terrace']);

export const LeadStatusEnum = z.enum([
  'NEW',
  'CONTACTED',
  'IN_REVIEW',
  'QUOTED',
  'APPROVED',
  'CLOSED',
]);

export const leadContactSchema = z.object({
  fullName: z
    .string({ required_error: 'El nombre completo es requerido' })
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo debe contener letras'),
  email: z
    .string({ required_error: 'El correo electrónico es requerido' })
    .email('Ingrese un correo electrónico corporativo o personal válido')
    .max(120, 'El correo es demasiado extenso'),
  phone: z
    .string({ required_error: 'El teléfono de contacto es requerido' })
    .min(7, 'El teléfono debe contener al menos 7 dígitos')
    .max(20, 'Número de teléfono inválido')
    .regex(/^[+0-9\s\-()]+$/, 'Formato de teléfono no válido'),
  serviceId: z
    .string({ required_error: 'Seleccione un tipo de servicio' })
    .min(1, 'Debe seleccionar un servicio'),
  address: z
    .string({ required_error: 'La dirección es requerida' })
    .min(4, 'La dirección debe tener al menos 4 caracteres')
    .max(200, 'La dirección no puede exceder 200 caracteres'),
  propertyType: z.string().optional().default('residential'),
  estimatedAreaM2: z.coerce.number().optional().default(0),
  message: z
    .string({ required_error: 'El mensaje descriptivo es requerido' })
    .min(10, 'Por favor detalle brevemente su requerimiento (mínimo 10 caracteres)')
    .max(1500, 'El mensaje excede el límite de 1500 caracteres'),
  privacyAccepted: z
    .literal(true, {
      errorMap: () => ({
        message: 'Debe autorizar el tratamiento de datos personales conforme a la Ley 1581 de 2012',
      }),
    }),
  honeypot: z.string().max(0, 'Spam detectado').optional(),
});

export type LeadContactInput = z.infer<typeof leadContactSchema>;

export const updateLeadStatusSchema = z.object({
  status: LeadStatusEnum,
  notes: z.string().max(500).optional(),
});

export type UpdateLeadStatusInput = z.infer<typeof updateLeadStatusSchema>;

export const newsletterSchema = z.object({
  email: z.string().email('Ingrese un correo electrónico válido'),
});
