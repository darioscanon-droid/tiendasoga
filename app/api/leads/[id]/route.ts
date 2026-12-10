import { NextRequest, NextResponse } from 'next/server';
import { updateLeadStatusSchema } from '@/lib/schemas';
import { UpdateLeadStatusUseCase } from '@/core/use-cases/update-lead-status.use-case';
import { DeleteLeadUseCase } from '@/core/use-cases/delete-lead.use-case';
import { verifyAdminRequest } from '@/lib/supabase';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdminRequest(request.headers.get('authorization'));
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
    }

    const id = params.id;
    const body = await request.json();

    const validation = updateLeadStatusSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Datos de actualización inválidos', details: validation.error.flatten() },
        { status: 422 }
      );
    }

    const useCase = new UpdateLeadStatusUseCase();
    const updated = await useCase.execute(
      id,
      validation.data.status,
      validation.data.notes,
      auth.admin.user.id
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Solicitud no encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Estado de la solicitud actualizado correctamente',
      data: updated,
    });
  } catch (error) {
    console.error('Error updating lead status:', error);
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdminRequest(request.headers.get('authorization'));
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
    }

    const useCase = new DeleteLeadUseCase();
    const deleted = await useCase.execute(params.id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Solicitud no encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Solicitud eliminada correctamente',
    });
  } catch (error) {
    console.error('Error deleting lead:', error);
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
