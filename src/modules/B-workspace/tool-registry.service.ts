// Tool Registry and Permission Broker Foundation
// Declares available tools, their schemas, capabilities, and permission requirements
// Foundation for audit trail and Strict $0 enforcement

import { ApplicationState } from '../types';

export interface ToolSchema {
  name: string;
  description: string;
  inputs: {
    type: string;
    description: string;
    default?: any;
  }[];
  outputs: {
    type: string;
    description: string;
  };
  capability: 'research' | 'script' | 'storyboard' | 'asset' | 'timeline' | 'render' | 'edit';
  networkRequired: boolean;
  quotaClass: 'free' | 'paid';
  dataSentExternally: boolean;
  consentRequired: boolean;
}

export interface PermissionProfile {
  role: 'owner' | 'administrator' | 'operator' | 'viewer';
  allowedTools: string[];
  deniedTools: string[];
  budgetClass: 'free' | 'paid';
}

export class ToolRegistry {
  private schemas: Map<string, ToolSchema> = new Map();
  private permissions: Map<string, PermissionProfile> = new Map();
  private auditTrail: Array<{
    timestamp: Date;
    action: string;
    tool: string;
    userId: string;
    granted: boolean;
    reason: string;
  }> = [];

  constructor(private state: ApplicationState) {
    // Initialize with foundation tools
    this.registerFoundationTools();
  }

  private registerFoundationTools(): void {
    // Research tool - requires network, free tier
    this.registerTool('research', {
      name: 'research',
      description: 'Topic discovery and source collection',
      inputs: [
        { type: 'string', description: 'Search query', default: '' },
        { type: 'string', description: 'Topic focus', default: 'general' },
      ],
      outputs: { type: 'string', description: 'Research summary' },
      capability: 'research',
      networkRequired: true,
      quotaClass: 'free',
      dataSentExternally: true,
      consentRequired: true,
    });

    // Script generation tool
    this.registerTool('script-gen', {
      name: 'script-gen',
      description: 'Script generation and structured writing',
      inputs: [
        { type: 'string', description: 'Topic or brief', default: '' },
        { type: 'string', description: 'Style guide', default: 'educational' },
      ],
      outputs: { type: 'string', description: 'Generated script' },
      capability: 'script',
      networkRequired: true,
      quotaClass: 'free',
      dataSentExternally: true,
      consentRequired: true,
    });

    // Tool registry initialization record
    this.recordAudit('system', 'tool-registry-initialized', 'system', 'owner',
      'Foundation tools registered for Universal Creator Studio');
  }

  registerTool(schema: ToolSchema): void {
    this.schemas.set(schema.name, schema);
  }

  getToolSchema(name: string): ToolSchema | undefined {
    return this.schemas.get(name);
  }

  checkPermission(tool: string, role: string): boolean {
    const profile = this.permissions.get(role);
    if (!profile) return false;
    return profile.allowedTools.includes(tool) && !profile.deniedTools.includes(tool);
  }

  requestTool(tool: string, role: string, userId: string): {
    granted: boolean;
    reason: string;
  } {
    const granted = this.checkPermission(tool, role);
    const reason = granted 
      ? 'Permission granted per role profile'
      : `Tool ${tool} denied for role ${role}`;
    
    this.recordAudit({
      timestamp: new Date(),
      action: 'tool-request',
      tool,
      userId,
      granted,
      reason,
    });
    
    return { granted, reason };
  }

  private recordAudit(event: {
    timestamp: Date;
    action: string;
    tool: string;
    userId: string;
    granted: boolean;
    reason: string;
  }): void {
    this.auditTrail.push(event);
    // Keep only last 500 events
    if (this.auditTrail.length > 500) {
      this.auditTrail.shift();
    }
  }

  getAuditHistory(): Array<{
    timestamp: Date;
    action: string;
    tool: string;
    userId: string;
    granted: boolean;
    reason: string;
  }> {
    return [...this.auditTrail];
  }
}
