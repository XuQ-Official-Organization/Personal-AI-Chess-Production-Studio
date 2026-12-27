// Durable Task Queue and Diagnostics Foundation
// Manages task lifecycle, checkpoints, retry policies, and diagnostics tracking

import { ApplicationState, Task, ProductionJob } from '../types';

export interface TaskDiagnostics {
  taskId: string;
  taskType: string;
  statusHistory: Array<{
    status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
    timestamp: Date;
    progress: number;
    error?: string;
  }>;
  totalRuntime: number; // seconds
  retryCount: number;
  lastError: string | null;
  qualityMetrics: {
    completionTime: number;
    errorRate: number;
    assetReuseRate: number;
  };
}

export interface TaskQueue {
  queueId: string;
  name: string;
  tasks: Map<string, Task>;
  activeTask: string | null;
  completedCount: number;
  failedCount: number;
  paused: boolean;
}

export class TaskQueueManager {
  private queues: Map<string, TaskQueue> = new Map();
  private diagnostics: Map<string, TaskDiagnostics> = new Map();
  private readonly MAX_RETRIES = 3;
  private readonly MAX_FAILURE_RUNTIME = 300; // 5 minutes in seconds

  createQueue(queueId: string, name: string): TaskQueue {
    const queue: TaskQueue = {
      queueId,
      name,
      tasks: new Map(),
      activeTask: null,
      completedCount: 0,
      failedCount: 0,
      paused: false,
    };
    this.queues.set(queueId, queue);
    return queue;
  }

  addTask(queueId: string, task: Task): Task {
    const queue = this.queues.get(queueId);
    if (!queue) {
      throw new Error(`Queue ${queueId} not found`);
    }
    
    // Ensure task has required properties
    const completeTask = {
      ...task,
      status: task.status || 'pending',
      progress: task.progress ?? 0,
      startedAt: task.startedAt ?? null,
      completedAt: task.completedAt ?? null,
      error: task.error ?? null,
    };
    
    queue.tasks.set(task.id, completeTask);
    return completeTask;
  }

  startTask(queueId: string, taskId: string): Task | null {
    const queue = this.queues.get(queueId);
    const task = queue?.tasks.get(taskId);
    
    if (!queue || !task) return null;
    
    // Check if task can be started
    if (task.status !== 'pending') {
      return null;
    }
    
    // Check retry count
    const diagnostics = this.diagnostics.get(taskId);
    if (diagnostics && diagnostics.retryCount >= this.MAX_RETRIES) {
      this.failTask(queueId, taskId, 'Max retries exceeded');
      return null;
    }
    
    // Check if too much runtime already consumed
    if (diagnostics && diagnostics.totalRuntime >= this.MAX_FAILURE_RUNTIME) {
      this.failTask(queueId, taskId, 'Maximum failure runtime exceeded');
      return null;
    }
    
    // Start the task
    task.status = 'running';
    task.startedAt = new Date();
    task.progress = 0;
    queue.activeTask = taskId;
    
    // Record in diagnostics
    if (!this.diagnostics.has(taskId)) {
      this.diagnostics.set(taskId, {
        taskId,
        taskType: task.type,
        statusHistory: [],
        totalRuntime: 0,
        retryCount: 0,
        lastError: null,
        qualityMetrics: {
          completionTime: 0,
          errorRate: 0,
          assetReuseRate: 0,
        },
      });
    }
    
    const diag = this.diagnostics.get(taskId)!;
    diag.statusHistory.push({
      status: 'running',
      timestamp: new Date(),
      progress: task.progress,
    });
    
    queue.activeTask = taskId;
    queue.completedCount = 0; // Reset since we have an active task
    return task;
  }

  completeTask(queueId: string, taskId: string, success: boolean, progress: number = 100): Task | null {
    const queue = this.queues.get(queueId);
    const task = queue?.tasks.get(taskId);
    
    if (!queue || !task) return null;
    
    task.progress = progress;
    task.status = success ? 'completed' : 'failed';
    task.completedAt = new Date();
    queue.activeTask = null;
    queue.completedCount += success ? 1 : 0;
    queue.failedCount += success ? 0 : 1;
    
    // Update diagnostics
    const diag = this.diagnostics.get(taskId);
    if (diag) {
      diag.statusHistory.push({
        status: task.status,
        timestamp: new Date(),
        progress: task.progress,
      });
      diag.totalRuntime += (task.completedAt!.getTime() - task.startedAt!.getTime()) / 1000;
      if (!success) {
        diag.retryCount++;
        diag.lastError = task.error ?? 'Task failed';
      }
    }
    
    // If failed and under max retries, allow retry
    if (!success && diagnostics && diagnostics.retryCount < this.MAX_RETRIES) {
      task.status = 'pending';
      task.error = undefined;
      task.startedAt = null;
      task.completedAt = null;
      return task;
    }
    
    return task;
  }

  failTask(queueId: string, taskId: string, error: string): Task | null {
    const queue = this.queues.get(queueId);
    const task = queue?.tasks.get(taskId);
    
    if (!queue || !task) return null;
    
    return this.completeTask(queueId, taskId, false, 0);
  }

  getTaskStatus(queueId: string, taskId: string): {
    status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
    progress: number;
    error: string | null;
    retryCount: number;
    totalRuntime: number;
  } | null {
    const queue = this.queues.get(queueId);
    const task = queue?.tasks.get(taskId);
    const diag = this.diagnostics.get(taskId);
    
    if (!queue || !task || !diag) return null;
    
    return {
      status: task.status,
      progress: task.progress,
      error: task.error,
      retryCount: diag.retryCount,
      totalRuntime: diag.totalRuntime,
    };
  }

  getQueueStats(queueId: string): {
    totalTasks: number;
    completed: number;
    failed: number;
    active: string | null;
    successRate: number;
  } | null {
    const queue = this.queues.get(queueId);
    if (!queue) return null;
    
    const totalTasks = queue.tasks.size;
    const completed = queue.completedCount;
    const failed = queue.failedCount;
    const active = queue.activeTask;
    const successRate = totalTasks > 0 ? (completed / totalTasks) * 100 : 0;
    
    return {
      totalTasks,
      completed,
      failed,
      active,
      successRate,
    };
  }
}
