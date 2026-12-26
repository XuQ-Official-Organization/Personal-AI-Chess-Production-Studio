# Modules and Feature Catalogue

All modules below are part of the approved scope. Implementation status is **Not started / not verified** unless a future evidence record says otherwise.

## 1. Workspace
- Home dashboard and recent activity.
- Projects and folders.
- Content calendar and production schedule.
- Notifications, approvals, task status, and render status.
- Search across projects, assets, creator profiles, and recipes.

## 2. AI Creator
- Chat-like natural-language creation interface.
- External-model-backed reasoning through replaceable gateway adapters.
- Application-owned Creator Agent and tool-calling loop.
- Prompt and brief interpretation.
- Clarification only when required.
- Multi-step autonomous production requests.
- Context-aware project continuation.
- User approvals and checkpoints.
- Natural-language project revisions.
- Provider/model attribution and token/quota visibility.

## 3. Discover and Research Center
- Trending topic discovery.
- News and event monitoring.
- Tournament, player, and subject research.
- Source collection and citation tracking.
- Claim ledger: confirmed, disputed, alleged, opinion, unknown.
- Fact-checking and contradiction detection.
- Topic opportunity and relevance scoring.
- Duplicate-topic detection.
- Research snapshots saved to the project.
- Content calendar suggestions.

## 4. Universal Creator Intelligence
- Creator Discovery and authorized reference import.
- Creator Profile Studio.
- Creator Analysis Engine.
- Creator Profile Mixer.
- Creator DNA Manager.
- Style/attribute consistency evaluator.
- Reference Library.
- Recipe Generator.
- Creative Experiment Lab.
- Creator Performance Intelligence using authorized analytics only.

## 5. Chess Intelligence domain pack
- PGN/FEN import, export, and validation.
- Legal move validation and game reconstruction.
- Chess engine integration.
- Opening, middlegame, endgame, and tactical motif recognition.
- Blunders, inaccuracies, missed wins, sacrifices, and key-moment detection.
- Move arrows, highlights, evaluation bar, variations, and annotations.
- Board orientation, camera framing, piece and board themes.
- Historical game replay and source metadata.
- Narration-to-position consistency validation.
- Player, event, round, and tournament metadata.
- Never use an LLM as the authority for legal moves or engine evaluation.

## 6. Script and Storyboard Studio
- Script generation and structured sections.
- Hooks, narrative arcs, explanations, dialogue, and calls to action.
- Storyboard and shot list.
- Scene duration and pacing.
- Narration, on-screen text, and visual direction.
- Multiple versions and script comparison.
- Claim/source links attached to relevant lines.

## 7. Video Production Engine
- Application-owned scene graph, timeline, and dependency graph.
- Procedural 2D and 3D animation.
- Reusable characters, objects, chess pieces, sets, and environments.
- Camera paths, lighting, depth, particles, and motion graphics.
- Automatic transitions and scene timing.
- B-roll and image/video placement.
- Background music and sound effects.
- Voiceover and subtitle synchronization.
- Composition, render orchestration, encoding, and thumbnails.
- Integration with replaceable external image/video/audio generation adapters.
- Selective scene and asset regeneration.
- The engine must not depend on an LLM to generate every frame or execute every deterministic edit.

## 8. Professional Video Editor
- Multi-track video, audio, text, graphics, and effects timeline.
- Cut, trim, split, ripple, duplicate, reorder, and group.
- Keyframes for position, scale, rotation, opacity, and effects.
- Transitions and compositing.
- Audio gain, fades, ducking, mixing, and synchronization.
- Subtitle editor with timing and style controls.
- Scene-level editing and replacement.
- Undo/redo and autosave.
- Version history and restore.
- Manual edits must not invoke AI unless explicitly requested.

## 9. Animation Studio
- 2D and 3D workspaces.
- Reusable scene and animation library.
- Camera, rig, lighting, materials, particles, and object controls.
- Chess-specific board and piece animation.
- Procedural templates and parameterized motion.
- Preview quality and final render settings.
- Optional integration with external generative media services.

## 10. Voice and Audio Studio
- External TTS/voice provider adapters.
- Voice selection and permitted custom voice workflows.
- Pronunciation dictionary and chess terminology.
- Emotion, pacing, pauses, and emphasis controls where supported.
- Multiple speakers and dialogue.
- Transcription and subtitle generation.
- Music, sound effect, mixing, mastering, and noise cleanup.
- Per-scene voice regeneration.
- Separate provider capability and free-quota reporting.

## 11. Creative Resources
- Media Library for images, video, audio, fonts, models, and generated assets.
- Creator DNA.
- Creator Profiles and reference materials.
- Knowledge Center.
- Production Recipes.
- Templates.
- Asset tagging, search, deduplication, license metadata, and cache management.

## 12. Render Center and Export Studio
- Application-owned render orchestration and durable job queue.
- Progress, pause, cancel, retry, and resume.
- Render presets and hardware-aware quality settings.
- Landscape, portrait, square, and custom aspect ratios.
- Resolution, FPS, bitrate, codec, audio settings.
- YouTube, Shorts, TikTok, and Reels export profiles.
- Thumbnail, title, description, tags, and hashtag assistance.
- Optional external render/media adapters; paid cloud rendering is not mandatory.
- Optional direct publishing adapters; publishing always requires explicit user approval.

## 13. Usage and Administration
- Token/model usage accounting for external models.
- Media provider quota and generation usage accounting.
- CPU, GPU, RAM, storage, and render-time monitoring.
- Provider/model registry and health.
- Hard zero-spend policy enforcement.
- Settings, permissions, security, audit events, diagnostics, and system monitor.
- Backup, restore, migration, and data export/deletion controls.

## 14. Cross-cutting requirements
- Android and Desktop applications.
- No mandatory self-hosted AI model runtime.
- External AI and media services behind replaceable adapters.
- Offline and degraded operation for locally available projects and deterministic features.
- Shared portable project format.
- User-controlled storage and optional sync.
- Accessibility and localization (Filipino and English baseline).
- Privacy, licensing, provenance, and safety.
- Automated, integration, performance, recovery, and platform tests.


## 15. Self-Improvement and Production Intelligence

- Production feedback and correction capture.
- Root-cause analysis for failed tasks and QA defects.
- Reusable recipe, template, preset, and workflow optimization.
- Quality benchmark and regression-project library.
- Controlled experiments and comparison of candidate configurations.
- Versioned improvement proposals with evidence and explanations.
- Approval policies for low-risk versus material changes.
- Automatic regression detection and rollback/restore.
- Production efficiency analytics: task duration, retries, cache hits, asset reuse, and render resource use.
- User preference learning with explicit controls and separation between global Creator DNA and project-specific decisions.
- Privacy boundaries, opt-out, export/deletion, and consent for external data transfer.
- No autonomous application source-code modification, deployment, secrets modification, or paid execution.

## 16. Provider Manager refinements

- Multiple credentials per provider with encrypted storage.
- Quota-scope awareness (credential, account, organization, upstream, or shared pool).
- Health, rate-limit, reset, cooldown, and requalification states.
- Capability-based routing and provider eligibility.
- No quota-evasion rotation.
- Optional provider adapters; absence of a media provider must not disable native production from available assets.
