'use client';

import { Project, CreateProjectDTO, UpdateProjectDTO, ProjectStatus } from '@/types/project';

const STORAGE_KEY = 'kapa_projects';

function generateId(): string {
  return `proj_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function getStoredProjects(): Project[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as Project[];
  } catch {
    return [];
  }
}

function saveProjects(projects: Project[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export const ProjectService = {
  getAll(): Project[] {
    return getStoredProjects();
  },

  getById(id: string): Project | null {
    const projects = getStoredProjects();
    return projects.find((p) => p.id === id) || null;
  },

  create(data: CreateProjectDTO): Project {
    const projects = getStoredProjects();
    const now = new Date().toISOString();
    
    const newProject: Project = {
      id: generateId(),
      name: data.name,
      client: data.client,
      status: data.status || ProjectStatus.PLANNED,
      description: data.description,
      createdAt: now,
      updatedAt: now,
    };
    
    projects.push(newProject);
    saveProjects(projects);
    return newProject;
  },

  update(id: string, data: UpdateProjectDTO): Project | null {
    const projects = getStoredProjects();
    const index = projects.findIndex((p) => p.id === id);
    
    if (index === -1) return null;
    
    const updatedProject: Project = {
      ...projects[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    projects[index] = updatedProject;
    saveProjects(projects);
    return updatedProject;
  },

  delete(id: string): boolean {
    const projects = getStoredProjects();
    const filtered = projects.filter((p) => p.id !== id);
    
    if (filtered.length === projects.length) return false;
    
    saveProjects(filtered);
    return true;
  },

  search(query: string): Project[] {
    const projects = getStoredProjects();
    const lowerQuery = query.toLowerCase();
    
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.client.toLowerCase().includes(lowerQuery)
    );
  },
};
