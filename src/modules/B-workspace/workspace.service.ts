// Workspace Service - Application Shell and Project Management
// Manages the user's workspace environment, project list, and portable project format

import { ApplicationState, ProjectMetadata, ProjectVersion } from '../types';

export interface WorkspaceOverview {
  currentProject: ProjectMetadata | null;
  recentProjects: ProjectMetadata[];
  activeJobs: any[];
  assetCount: number;
  totalScenes: number;
  storageUsed: number;
}

export interface ProjectPortfolio {
  id: string;
  name: string;
  description: string;
  platform: 'android' | 'desktop' | 'both';
  status: 'active' | 'paused' | 'archived';
  createdAt: Date;
  version: number;
  domainPack: string | null;
  tags: string[];
}

export class WorkspaceService {
  private recentProjects: ProjectMetadata[] = [];
  private maxRecent = 15;
  private projectDb: Map<string, ProjectVersion> = new Map();

  constructor(private state: ApplicationState) {}

  // Application shell initialization
  initializeAppShell(platform: 'android' | 'desktop' | 'both'): void {
    this.state.platform = platform;
    this.state.settings = {
      ...this.state.settings,
      platform,
      autoSaveEnabled: true,
      notificationsEnabled: true,
      accessibility: {
        highContrast: false,
        reducedMotion: false,
        fontSize: 'medium',
      },
    };
  }

  // Project workspace management
  createProject(name: string, description: string = ''): ProjectVersion {
    const projectId = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const metadata: ProjectMetadata = {
      id: projectId,
      name,
      description,
      platform: this.state.platform || 'both',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      domainPack: null,
      tags: [],
    };

    const version: ProjectVersion = {
      id: `${projectId}_v1`,
      projectId,
      version: 1,
      title: name,
      description,
      scenes: [],
      clips: [],
      creatorDNAId: null,
      profileId: null,
      isCheckpoint: false,
      createdAt: new Date(),
      createdBy: 'user',
    };

    this.projectDb.set(projectId, version);
    this.addToRecentProjects(metadata);
    return version;
  }

  private addToRecentProjects(metadata: ProjectMetadata): void {
    const existingIdx = this.recentProjects.findIndex(
      (p) => p.id === metadata.id
    );
    if (existingIdx >= 0) {
      this.recentProjects.splice(existingIdx, 1);
    }
    this.recentProjects.unshift(metadata);
    if (this.recentProjects.length > this.maxRecent) {
      this.recentProjects.pop();
    }
  }

  loadProject(projectId: string): ProjectVersion | null {
    const project = this.projectDb.get(projectId);
    if (project) {
      this.state.currentProject = project;
    }
    return project || null;
  }

  listProjects(): ProjectMetadata[] {
    return this.recentProjects.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      platform: this.state.platform || 'both',
      status: p.status,
      createdAt: p.createdAt,
      version: p.version,
      domainPack: p.domainPack,
      tags: p.tags,
    }));
  }

  // Portable project format - save/load for cross-platform compatibility
  exportProject(projectId: string): string {
    const project = this.projectDb.get(projectId);
    if (!project) return '';
    // Return JSON serialization for portable format
    return JSON.stringify({
      projectId,
      version: project.version,
      title: project.title,
      description: project.description,
      scenes: project.scenes.map((s) => ({
        id: s.id,
        index: s.index,
        name: s.name,
        duration: s.duration,
      })),
      clips: project.clips.map((c) => ({
        id: c.id,
        sceneId: c.sceneId,
        track: c.track,
        sourceAsset: c.sourceAsset,
        startTime: c.startTime,
        endTime: c.endTime,
      })),
      creatorDNAId: project.creatorDNAId,
      profileId: project.profileId,
    });
  }

  importProject(jsonStr: string): ProjectVersion | null {
    try {
      const data = JSON.parse(jsonStr);
      const project = this.createProject(data.title, data.description);
      project.version = data.version;
      // In a full implementation, would restore scenes, clips, etc.
      return project;
    } catch (e) {
      console.error('Failed to import project:', e);
      return null;
    }
  }

  // Autosave and versioning
  autosaveProject(projectId: string, changes: Partial<ProjectVersion>): void {
    const project = this.projectDb.get(projectId);
    if (!project) return;
    project.updatedAt = new Date();
    Object.assign(project, changes);
    project.version++;
    this.addToRecentProjects({
      id: project.id,
      name: project.title,
      description: project.description,
      platform: this.state.platform || 'both',
      status: 'active',
      createdAt: project.createdAt,
    });
  }

  createCheckpoint(projectId: string, name: string): ProjectVersion {
    const project = this.projectDb.get(projectId);
    if (!project) return null;
    const checkpoint: ProjectVersion = {
      ...project,
      id: `${project.id}_ckpt_${Date.now()}`,
      isCheckpoint: true,
      title: `${project.title} - ${name}`,
      version: project.version,
    };
    this.projectDb.set(checkpoint.id, checkpoint);
    return checkpoint;
  }

  restoreCheckpoint(checkpointId: string): ProjectVersion | null {
    const checkpoint = this.projectDb.get(checkpointId);
    if (!checkpoint || !checkpoint.isCheckpoint) return null;
    // Return a copy of the checkpoint state
    const project = this.projectDb.get(checkpoint.projectId as string);
    if (!project) return null;
    return { ...checkpoint };
  }

  // Tool registry and permission broker (beginning foundation)
  registerTool(name: string, schema: any, permissions: string[]): void {
    // Foundation for tool registry and permission broker
    // Will be expanded in later phases
    if (!this.state.settings.toolRegistry) {
      this.state.settings.toolRegistry = {};
    }
    this.state.settings.toolRegistry[name] = {
      schema,
      permissions,
      lastUsed: new Date(),
    };
  }

  checkToolPermission(tool: string, userRole: string): boolean {
    const registry = this.state.settings.toolRegistry;
    if (!registry || !registry[tool]) return false;
    return registry[tool].permissions.includes(userRole);
  }

  // Audit trail foundation
  recordAuditEvent(event: {
    type: string;
    action: string;
    projectId: string | null;
    userId: string;
    timestamp: Date;
    details: any;
  }): void {
    if (!this.state.settings.auditTrail) {
      this.state.settings.auditTrail = [];
    }
    this.state.settings.auditTrail.push(event);
    // Keep only last 1000 events
    if (this.state.settings.auditTrail.length > 1000) {
      this.state.settings.auditTrail.shift();
    }
  }

  getAuditHistory(): any[] {
    return this.state.settings.auditTrail || [];
  }
}
