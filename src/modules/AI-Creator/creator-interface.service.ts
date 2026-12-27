// AI Creator Interface - Natural Language Request Processor
// Model-agnostic interface that interprets user requests and coordinates production workflows

import { Task, AnalysisResult, NLRevisionInstruction, RevisionResult } from '../types';

export interface CreatorIntent {
  domain: 'chess' | 'documentary' | 'educational' | 'short-form' | 'news' | 'motion-graphics' | 'general';
  format: 'video' | 'image' | 'audio' | 'text' | 'mixed';
  targetDuration?: number;
  audience: 'beginner' | 'intermediate' | 'advanced' | 'all';
  style: 'formal' | 'casual' | 'educational' | 'narrative';
}

export interface CreatorCapabilities {
  canResearch: boolean;
  canScriptWrite: boolean;
  canStoryboard: boolean;
  canRenderPreview: boolean;
  canTargetedRevision: boolean;
  canExport: boolean;
  supportedFormats: ('video' | 'image' | 'audio' | 'text' | 'mixed')[];
  supportedDomains: CreatorIntent['domain'][];
}

export class CreatorAgent {
  private intent: CreatorIntent | null = null;
  private capabilities: CreatorCapabilities;

  constructor() {
    this.capabilities = {
      canResearch: true,
      canScriptWrite: true,
      canStoryboard: true,
      canRenderPreview: true,
      canTargetedRevision: true,
      canExport: true,
      supportedFormats: ['video', 'image', 'audio', 'text', 'mixed'],
    };
  }

  /**
   * Analyze a natural language user request and convert it into structured tasks.
   * The agent must not be hardcoded to one model - it uses the Kilo gateway
   * or whatever provider is available, with fallback logic.
   */
  async analyzeRequest(
    userRequest: string,
    projectContext?: { domain?: string; format?: string }
  ): Promise<{
    intent: CreatorIntent;
    tasks: Task[];
    estimatedDuration: number;
    recommendedProvider: string;
  }> {
    // Determine domain from request
    const domain = this.determineDomain(userRequest);
    const format = this.determineFormat(userRequest);

    const intent: CreatorIntent = {
      domain,
      format,
      audience: 'intermediate',
      style: 'educational',
    };

    // Convert analysis to concrete tasks
    const tasks = this.convertToTasks(intent, domain);

    // Estimate duration based on task complexity
    const estimatedDuration = this.estimateDuration(tasks, intent);

    // Recommend provider based on required capabilities
    const recommendedProvider = this.recommendProvider(tasks, intent);

    return {
      intent,
      tasks,
      estimatedDuration,
      recommendedProvider,
    };
  }

  private determineDomain(request: string): CreatorIntent['domain'] {
    const lower = request.toLowerCase();
    if (lower.includes('chess')) return 'chess';
    if (lower.includes('documentary')) return 'documentary';
    if (lower.includes('educational') || lower.includes('tutorial')) return 'educational';
    if (lower.includes('short') || lower.includes('tiktok') || lower.includes('reels')) return 'short-form';
    if (lower.includes('news') || lower.includes('current')) return 'news';
    if (lower.includes('motion') || lower.includes('animation')) return 'motion-graphics';
    return 'general';
  }

  private determineFormat(request: string): 'video' | 'image' | 'audio' | 'text' | 'mixed' {
    const lower = request.toLowerCase();
    if (lower.includes('video') || lower.includes('film') || lower.includes('movie')) return 'video';
    if (lower.includes('image') || lower.includes('gif') || lower.includes('animated')) return 'image';
    if (lower.includes('audio') || lower.includes('podcast') || lower.includes('voiceover')) return 'audio';
    if (lower.includes('mixed') || lower.includes('both')) return 'mixed';
    return 'video'; // default
  }

  /**
   * Convert the analyzed intent into concrete tasks following the production pipeline.
   */
  private convertToTasks(intent: CreatorIntent, domain: CreatorIntent['domain']): Task[] {
    const tasks: Task[] = [];

    // Research task if needed (for content that requires factual information)
    if (intent.domain !== 'general' || intent.format === 'video') {
      tasks.push({
        id: `task_research_${Date.now()}`,
        name: `Research: ${intent.domain}`,
        type: 'research',
        priority: 8,
        dependencies: [],
        assignedTo: 'agent',
        progress: 0,
      });
    }

    // Script generation task
    tasks.push({
      id: `task_script_${Date.now()}`,
      name: `Generate Script`,
      type: 'script',
      priority: 9,
      dependencies: tasks.filter(t => t.type === 'research').map(t => t.id),
      assignedTo: 'agent',
      progress: 0,
    });

    // Storyboard task
    tasks.push({
      id: `task_storyboard_${Date.now()}`,
      name: `Create Storyboard`,
      type: 'storyboard',
      priority: 7,
      dependencies: tasks.map(t => t.id),
      assignedTo: 'agent',
      progress: 0,
    });

    // Asset identification task
    tasks.push({
      id: `task_assets_${Date.now()}`,
      name: `Identify Assets`,
      type: 'asset',
      priority: 6,
      dependencies: tasks.map(t => t.id),
      assignedTo: 'agent',
      progress: 0,
    });

    // Timeline assembly task (for video)
    if (intent.format === 'video' || intent.format === 'mixed') {
      tasks.push({
        id: `task_timeline_${Date.now()}`,
        name: `Assemble Timeline`,
        type: 'timeline',
        priority: 7,
        dependencies: tasks.filter(t => t.type !== 'render').map(t => t.id),
        assignedTo: 'agent',
        progress: 0,
      });
    }

    // Render/export task (always last)
    tasks.push({
      id: `task_render_${Date.now()}`,
      name: `Render and Export`,
      type: 'render',
      priority: 5,
      dependencies: tasks.map(t => t.id),
      assignedTo: 'system',
      progress: 0,
    });

    return tasks;
  }

  /**
   * Recommend an AI provider based on the required tasks.
   * Follows Provider-Optional principle: local processing first,
   * then free-tier providers, then paid as last resort.
   */
  private recommendProvider(tasks: Task[], intent: CreatorIntent): string {
    const lowerIntent = intent.domain.toLowerCase();

    // Chess content - use local processing or free analysis
    if (lowerIntent === 'chess') {
      return 'local';
    }

    // Script generation - prefer local or free models
    if (tasks.some(t => t.type === 'script')) {
      return 'kilo'; // Kilo gateway with free/model-agnostic preference
    }

    // Research - can often use local knowledge bases
    if (tasks.some(t => t.type === 'research')) {
      return 'local';
    }

    // Default: kilo gateway
    return 'kilo';
  }

  /**
   * Handle a natural language revision instruction.
   * Only regenerate affected assets and dependent outputs.
   * Do not regenerate the entire video when a localized edit is sufficient.
   */
  async handleRevision(
    instruction: string,
    targetId: string,
    currentProject: any
  ): Promise<{
    success: boolean;
    changedAssets: string[];
    regeneratedAssets: string[];
    unchangedAssets: string[];
    error?: string;
  }> {
    // Parse the instruction and identify the target
    // In full implementation, this would use NLU to parse the instruction
    // and identify exactly what needs to change

    return {
      success: false,
      changedAssets: [],
      regeneratedAssets: [],
      unchangedAssets: [],
      error: 'Revision system - targeted edits pending full implementation',
    };
  }

  /**
   * Get the current capabilities of the creator agent.
   */
  getCapabilities(): CreatorCapabilities {
    return this.capabilities;
  }
}
