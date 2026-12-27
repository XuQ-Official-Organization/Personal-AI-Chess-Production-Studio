// Production Engine - Application-Owned Subsystem
// Engine-First Architecture: Deterministic production separated from generative synthesis

export interface ProjectMetadata {
  id: string;
  name: string;
  description: string;
  platform: 'android' | 'desktop' | 'both';
  status: 'active' | 'paused' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  version: number;
  domainPack: string | null;
  tags: string[];
}

export interface ProjectVersion {
  id: string;
  projectId: string;
  version: number;
  title: string;
  description: string;
  scenes: SceneMetadata[];
  clips: ClipMetadata[];
  creatorDNAId: string | null;
  profileId: string | null;
  isCheckpoint: boolean;
  createdAt: Date;
  createdBy: 'user' | 'agent' | 'system';
}

export interface SceneMetadata {
  id: string;
  versionId: string;
  index: number;
  name: string;
  duration: number;
  timelineStart: number;
  timelineEnd: number;
  trackCount: number;
  assets: AssetRef[];
  subtitles: SubtitleRef[];
}

export interface AssetRef {
  assetId: string;
  role: 'primary' | 'secondary' | 'background';
}

export interface ClipMetadata {
  id: string;
  sceneId: string;
  track: 'video' | 'audio' | 'image' | 'text' | 'subtitle';
  position: number;
  sourceAsset: string;
  startTime: number;
  endTime: number;
  startClipTime: number;
  endClipTime: number;
  transformation: TransformData;
  effects: Effect[];
  isLocked: boolean;
}

export interface AssetMetadata {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'effect' | 'font' | 'template';
  source: 'local' | 'imported' | 'generated' | 'domain-pack';
  path: string;
  size: number;
  width: number | null;
  height: number | null;
  duration: number | null;
  metadata: AssetMetadataEntry[];
  tags: string[];
  categories: string[];
  checksum: string;
  licensing: 'fair-use' | 'creative-commons' | 'public-domain' | 'custom';
  attribution: string | null;
  usageCount: number;
  lastUsed: Date | null;
}

export interface AssetMetadataEntry {
  key: string;
  value: string;
}

export interface ScriptEntry {
  id: string;
  sceneId: string;
  index: number;
  text: string;
  narrator: string | null;
  timing: { start: number; end: number };
  style: { font: string; size: number; color: string; position: string };
}

export interface StoryboardPanel {
  id: string;
  sceneId: string;
  index: number;
  description: string;
  visualDirection: string;
  requiredAssets: AssetRef[];
  cameraAngle: 'wide' | 'medium' | 'close-up' | 'over-the-shoulder';
  characterPositions: CharacterPosition[];
}

export interface CharacterPosition {
  name: string;
  x: number;
  y: number;
}

export interface ResearchSource {
  id: string;
  title: string;
  url: string;
  type: 'website' | 'database' | 'api' | 'document' | 'other';
  credibility: 'high' | 'medium' | 'low' | 'unknown';
  domain: string;
  retrievedAt: Date;
  verified: boolean;
  claimsVerified: ClaimVerification[];
  attribution: string;
}

export interface ClaimVerification {
  claim: string;
  status: 'verified' | 'disputed' | 'unverified' | 'false';
  evidence: string;
  sourceId: string;
}

export interface ResearchNotes {
  id: string;
  projectId: string;
  topic: string;
  notes: string;
  verifiedFacts: string[];
  disputedClaims: string[];
  opinions: string[];
  unverified: string[];
  sources: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductionJob {
  id: string;
  projectId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  currentStep: 'research' | 'script' | 'storyboard' | 'assets' | 'assembly' | 'render' | 'export';
  startedAt: Date | null;
  completedAt: Date | null;
  error: string | null;
}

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

export interface TrackDefinition {
  id: string;
  projectId: string;
  type: 'video' | 'audio' | 'image' | 'text' | 'subtitle';
  name: string;
  clips: ClipMetadata[];
  isLocked: boolean;
  isVisible: boolean;
  volume?: number;
}

export interface TimelineState {
  projectId: string;
  tracks: TrackDefinition[];
  currentTime: number;
  zoom: number;
  selectedClip: ClipMetadata | null;
  playbackRate: number;
}

export interface RenderPreset {
  id: string;
  name: string;
  format: 'mp4' | 'mov' | 'webm' | 'avi' | 'mkv';
  resolution: { width: number; height: number };
  frameRate: number;
  bitrate: number | null;
  audioCodec: string;
  videoCodec: string;
  preset: 'ultra-fast' | 'fast' | 'medium' | 'slow' | 'veryslow';
  quality: 'low' | 'medium' | 'high' | 'lossless';
  destinations: RenderDestination[];
}

export interface RenderDestination {
  type: 'local' | 'cloud' | 'social';
  path: string | null;
  upload: boolean;
  service: 'youtube' | 'vimeo' | 'twitter' | 'facebook' | string | null;
}

export interface RenderJob {
  id: string;
  projectId: string;
  presetId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  startedAt: Date | null;
  completedAt: Date | null;
  outputPath: string | null;
  error: string | null;
}

export interface CreatorDNA {
  id: string;
  userId: string;
  name: string;
  preferences: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  exportCount: number;
}

export interface CreatorProfile {
  id: string;
  userId: string;
  name: string;
  description: string;
  type: 'contentFormat' | 'storyStructure' | 'pacing' | 'visualTechniques' | 'editingPatterns' | 'educationalMethods' | 'sceneComposition' | 'narrativeTechniques';
  characteristics: Record<string, any>;
  sourceProjects: string[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NLRevisionInstruction {
  id: string;
  originalText: string;
  revisedText: string;
  instruction: string;
  target: 'scene' | 'clip' | 'track' | 'subtitle' | 'script' | 'storyboard' | 'asset';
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

export interface ApplicationState {
  platform: 'android' | 'desktop' | 'both';
  currentProject: any;
  currentScene: any;
  currentClip: any;
  authentication: {
    isAuthenticated: boolean;
    userId: string | null;
    preferences: Record<string, any>;
  };
  creatorDNA: CreatorDNA | null;
  activeProfiles: string[];
  settings: {
    defaultRenderPreset: string;
    defaultExportTarget: 'local' | 'cloud' | 'social-media';
    autoSaveEnabled: boolean;
    notificationsEnabled: boolean;
    accessibility: {
      highContrast: boolean;
      reducedMotion: boolean;
      fontSize: 'small' | 'medium' | 'large';
    };
  };
}

export type MigrationName =
  | '0001' | '0002' | '0003' | '0004' | '0005' | '0006' | '0007' | '0008'
  | '0009' | '0010' | '0011' | '0012' | '0013' | '0014' | '0015' | '0016'
  | '0017' | '0018' | '0019' | '0020' | '0021' | '0022' | '0023' | '0024'
  | '0025' | '0026' | '0027' | '0028' | '0029' | '0030' | '0031' | '0032'
  | '0033' | '0034' | '0035' | '0036' | '0037' | '0038' | '0039' | '0040';

export interface MigrationRecord {
  name: MigrationName;
  applied: boolean;
  appliedAt: Date | null;
  checksum: string | null;
}

export interface ChessPosition {
  fen: string;
  activeColor: 'white' | 'black';
  castling: string;
  enPassant: string | null;
  halfmoveClock: number;
  fullmoveNumber: number;
  pieceMap: Record<string, string>;
}

export interface PGNMove {
  moveNumber: number;
  san: string;
  piece: string;
  from: string;
  to: string;
  promotion: string | null;
  commentary: string | null;
  annotation: string;
}

export interface PGNGame {
  event: string;
  site: string;
  date: string;
  round: string;
  white: string;
  black: string;
  result: string;
  eco: string | null;
  opening: string;
  moves: PGNMove[];
  termination: string | null;
  ecoURL: string | null;
  whiteElo: string | null;
  blackElo: string | null;
  moderator: string | null;
  annotator: string | null;
}

export interface ChessEngineAnalysis {
  evaluation: number;
  mate: number | null;
  bestMove: string;
  pvLine: PGNMove[];
  depth: number;
  nps: number;
  timeSpent: number;
}

export type TacticalPatternType =
  | 'fork'
  | 'pin'
  | 'skewer'
  | 'discovered-attack'
  | 'double-check'
  | 'zwischenzug';

export interface TacticalPattern {
  type: TacticalPatternType;
  description: string;
  explanation: string;
  moveSAN: string;
  affectedPieces: string[];
  strategicImplication: string;
}

export interface ChessTerminology {
  term: string;
  definition: string;
  category: 'opening' | 'middlegame' | 'endgame' | 'general';
  example: string;
}

export interface ChessClockState {
  whiteTime: number;
  blackTime: number;
  whiteIncrement: number;
  blackIncrement: number;
  movesSinceIncrement: number;
  whiteTimeOut: boolean;
  blackTimeOut: boolean;
  moveNumber: number;
  incrementMode: 'none' | 'fischer' | 'byo-yomi';
}

export interface ChessTimeControl {
  baseTime: number;
  increment: number;
  moves: number;
}

export interface ChessEducationalContent {
  topic: string;
  targetAudience: 'beginner' | 'intermediate' | 'advanced' | 'all';
  explanation: string;
  keyConcepts: string[];
  illustrativePosition: ChessPosition;
  tacticalPatterns: TacticalPattern[];
  discussionQuestions: string[];
  furtherReading: string[];
}

export interface Effect {
  type: string;
  [key: string]: any;
}

export interface TransformData {
  scale?: number;
  rotation?: number;
  translation: { x: number; y: number };
  anchor: { x: number; y: number };
}

// Export all types
export { };
export type {
  ProjectMetadata, ProjectVersion, SceneMetadata, ClipMetadata,
  AssetMetadata, AssetMetadataEntry, ScriptEntry, StoryboardPanel,
  CharacterPosition, ResearchSource, ClaimVerification, ResearchNotes,
  ProductionJob, Task, TrackDefinition, TimelineState, RenderPreset,
  RenderDestination, RenderJob, CreatorDNA, CreatorProfile, NLRevisionInstruction,
  RevisionResult, ApplicationState, MigrationName, MigrationRecord,
  ChessPosition, PGNMove, PGNGame, ChessEngineAnalysis, TacticalPatternType,
  TacticalPattern, ChessTerminology, ChessClockState, ChessTimeControl,
  ChessEducationalContent, Effect, TransformData,
  EditorTrackType, ClipOperation, RenderFormat, ExportTarget,
  TaskType, NodeStatus, CapabilityStatus, ProviderHealth,
  SearchResultType, ClaimStatus, AccountType, AuthenticationState, AccessibilityLevel,
  LocalizationKey, MigrationName, TacticalPatternType
};
