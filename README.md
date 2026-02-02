# Dashboard de Proyectos - KAPA OCHO

Mini dashboard para gestión de proyectos desarrollado como prueba técnica para **Soluciones KAPA OCHO LayerEight C.L**.

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Next.js | 16 (App Router) | Framework principal |
| TypeScript | 5.x | Tipado estricto |
| Tailwind CSS | 4.x | Estilos utilitarios |
| shadcn/ui | Latest | Sistema de diseño (Radix UI) |
| React Hook Form | 7.x | Manejo de formularios |
| Zod | 3.x | Validación de esquemas |
| Sonner | 1.x | Notificaciones toast |
| Lucide React | Latest | Iconografía |

## Instalación y Ejecución

```bash
# Clonar el repositorio
git clone <repo-url>
cd dashboard

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
src/
├── app/
│   ├── api/
│   │   └── projects/
│   │       ├── route.ts          # GET, POST /api/projects
│   │       └── [id]/
│   │           └── route.ts      # GET, PATCH /api/projects/[id]
│   ├── projects/
│   │   ├── page.tsx              # Listado de proyectos
│   │   ├── new/
│   │   │   └── page.tsx          # Crear proyecto
│   │   └── [id]/
│   │       └── page.tsx          # Detalle de proyecto
│   ├── layout.tsx
│   ├── page.tsx                  # Redirect a /projects
│   └── globals.css
├── components/
│   ├── ui/                       # Componentes shadcn/ui
│   └── shared/                   # Componentes de negocio
│       ├── EmptyState.tsx
│       ├── ProjectCard.tsx
│       ├── ProjectForm.tsx
│       ├── ProjectTable.tsx
│       ├── SearchInput.tsx
│       ├── Skeletons.tsx
│       └── StatusBadge.tsx
├── hooks/
│   └── useProjects.ts            # Hook principal con hydration fix
├── services/
│   └── ProjectService.ts         # Capa de abstracción LocalStorage
├── types/
│   └── project.ts                # Interfaces y Enums
└── lib/
    ├── utils.ts                  # Utilidades (cn helper)
    └── validations.ts            # Esquemas Zod
```

## Decisiones Técnicas

### 1. shadcn/ui como Sistema de Diseño
**Por qué:** Velocidad de desarrollo y consistencia visual. Los componentes están construidos sobre Radix UI (accesibilidad nativa) y son completamente personalizables al residir en el proyecto.

### 2. Patrón Service Layer (`ProjectService`)
**Por qué:** Abstrae las operaciones de LocalStorage en un único punto. Esto hace el código **escalable**: migrar a una base de datos real solo requeriría modificar este servicio, sin tocar componentes ni hooks.

```typescript
// Actual (LocalStorage)
ProjectService.create(data);

// Futuro (API real) - Misma interfaz
ProjectService.create(data); // Internamente llamaría a fetch('/api/projects', ...)
```

### 3. Hydration Fix en useProjects
**Por qué:** LocalStorage no está disponible durante SSR. El hook maneja el estado `isHydrated` para evitar errores de hidratación y mostrar skeletons apropiados.

### 4. API Route Handlers "Híbridos"
**Decisión:** Los Route Handlers (`/api/projects`) están implementados con estructura REST completa, pero la persistencia real ocurre en el cliente.

**Razón técnica:** LocalStorage solo existe en el navegador. Los Route Handlers de Next.js se ejecutan en el servidor, donde `window` no está disponible.

**Beneficio:** La estructura está lista para backend real. Solo se necesitaría:
1. Conectar a base de datos (Prisma, Drizzle, etc.)
2. Modificar `ProjectService` para llamar a la API

### 5. Validación con Zod + React Hook Form
**Por qué:** 
- Zod provee validación type-safe declarativa
- React Hook Form minimiza re-renders y maneja estados de formulario
- `@hookform/resolvers` integra ambos seamlessly

### 6. Responsive Design Mobile-First
**Implementación:** 
- Tabla en desktop (`hidden md:block`)
- Cards en mobile (`md:hidden`)
- Breakpoints de Tailwind para transiciones suaves

## Funcionalidades Implementadas

- [x] Listado de proyectos con tabla/cards
- [x] Búsqueda por nombre o cliente
- [x] Creación de proyectos con validación
- [x] Detalle de proyecto individual
- [x] Marcar proyecto como DONE
- [x] Estados visuales (Badges con colores)
- [x] Empty states con CTAs
- [x] Skeleton loading screens
- [x] Toasts de feedback (éxito/error)
- [x] Persistencia en LocalStorage
- [x] API Route Handlers (estructura REST)

## Modelo de Datos

```typescript
enum ProjectStatus {
  PLANNED = 'PLANNED',
  IN_PROGRESS = 'IN_PROGRESS', 
  DONE = 'DONE'
}

interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
}
```

## Mejoras Futuras

| Mejora | Beneficio |
|--------|-----------|
| Dark mode | Mejor UX nocturna |
| Paginación | Rendimiento con muchos proyectos |
| Filtros por estado | Mejor organización |
| Edición de proyectos | CRUD completo |
| Confirmación de acciones | Prevenir errores |
| Tests (Vitest/Playwright) | Calidad y regresiones |
| Base de datos real | Persistencia permanente |
| Autenticación | Multi-usuario |
| Drag & drop (Kanban) | UX mejorada |

## Scripts Disponibles

```bash
npm run dev      # Desarrollo con Turbopack
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linting con ESLint
```

---

Desarrollado para la prueba técnica de **Soluciones KAPA OCHO LayerEight C.L**
