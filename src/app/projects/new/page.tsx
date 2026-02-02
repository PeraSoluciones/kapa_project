'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { useProjects } from '@/hooks/useProjects';
import { ProjectFormValues } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { ProjectForm } from '@/components/shared';

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject } = useProjects();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ProjectFormValues) => {
    setIsSubmitting(true);
    
    try {
      const project = createProject({
        name: data.name,
        client: data.client,
        status: data.status,
        description: data.description || undefined,
      });

      toast.success('Proyecto creado exitosamente', {
        description: `"${project.name}" ha sido añadido a tus proyectos.`,
      });

      router.push('/projects');
    } catch (error) {
      toast.error('Error al crear el proyecto', {
        description: 'Por favor, intenta nuevamente.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <h1 className="text-2xl font-bold tracking-tight">Nuevo Proyecto</h1>
          <p className="text-muted-foreground">
            Completa la información para crear un nuevo proyecto
          </p>
        </div>
      </div>

      {/* Formulario */}
      <ProjectForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  );
}
