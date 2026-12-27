// Creator Agent - Model-Agnostic Natural Language Request Processor
// Not hardcoded to one AI model - uses Kilo gateway or available provider

export interface Task {
  id: string;
  projectId: string;
  name: string;
  type: 'research' | 'script' | 'storyboard' | 'asset' | 'timeline' | 'render' | 'edit';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  priority: number;
  dependencies: string[];
  assignedTo: 'user' | 'agent' | 'system';
  progress: number;
  startedAt: Date | null;
  completedAt: Date | null;
  error: string | null;
}

export interface AnalysisResult {
  intent: string;
  identifiedFormat: 'video' | 'image' | 'audio' | 'text' | 'mixed';
  requiredCapabilities: string[];
  estimatedSteps: number;
  suggestedDomainPack: string | null;
  confidence: number;
}

export interface NLRevisionInstruction {
  id: string;
  originalText: string;
  revisedText: string;
  instruction: string;
  target: 'clip' | 'scene' | 'script' | 'storyboard' | 'asset' | 'track';
  targetId: string;
  affectedDependencies: string[];
  confidence: number;
  requiresApproval: boolean;
}

export interface RevisionResult {
  success: boolean;
  changedAssets: string[];
  regeneratedAssets: string[];
  unchangedAssets: string[];
  error: string | null;
}

export class CreatorAgent {
  private readonly modelProvider: string = 'kilo';

  async analyzeRequest(
    userRequest: string,
    projectContext?: any
  ): Promise<AnalysisResult> {
    const lower = userRequest.toLowerCase();

    // Classify intent
    let intent: string;
    if (lower.includes('chess') || lower.includes('tournament')) {
      intent = 'chess-content';
    } else if (lower.includes('research') || lower.includes('find information')) {
      intent = 'research';
    } else if (lower.includes('script') || lower.includes('write')) {
      intent = 'scriptwriting';
    } else if (lower.includes('edit') || lower.includes('change')) {
      intent = 'editing';
    } else {
      intent = 'general';
    }

    // Identify format
    let format: 'video' | 'image' | 'audio' | 'text' | 'mixed';
    if (lower.includes('vertical video') || lower.includes('tiktok') || lower.includes('reels')) {
      format = 'video';
    } else if (lower.includes('audio') || lower.includes('podcast')) {
      format = 'audio';
    } else if (lower.includes('image') || lower.includes('gif')) {
      format = 'image';
    } else if (lower.includes('mixed')) {
      format = 'mixed';
    } else {
      format = 'video'; // default
    }

    // Identify required capabilities
    const capabilities: string[] = [];
    if (format === 'video' || format === 'mixed') {
      capabilities.push('timeline-management');
    }
    if (format === 'text' || format === 'mixed') {
      capabilities.push('scriptwriting');
    }
    if (lower.includes('chess')) {
      capabilities.push('pgn-parsing');
    }
    if (lower.includes('research') || lower.includes('find')) {
      capabilities.push('topic-discovery');
    }

    // Estimate steps
    let steps = 1;
    if (format === 'video') steps = 16;
    else if (format === 'audio') steps = 5;
    else if (format === 'text') steps = 3;
    else if (format === 'image') steps = 4;
    else if (format === 'mixed') steps = 12;
    if (intent === 'chess-content') steps += 4;
    if (intent === 'editing') steps += 2;

    // Suggest domain pack
    let domainPack: string | null = null;
    if (lower.includes('chess')) domainPack = 'chess';
    else if (lower.includes('documentary')) domainPack = 'documentary';
    else if (lower.includes('short') || lower.includes('tiktok')) domainPack = 'short-form';

    // Calculate confidence
    let confidence = 0.8;
    if (capabilities.length === 0) confidence = 0.1;
    else if (intent === 'chess-content' && !capabilities.includes('pgn-parsing')) confidence -= 0.1;

    return {
      intent,
      identifiedFormat: format,
      requiredCapabilities: capabilities,
      estimatedSteps: Math.max(steps, 1),
      suggestedDomainPack: domainPack,
      confidence: Math.max(confidence, 0.1),
    };
  }

  async convertToTasks(
    analysis: AnalysisResult,
    projectId: string
  ): Promise<Task[]> {
    const tasks: Task[] = [];

    // Research task if needed
    if (analysis.requiredCapabilities.includes('topic-discovery')) {
      tasks.push({
        id: `task_research_${Date.now()}`,
        projectId,
        name: `Research: ${analysis.intent}`,
        type: 'research',
        priority: 8,
        dependencies: [],
        assignedTo: 'agent',
        progress: 0,
      });
    }

    // Script task if needed
    if (analysis.requiredCapabilities.includes('scriptwriting')) {
      tasks.push({
        id: `task_script_${Date.now()}`,
        projectId,
        name: `Generate Script`,
        type: 'script',
        priority: 9,
        dependencies: tasks.filter(t => t.type === 'research').map(t => t.id),
        assignedTo: 'agent',
        progress: 0,
      });
    }

    // Timeline task for video
    if (analysis.identifiedFormat === 'video' || analysis.identifiedFormat === 'mixed') {
      tasks.push({
        id: `task_timeline_${Date.now()}`,
        projectId,
        name: 'Assemble Timeline',
        type: 'timeline',
        priority: 7,
        dependencies: tasks.map(t => t.id),
        assignedTo: 'agent',
        progress: 0,
      });
    }

    // Render task
    tasks.push({
      id: `task_render_${Date.now()}`,
      projectId,
      name: 'Render and Export',
      type: 'render',
      priority: 5,
      dependencies: tasks.map(t => t.id),
      assignedTo: 'system',
      progress: 0,
    });

    return tasks;
  }

  handleRevision(
    projectId: string,
    instruction: string,
    targetId: string
  ): RevisionResult {
    // Simple revision handling - in full implementation,
    // this would parse the instruction and apply targeted changes
    return {
      success: false,
      changedAssets: [],
      regeneratedAssets: [],
      unchangedAssets: [],
      error: 'Revision system - targeted edits pending full implementation',
    };
  }
}
