export enum ProjectStatus {
  PLANNED = 'PLANNED',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectDTO {
  name: string;
  client: string;
  status: ProjectStatus;
  description?: string;
}

export interface UpdateProjectDTO {
  name?: string;
  client?: string;
  status?: ProjectStatus;
  description?: string;
}
