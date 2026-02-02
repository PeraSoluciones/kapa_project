'use client';

import { useState, useEffect, useCallback } from 'react';
import { Project, CreateProjectDTO, UpdateProjectDTO } from '@/types/project';
import { ProjectService } from '@/services/ProjectService';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadProjects = () => {
      const stored = ProjectService.getAll();
      setProjects(stored);
      setIsHydrated(true);
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  const refresh = useCallback(() => {
    setProjects(ProjectService.getAll());
  }, []);

  const createProject = useCallback((data: CreateProjectDTO): Project => {
    const newProject = ProjectService.create(data);
    setProjects((prev) => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback(
    (id: string, data: UpdateProjectDTO): Project | null => {
      const updated = ProjectService.update(id, data);
      if (updated) {
        setProjects((prev) =>
          prev.map((p) => (p.id === id ? updated : p))
        );
      }
      return updated;
    },
    []
  );

  const deleteProject = useCallback((id: string): boolean => {
    const success = ProjectService.delete(id);
    if (success) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
    }
    return success;
  }, []);

  const searchProjects = useCallback((query: string): Project[] => {
    if (!query.trim()) {
      return projects;
    }
    return ProjectService.search(query);
  }, [projects]);

  return {
    projects,
    isLoading,
    isHydrated,
    refresh,
    createProject,
    updateProject,
    deleteProject,
    searchProjects,
  };
}

export function useProject(id: string) {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadProject = () => {
      const found = ProjectService.getById(id);
      setProject(found);
      setIsHydrated(true);
      setIsLoading(false);
    };

    loadProject();
  }, [id]);

  const updateProject = useCallback(
    (data: UpdateProjectDTO): Project | null => {
      const updated = ProjectService.update(id, data);
      if (updated) {
        setProject(updated);
      }
      return updated;
    },
    [id]
  );

  return {
    project,
    isLoading,
    isHydrated,
    updateProject,
  };
}
