'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import { Button } from '@/components/ui/button';
import {
  SearchInput,
  ProjectTable,
  ProjectCard,
  EmptyState,
  ProjectTableSkeleton,
  ProjectGridSkeleton,
} from '@/components/shared';

export default function ProjectsPage() {
  const { projects, isLoading, isHydrated } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projects;
    
    const query = searchQuery.toLowerCase();
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.client.toLowerCase().includes(query)
    );
  }, [projects, searchQuery]);

  // Mostrar skeletons mientras se hidrata desde LocalStorage
  if (!isHydrated || isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Proyectos</h1>
            <p className="text-muted-foreground">
              Gestiona y visualiza todos tus proyectos
            </p>
          </div>
        </div>
        {/* Skeleton para desktop */}
        <div className="hidden md:block">
          <ProjectTableSkeleton />
        </div>
        {/* Skeleton para mobile */}
        <div className="md:hidden">
          <ProjectGridSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Proyectos</h1>
          <p className="text-muted-foreground">
            Gestiona y visualiza todos tus proyectos
          </p>
        </div>
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Proyecto
          </Link>
        </Button>
      </div>

      {/* Barra de búsqueda */}
      {projects.length > 0 && (
        <div className="flex items-center gap-4">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
          <span className="text-sm text-muted-foreground">
            {filteredProjects.length} de {projects.length} proyectos
          </span>
        </div>
      )}

      {/* Contenido principal */}
      {projects.length === 0 ? (
        <EmptyState />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          title="Sin resultados"
          description={`No se encontraron proyectos que coincidan con "${searchQuery}"`}
          showAction={false}
        />
      ) : (
        <>
          {/* Vista de tabla para desktop */}
          <div className="hidden md:block">
            <ProjectTable projects={filteredProjects} />
          </div>

          {/* Vista de cards para mobile */}
          <div className="grid gap-4 md:hidden">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
