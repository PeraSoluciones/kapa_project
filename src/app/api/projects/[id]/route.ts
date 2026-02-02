import { NextResponse } from 'next/server';
import { ProjectStatus } from '@/types/project';

/**
 * API Route Handlers para proyecto individual
 * 
 * GET /api/projects/[id] - Obtener proyecto por ID
 * PATCH /api/projects/[id] - Actualizar proyecto
 */

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/projects/[id] - Obtener proyecto por ID
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID de proyecto requerido' },
        { status: 400 }
      );
    }

    // En producción: const project = await db.project.findUnique({ where: { id } });
    // MVP: Indicamos que el cliente debe usar LocalStorage
    return NextResponse.json({
      success: true,
      message: `Para obtener el proyecto ${id}, usa ProjectService.getById(id) en el cliente`,
      _info: {
        id,
        clientSide: true,
        futureBackend: 'Este endpoint está listo para integrar con base de datos',
      },
      data: null,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// PATCH /api/projects/[id] - Actualizar proyecto
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID de proyecto requerido' },
        { status: 400 }
      );
    }

    // Validación de campos actualizables
    const { name, client, status, description } = body;
    const updates: Record<string, unknown> = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || name.length < 3) {
        return NextResponse.json(
          { success: false, error: 'El nombre debe tener al menos 3 caracteres' },
          { status: 400 }
        );
      }
      updates.name = name;
    }

    if (client !== undefined) {
      if (typeof client !== 'string' || client.length < 2) {
        return NextResponse.json(
          { success: false, error: 'El cliente debe tener al menos 2 caracteres' },
          { status: 400 }
        );
      }
      updates.client = client;
    }

    if (status !== undefined) {
      const validStatuses = Object.values(ProjectStatus);
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          { success: false, error: `Estado inválido. Valores permitidos: ${validStatuses.join(', ')}` },
          { status: 400 }
        );
      }
      updates.status = status;
    }

    if (description !== undefined) {
      updates.description = description;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: 'No se proporcionaron campos para actualizar' },
        { status: 400 }
      );
    }

    // En producción: const updated = await db.project.update({ where: { id }, data: updates });
    // MVP: Retornamos la estructura esperada
    return NextResponse.json({
      success: true,
      message: `Proyecto ${id} validado para actualización. Usar ProjectService.update(id, data) en cliente`,
      data: {
        id,
        ...updates,
        updatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 400 }
    );
  }
}
