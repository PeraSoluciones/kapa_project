import { NextResponse } from 'next/server';
import { ProjectStatus } from '@/types/project';

/**
 * API Route Handlers - Hybrid Approach
 * 
 * Estos endpoints están estructurados para futura integración con backend.
 * Actualmente, la persistencia real ocurre en el cliente (LocalStorage).
 * 
 * En producción con backend real:
 * - Conectarían a base de datos (PostgreSQL, MongoDB, etc.)
 * - Manejarían autenticación/autorización
 * - Incluirían validación server-side completa
 */

// GET /api/projects - Listar todos los proyectos
export async function GET() {
  try {
    // En producción: const projects = await db.project.findMany();
    // MVP: Indicamos que el cliente debe usar LocalStorage
    return NextResponse.json({
      success: true,
      message: 'Para obtener proyectos, usa ProjectService.getAll() en el cliente',
      _info: {
        note: 'LocalStorage solo está disponible en el navegador',
        clientSide: true,
        futureBackend: 'Este endpoint está listo para integrar con base de datos',
      },
      data: [],
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// POST /api/projects - Crear nuevo proyecto
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validación básica server-side
    const { name, client, status, description } = body;

    if (!name || typeof name !== 'string' || name.length < 3) {
      return NextResponse.json(
        { success: false, error: 'El nombre es requerido (mínimo 3 caracteres)' },
        { status: 400 }
      );
    }

    if (!client || typeof client !== 'string' || client.length < 2) {
      return NextResponse.json(
        { success: false, error: 'El cliente es requerido (mínimo 2 caracteres)' },
        { status: 400 }
      );
    }

    const validStatuses = Object.values(ProjectStatus);
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: `Estado inválido. Valores permitidos: ${validStatuses.join(', ')}` },
        { status: 400 }
      );
    }

    // En producción: const project = await db.project.create({ data: {...} });
    // MVP: Retornamos la estructura esperada para que el cliente persista en LocalStorage
    const projectData = {
      id: `proj_${Date.now()}`,
      name,
      client,
      status: status || ProjectStatus.PLANNED,
      description: description || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Proyecto validado. Persistir en cliente con ProjectService.create()',
        data: projectData,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al procesar la solicitud' },
      { status: 400 }
    );
  }
}
