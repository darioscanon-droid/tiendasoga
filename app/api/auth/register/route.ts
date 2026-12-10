import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSupabaseAdmin } from '@/lib/supabase';
import { checkRateLimit } from '@/lib/security';

const registerSchema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  fullName: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
});

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';
    const rateCheck = checkRateLimit(`register:${clientIp}`, 5, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Demasiados intentos de registro. Espere un minuto.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Datos de registro inválidos', details: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const sb = getSupabaseAdmin();
    // Bootstrap: only the first user becomes 'admin' automatically; subsequent users get 'viewer'
    const { data: existingUsers } = await sb.auth.admin.listUsers({ perPage: 1 });
    const assignedRole = !existingUsers || existingUsers.users.length === 0 ? 'admin' : 'viewer';

    const { data, error } = await sb.auth.admin.createUser({
      email: parsed.data.email.trim().toLowerCase(),
      password: parsed.data.password,
      email_confirm: true,
      user_metadata: {
        full_name: parsed.data.fullName.trim(),
        role: assignedRole,
      },
    });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      {
        success: true,
        message:
          assignedRole === 'admin'
            ? 'Administrador inicial creado correctamente. Ya puede iniciar sesión.'
            : 'Usuario registrado con rol viewer. Un administrador debe habilitarle permisos de edición.',
        role: assignedRole,
        userId: data.user?.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Error registering user:', err);
    return NextResponse.json(
      { success: false, error: 'Error interno al registrar el usuario' },
      { status: 500 }
    );
  }
}
