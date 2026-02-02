'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { ProjectStatus } from '@/types/project';
import { projectFormSchema, ProjectFormValues } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface ProjectFormProps {
  onSubmit: (data: ProjectFormValues) => Promise<void>;
  isSubmitting?: boolean;
  defaultValues?: Partial<ProjectFormValues>;
  submitLabel?: string;
}

const statusOptions = [
  { value: ProjectStatus.PLANNED, label: 'Planificado' },
  { value: ProjectStatus.IN_PROGRESS, label: 'En Progreso' },
  { value: ProjectStatus.DONE, label: 'Completado' },
];

export function ProjectForm({
  onSubmit,
  isSubmitting = false,
  defaultValues,
  submitLabel = 'Crear Proyecto',
}: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      client: '',
      status: ProjectStatus.PLANNED,
      description: '',
      ...defaultValues,
    },
  });

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>Información del Proyecto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Nombre */}
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Nombre del proyecto *
            </label>
            <Input
              id="name"
              placeholder="Ej: Rediseño de plataforma web"
              {...register('name')}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Cliente */}
          <div className="space-y-2">
            <label htmlFor="client" className="text-sm font-medium">
              Cliente *
            </label>
            <Input
              id="client"
              placeholder="Ej: KAPA OCHO"
              {...register('client')}
              aria-invalid={!!errors.client}
            />
            {errors.client && (
              <p className="text-sm text-destructive">{errors.client.message}</p>
            )}
          </div>

          {/* Estado */}
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">
              Estado *
            </label>
            <select
              id="status"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              {...register('status')}
              aria-invalid={!!errors.status}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.status && (
              <p className="text-sm text-destructive">{errors.status.message}</p>
            )}
          </div>

          {/* Descripción */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Descripción <span className="text-muted-foreground">(opcional)</span>
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="Describe brevemente el proyecto..."
              className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none"
              {...register('description')}
              aria-invalid={!!errors.description}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => window.history.back()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {submitLabel}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
