'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, CheckCircle2, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { useProject } from '@/hooks/useProjects';
import { ProjectStatus } from '@/types/project';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge, ProjectDetailSkeleton } from '@/components/shared';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { project, isLoading, isHydrated, updateProject } = useProject(id);

  const handleMarkAsDone = () => {
    const updated = updateProject({ status: ProjectStatus.DONE });
    
    if (updated) {
      toast.success('Proyecto completado', {
        description: `"${updated.name}" ha sido marcado como completado.`,
      });
    } else {
      toast.error('Error al actualizar', {
        description: 'No se pudo actualizar el estado del proyecto.',
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Loading state
  if (!isHydrated || isLoading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Detalle del Proyecto</h1>
          </div>
        </div>
        <ProjectDetailSkeleton />
      </div>
    );
  }

  // Not found
  if (!project) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Proyecto no encontrado</h1>
          </div>
        </div>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">
              El proyecto que buscas no existe o ha sido eliminado.
            </p>
            <Button asChild>
              <Link href="/projects">Volver al listado</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Volver</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Detalle del Proyecto</h1>
          <p className="text-muted-foreground">
            Información completa del proyecto
          </p>
        </div>
      </div>

      {/* Card de detalle */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl">{project.name}</CardTitle>
            <StatusBadge status={project.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Cliente */}
          <div className="flex items-start gap-3">
            <User className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Cliente</p>
              <p className="text-base">{project.client}</p>
            </div>
          </div>

          {/* Descripción */}
          {project.description && (
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Descripción</p>
              <p className="text-base text-foreground/90">{project.description}</p>
            </div>
          )}

          {/* Fechas */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fecha de creación</p>
                <p className="text-sm">{formatDate(project.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Última actualización</p>
                <p className="text-sm">{formatDate(project.updatedAt)}</p>
              </div>
            </div>
          </div>

          {/* ID del proyecto (para debug/referencia) */}
          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              ID: <code className="bg-muted px-1 py-0.5 rounded">{project.id}</code>
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between gap-2">
          <Button variant="outline" asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Link>
          </Button>
          
          {project.status !== ProjectStatus.DONE && (
            <Button onClick={handleMarkAsDone}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Marcar como Completado
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
