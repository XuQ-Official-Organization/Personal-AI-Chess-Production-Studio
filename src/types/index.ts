export type Platform = 'android' | 'desktop' | 'both';

export type ProjectStatus = 'active' | 'paused' | 'archived' | 'deleted';

export type EditorTrackType = 'video' | 'audio' | 'image' | 'text' | 'subtitle';

export type ClipOperation = 'trim' | 'split' | 'merge' | 'move' | 'resize' | 'crop' | 'transform';

export type RenderFormat = 'mp4' | 'mov' | 'webm' | 'avi' | 'mkv';

export type ExportTarget = 'local' | 'cloud' | 'social-media';

export type CreatorDNAKey =
  | 'preferredFormats'
  | 'editingPreferences'
  | 'pacingPreferences'
  | 'visualDirection'
  | 'narrationPreferences'
  | 'subtitleStyle'
  | 'colorPreferences'
  | 'compositionRules'
  | 'productionDefaults';

export type CreatorProfileType =
  | 'contentFormat'
  | 'storyStructure'
  | 'pacing'
  | 'visualTechniques'
  | 'editingPatterns'
  | 'educationalMethods'
  | 'sceneComposition'
  | 'narrativeTechniques';

export type DomainPackName = 'chess' | 'documentary' | 'educational' | 'short-form' | 'news' | 'motion-graphics';

export type RevisionOperation = 'regenerate' | 'edit' | 'move' | 'replace' | 'delete';

export type TaskType = 'research' | 'script' | 'storyboard' | 'asset' | 'timeline' | 'render' | 'edit';

export type NodeStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';

export type NaturalLanguageInstruction = string;

export type RevisionStatus = 'pending' | 'approved' | 'executed' | 'rolled-back';

export type ProviderName = 'kilo' | 'openai' | 'anthropic' | 'gemini' | 'local' | string;

export type CapabilityStatus =
  | 'supported'
  | 'unsupported'
  | 'free-tier-only'
  | 'requires-credits'
  | 'rate-limited';

export type ProviderHealth = 'healthy' | 'degraded' | 'unavailable';

export type SearchResultType = 'website' | 'database' | 'api' | 'document' | 'other';

export type ClaimStatus = 'verified' | 'disputed' | 'unverified' | 'false';

export type AccountType = 'owner' | 'administrator' | 'operator' | 'viewer';

export type AuthenticationState = 'unauthenticated' | 'authenticated' | 'session-expired';

export type AccessibilityLevel = 'AA' | 'AAA' | 'basic';

export type LocalizationKey = string;

export type MigrationName =
  | '0001' | '0002' | '0003' | '0004' | '0005' | '0006' | '0007' | '0008'
  | '0009' | '0010' | '0011' | '0012' | '0013' | '0014' | '0015' | '0016'
  | '0017' | '0018' | '0019' | '0020' | '0021' | '0022' | '0023' | '0024'
  | '0025' | '0026' | '0027' | '0028' | '0029' | '0030' | '0031' | '0032'
  | '0033' | '0034' | '0035' | '0036' | '0037' | '0038' | '0039' | '0040';

export type TacticalPatternType =
  | 'fork'
  | 'pin'
  | 'skewer'
  | 'discovered-attack'
  | 'double-check'
  | 'zwischenzug';

// Export all types
