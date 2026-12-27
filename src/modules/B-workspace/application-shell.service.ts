// Application Shell - Android and Desktop Experience Foundation
// Manages the application shell, navigation, and platform-specific capabilities

import { ApplicationState, ProjectMetadata, ProjectVersion } from '../types';

export interface ApplicationShellState {
  platform: 'android' | 'desktop' | 'both';
  isInitialized: boolean;
  isOnline: boolean;
  lastUpdateCheck: Date;
  version: string;
  buildNumber: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  category: 'project' | 'production' | 'settings' | 'help';
  permissions: string[];
  visibleOn: 'android' | 'desktop' | 'both';
}

export interface ApplicationCapabilities {
  canCreateProject: boolean;
  canEditProject: boolean;
  canRenderPreview: boolean;
  canExport: boolean;
  canImportProject: boolean;
  canUseAI: boolean;
  canOfflineMode: boolean;
  maxProjectSizeMB: number;
}

export class ApplicationShell {
  private state: ApplicationShellState;
  private navigationItems: NavigationItem[];
  private capabilities: ApplicationCapabilities;

  constructor(state: ApplicationState) {
    this.state = {
      platform: state.platform || 'both',
      isInitialized: false,
      isOnline: false,
      lastUpdateCheck: new Date(),
      version: '1.0.0',
      buildNumber: '1',
    };
    this.navigationItems = this.initializeNavigation();
    this.capabilities = this.initializeCapabilities();
  }

  private initializeNavigation(): NavigationItem[] {
    const isAndroid = this.state.platform === 'android' || this.state.platform === 'both';
    const isDesktop = this.state.platform === 'desktop' || this.state.platform === 'both';

    const items: NavigationItem[] = [
      // Project navigation (both platforms)
      {
        id: 'projects',
        label: 'Projects',
        path: '/projects',
        icon: 'folder',
        category: 'project',
        permissions: ['project-view'],
        visibleOn: 'both',
      },
      {
        id: 'create-project',
        label: 'New Project',
        path: '/projects/new',
        icon: 'plus',
        category: 'project',
        permissions: ['project-create'],
        visibleOn: 'both',
      },

      // Desktop-specific navigation
      ...(isDesktop
        ? [
          {
            id: 'editor',
            label: 'Editor',
            path: '/editor',
            icon: 'edit',
            category: 'production',
            permissions: ['project-edit'],
            visibleOn: 'desktop',
          },
          {
            id: 'render',
            label: 'Render',
            path: '/render',
            icon: 'render',
            category: 'production',
            permissions: ['render-preview'],
            visibleOn: 'desktop',
          },
        ]
        : []
      ),

      // Android-specific navigation
      ...(isAndroid
        ? [
          {
            id: 'review',
            label: 'Review',
            path: '/review',
            icon: 'review',
            category: 'production',
            permissions: ['project-review'],
            visibleOn: 'android',
          },
          {
            id: 'preview',
            label: 'Preview',
            path: '/preview',
            icon: 'preview',
            category: 'production',
            permissions: ['preview'],
            visibleOn: 'android',
          },
        ]
        : [])
      ,

      // Settings (both platforms)
      {
        id: 'settings',
        label: 'Settings',
        path: '/settings',
        icon: 'settings',
        category: 'settings',
        permissions: ['settings-view'],
        visibleOn: 'both',
      },
      {
        id: 'help',
        label: 'Help',
        path: '/help',
        icon: 'help',
        category: 'help',
        permissions: ['help-access'],
        visibleOn: 'both',
      },
    ];

    return items;
  }

  getNavigation(): NavigationItem[] {
    return this.navigationItems;
  }

  getCapabilities(): ApplicationCapabilities {
    return {
      canCreateProject: true,
      canEditProject: this.state.platform !== 'android' || this.state.platform === 'both',
      canRenderPreview: this.state.platform !== 'android' || this.state.platform === 'both',
      canExport: this.state.platform !== 'android' || this.state.platform === 'both',
      canImportProject: true,
      canUseAI: true,
      canOfflineMode: true,
      maxProjectSizeMB: 1000,
    };
  }

  checkOnlineStatus(): boolean {
    this.state.isOnline = navigator.onLine;
    return this.state.isOnline;
  }

  requestUpdateCheck(): Promise<{
    currentVersion: string;
    latestVersion: string;
    updateAvailable: boolean;
    forceUpdate: boolean;
  }> {
    return new Promise(resolve => {
      resolve({
        currentVersion: this.state.version,
        latestVersion: '1.1.0',
        updateAvailable: false,
        forceUpdate: false,
      });
    });
  }
}
