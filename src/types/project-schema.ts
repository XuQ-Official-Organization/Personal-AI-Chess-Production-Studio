// Project File Schema and Migration Policy
// Defines the portable project format and migration rules for cross-platform compatibility

export interface ProjectFileSchema {
  version: '1.0.0';
  projectId: string;
  title: string;
  description: string;
  platform: 'android' | 'desktop' | 'both';
  status: 'active' | 'paused' | 'archived';
  creatorDNAVersion: string;
  creatorProfileVersions: string[];
  recipeVersions: string[];
  schemaVersion: string;
  createdAt: string;
  updatedAt: string;
  scenes: SceneFileSchema[];
  clips: ClipFileSchema[];
  assets: AssetFileSchema[];
  renderSettings: RenderSettingsSchema;
  revisionHistory: RevisionHistoryEntry[];
}

export interface SceneFileSchema {
  id: string;
  index: number;
  name: string;
  duration: number;
  timelineStart: number;
  timelineEnd: number;
  trackCount: number;
  assets: string[];
  subtitles: string[];
  transforms: TransformFileSchema;
}

export interface ClipFileSchema {
  id: string;
  sceneId: string;
  track: 'video' | 'audio' | 'image' | 'text' | 'subtitle';
  sourceAsset: string;
  startTime: number;
  endTime: number;
  startClipTime: number;
  endClipTime: number;
  transformation: TransformFileSchema;
}

export interface AssetFileSchema {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'effect' | 'font' | 'template';
  source: 'local' | 'imported' | 'generated' | 'domain-pack';
  path: string;
  size: number;
  checksum: string;
  licensing: 'fair-use' | 'creative-commons' | 'public-domain' | 'custom';
  attribution: string | null;
}

export interface TransformFileSchema {
  scale?: number;
  rotation?: number;
  translation: { x: number; y: number };
  anchor: { x: number; y: number };
}

export interface RenderSettingsSchema {
  format: 'mp4' | 'mov' | 'webm' | 'avi' | 'mkv';
  resolution: { width: number; height: number };
  frameRate: number;
  bitrate: number | null;
  audioCodec: string;
  videoCodec: string;
  preset: 'ultra-fast' | 'fast' | 'medium' | 'slow' | 'veryslow';
  quality: 'low' | 'medium' | 'high' | 'lossless';
}

export interface RevisionHistoryEntry {
  id: string;
  timestamp: string;
  version: number;
  changedBy: 'user' | 'agent' | 'system';
  changes: string[];
  preserved: string[];
  auditId: string;
}

// Migration policy types
export type MigrationDirection = 'forward' | 'backward' | 'sideways';

export interface MigrationPolicy {
  fromVersion: string;
  toVersion: string;
  requiredSteps: string[];
  breakingChanges: string[];
  preserves: string[];
 rollbackCompatible: boolean;
}

// Migration registry - tracks all schema migrations
export interface MigrationRegistry {
  [key: string]: MigrationPolicy;
}

// Version comparator - semantic versioning aware
export function compareVersions(v1: string, v2: string): -1 | 0 | 1 {
  const parseNum = (v: string) => v.split('.').map(Number).filter(n => !isNaN(n));
  const p1 = parseNum(v1);
  const p2 = parseNum(v2);
  
  const len = Math.max(p1.length, p2.length);
  for (let i = 0; i < len; i++) {
    const n1 = p1[i] || 0;
    const n2 = p2[i] || 0;
    if (n1 < n2) return -1;
    if (n1 > n2) return 1;
  }
  return 0;
}

// Migration validation - checks if a migration is valid and what it preserves
export function validateMigration(
  fromVersion: string,
  toVersion: string,
  policy: MigrationPolicy
): {
  valid: boolean;
  preserved: string[];
  breaking: string[];
  message: string;
} {
  const comparison = compareVersions(fromVersion, toVersion);
  if (comparison === -1) {
    return {
      valid: policy.rollbackCompatible,
      preserved: policy.preserves,
      breaking: policy.breakingChanges,
      message: `Migration from ${fromVersion} to ${toVersion} is forward migration`,
    };
  }
  if (comparison === 1) {
    return {
      valid: policy.rollbackCompatible,
      preserved: [],
      breaking: policy.breakingChanges,
      message: `Rollback from ${toVersion} to ${fromVersion}`,
    };
  }
  return {
    valid: true,
    preserved: policy.preserves,
    breaking: policy.breakingChanges,
    message: `Versions are equal: ${fromVersion}`,
  };
}
