# System Architecture

## 1. Architectural model

Use a modular, local-first architecture with clear boundaries between the application shell, creator intelligence, orchestration, domain packs, production engines, storage, and provider adapters.

```mermaid
flowchart TD
  A[Android App] --> C[Application API / Project Workspace]
  B[Desktop App] --> C
  C --> D[AI Creator Interface]
  D --> E[Production Autopilot / Orchestrator]
  E --> F[Creator DNA]
  E --> G[Creator Profile Intelligence]
  E --> H[Recipe and Template Registry]
  E --> I[Task Graph / Durable Queue]
  I --> J[Provider Router]
  J --> K[Local LLM Runtime]
  J --> L[Optional Free Research Adapters]
  J --> M[Local Image / Speech Models]
  E --> N[Domain Packs]
  N --> O[Chess Intelligence Pack]
  E --> P[Production Engine]
  P --> Q[Procedural 2D / 3D]
  P --> R[Blender]
  P --> S[Remotion or equivalent compositor]
  P --> T[FFmpeg]
  E --> U[Quality Assurance]
  C --> V[Project Database and Asset Store]
  P --> V
  U --> W[Editable Project + Export]
  W --> V
```

## 2. Major architectural layers

### Application shell
- Native-feeling Android and Desktop installed experiences.
- Persistent workspace, navigation, notifications, project list, and settings.
- Responsive interaction model; desktop exposes advanced controls without making mobile unusable.
- The UI may use shared web technology inside a native desktop/mobile shell, but users must not be required to manually navigate to a hosted website.

### Creator intelligence
- Intent classification and content brief extraction.
- Creator DNA and reference profile retrieval.
- Research planning and claim verification.
- Script, storyboard, scene, and production-plan generation.
- Quality evaluation and revision planning.

### Production Autopilot
- Converts the user's request into a dependency-aware task graph.
- Runs independent tasks in parallel where safe.
- Persists task state and intermediate artifacts.
- Supports retries, cancellation, pause/resume, checkpoints, and crash recovery.
- Avoids repeating successful work.
- Routes tasks to local tools or optional external services according to policy.

### Provider adapter and router
- Stable internal interfaces for language models, research, image generation, speech, transcription, and optional generative video.
- Capability discovery, hardware fit, license metadata, model availability, latency, quality, and cost policy.
- Local provider is the default.
- External free providers are opt-in and may be unavailable or quota-limited.
- Strict $0 policy blocks any paid endpoint, billing activation, or automatic upgrade.

### Domain packs
- Chess is the first domain pack.
- A domain pack contributes specialized terminology, factual data sources, rules, validators, templates, scene types, and quality checks.
- Future domains must be addable without hard-coding them into the core orchestrator.

### Production engine
- Reusable scene graph and timeline.
- Procedural animation and reusable assets.
- 2D/3D composition, camera, lighting, particles, typography, motion graphics, transitions, audio mixing, captions, and rendering.
- Prefer deterministic tools for repeatable work; use generative media selectively when locally feasible.

### Quality assurance
- Research provenance and claim checks.
- Chess legality and position verification.
- Script/storyboard/scene consistency.
- Audio loudness and synchronization.
- Subtitle timing and readability.
- Render integrity, frame rate, resolution, missing assets, and timeline validation.
- Rights/license checks and attribution metadata.

## 3. Provider categories and internal interfaces

Define adapters for:
- LLM / reasoning.
- Embedding and semantic retrieval.
- Search and research.
- Image generation and editing.
- Video generation (optional, not a core dependency).
- Text-to-speech.
- Speech-to-text.
- Audio processing.
- Chess engine.
- Rendering and media processing.
- Storage and synchronization.

A provider adapter must declare capabilities, offline behavior, model/runtime version, hardware requirements, license, network requirement, quota status, and cost classification.

## 4. Local-first execution model

- Local LLM runtime: candidate Ollama and/or llama.cpp.
- Local database: SQLite initially; schema must support migration.
- Local asset storage: filesystem with content hashes and metadata.
- Chess analysis: Stockfish plus a rules-compliant chess library.
- 3D: Blender.
- Media assembly: FFmpeg.
- Speech recognition: Whisper-compatible local implementation.
- TTS: evaluate Kokoro and Piper; verify Filipino voice quality before selection.
- Image generation: evaluate ComfyUI workflows and compatible open-weight models; verify model license and device requirements.

These are candidates, not final locked dependencies. Validate license, platform support, hardware fit, and reproducible installation before adoption.

## 5. Android/Desktop responsibility split

Android:
- Request authoring and chat.
- Topic discovery and research review.
- Project browsing and asset selection.
- Preview, approvals, comments, and targeted edits.
- Lightweight timeline and caption adjustments.
- Local or remote-worker task monitoring.

Desktop:
- Full multi-track timeline editor.
- Local model execution and model management.
- 2D/3D scene authoring.
- Blender rendering and batch jobs.
- Advanced audio/video processing.
- Bulk asset and project operations.

Heavy tasks can be delegated to a user-controlled desktop worker. Do not require a paid cloud worker.

## 6. Reliability requirements

- Durable task queue and checkpointed task outputs.
- Idempotent task execution where possible.
- Asset and output content hashes.
- Dependency graph for selective regeneration.
- Crash recovery and render resume where engine supports it.
- Atomic project saves and schema migrations.
- Clear degraded/offline mode.
- Provider timeouts, retries with limits, circuit breakers, and safe fallback.
- No silent substitution that changes a user's creative intent.
