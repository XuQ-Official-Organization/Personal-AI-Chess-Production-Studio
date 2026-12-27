import { ApplicationState, ProjectMetadata, ProjectVersion } from '../types';

export interface WorkspaceOverview {
  currentProject: ProjectMetadata | null;
  recentProjects: ProjectMetadata[];
  activeJobs: any[];
  assetCount: number;
  totalScenes: number;
  storageUsed: number;
}

export interface QuickAction {
  id: string;
  label: string;
  action: 'create-project' | 'open-project' | 'new-production' | 'resume' | 'settings';
  shortcut?: string;
}

export class WorkspaceService {
  private recentProjects: ProjectMetadata[] = [];
  private maxRecent = 10;

  getRecentProjects(): ProjectMetadata[] {
    return this.recentProjects;
  }

  createProject(name: string, description: string = '', platform: string = 'both'): ProjectMetadata {
    const project: ProjectMetadata = {
      id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      name,
      description,
      platform,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      domainPack: null,
      tags: [],
    };

    // Add to recent projects
    const existingIdx = this.recentProjects.findIndex(p => p.id === project.id);
    if (existingIdx >= 0) {
      this.recentProjects.splice(existingIdx, 1);
    }
    this.recentProjects.unshift(project);

    // Keep only maxRecent
    this.recentProjects.splice(this.maxRecent);

    return project;
  }

  getQuickActions(): QuickAction[] {
    return [
      { id: 'create-project', label: 'Create New Project', action: 'create-project', shortcut: 'Ctrl+N' },
      { id: 'open-project', label: 'Open Project', action: 'open-project', shortcut: 'Ctrl+O' },
      { id: 'new-production', label: 'New Production', action: 'new-production' },
      { id: 'resume', label: 'Resume Last Project', action: 'resume', shortcut: 'Ctrl+Shift+R' },
      { id: 'settings', label: 'Settings', action: 'settings' },
    ];
  }
}
