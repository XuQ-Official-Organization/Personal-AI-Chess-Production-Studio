# Roadmap and Acceptance Criteria

## 1. Planning status

This repository currently contains the planning baseline only. The scope is approved, but implementation, tests, platform packaging, and production release have not been demonstrated.

## 2. Delivery phases

### Phase 0 — Specification and feasibility
- [ ] Confirm hardware profile and OS targets.
- [ ] Verify licenses and distribution obligations of candidate tools/models.
- [ ] Define project file schema and migration policy.
- [ ] Define external AI gateway and media-provider adapter contracts.
- [ ] Verify Kilo Gateway API/authentication/tool-calling compatibility and current free-only constraints.
- [ ] Define Strict $0 policy tests, including paid-model and paid-media rejection.
- [ ] Define Android/Desktop app shell and shared workspace strategy.
- [ ] Establish threat model, rights model, consent UX, and data-flow map.

### Phase 1 — Core application foundation
- [ ] Android installed application shell.
- [ ] Desktop installed application shell.
- [ ] Project workspace and portable project format.
- [ ] Local database and asset store.
- [ ] Autosave, undo/redo foundations, and project versioning.
- [ ] Durable task queue and diagnostics.
- [ ] Tool registry, schema validation, permission broker, and audit trail.

### Phase 2 — Creator intelligence and external AI
- [ ] AI Creator interface.
- [ ] Application-owned Creator Agent and Orchestrator.
- [ ] External AI gateway adapter, initially evaluating Kilo.
- [ ] Capability-aware model selection and tool-calling support.
- [ ] Permanent Creator DNA.
- [ ] Creator Reference Profile management.
- [ ] Authorized reference ingestion and provenance.
- [ ] Creator analysis, profile mixer, and recipe generation.
- [ ] Provider replacement and degraded-mode tests.

### Phase 3 — Research and domain packs
- [ ] Research Center and source registry.
- [ ] Claim ledger and fact-check workflow.
- [ ] Content discovery and topic scoring.
- [ ] Chess domain pack and PGN/FEN validation.
- [ ] Chess engine integration and chess QA.

### Phase 4 — Production engine and media adapters
- [ ] Script and storyboard generation.
- [ ] Scene graph and reusable production recipes.
- [ ] Application-owned production task graph and dependency manager.
- [ ] Procedural 2D/3D scene library.
- [ ] Desktop media-processing and render pipeline.
- [ ] FFmpeg integration, subject to packaging/license verification.
- [ ] Separate external image-generation adapter.
- [ ] Separate external video-generation adapter.
- [ ] Separate external voice/audio-generation adapters.
- [ ] Provider free-tier, rights, quota, quality, and privacy verification.
- [ ] Media cache and asset provenance.

### Phase 5 — Professional editing and revisions
- [ ] Multi-track timeline.
- [ ] Keyframes, transitions, effects, and audio tools.
- [ ] Scene-level editing.
- [ ] Targeted AI revision with dependency tracking.
- [ ] Project diff, undo, and version restore.
- [ ] Mobile review and practical editing.

### Phase 6 — Quality, export, and reliability
- [ ] Research, factual, chess, creative, audio, video, and rights QA.
- [ ] Export profiles and thumbnails.
- [ ] Crash recovery and render resume.
- [ ] Backup and restore.
- [ ] Performance and storage controls.
- [ ] Offline and degraded-mode tests.
- [ ] Provider quota exhaustion and no-paid-fallback tests.

### Phase 7 — Release readiness
- [ ] Security review and dependency audit.
- [ ] Full automated and integration test suite.
- [ ] Android device verification.
- [ ] Desktop verification.
- [ ] End-to-end topic-to-video test using eligible external services.
- [ ] End-to-end targeted revision test.
- [ ] Strict $0 network and billing-policy verification.
- [ ] Documentation and user guide.
- [ ] Explicit owner approval for release.

## 3. Acceptance criteria

### Autonomous production
Given a supported request, the app creates a research/creative plan, script, storyboard, editable timeline, preview, and export without requiring manual movement between external websites.

### External AI and provider independence
The app can use a configured external AI gateway without requiring a self-hosted model runtime. The AI gateway and image/video/voice media providers are separate replaceable adapters. Replacing the AI gateway does not require rewriting the Production Engine.

### Creator Profile behavior
Given an existing saved profile, the system applies its versioned creative attributes while retaining Creator DNA. A missing profile triggers reference analysis or a clear request for authorized materials.

### Targeted revision
Changing one scene does not regenerate unrelated scenes or erase manual edits. The system reports affected dependencies and reruns relevant QA.

### Chess correctness
Every displayed move and board position matches a validated PGN/FEN sequence. Illegal or unsupported positions fail safely.

### Editable preservation
After export and app restart, the project can be reopened with tracks, scenes, assets, timing, settings, and edit history intact.

### Strict $0
Automated tests prove that paid providers, paid model/media routes, paid fallback, billing activation, and automatic upgrades are blocked. No default workflow requires a card or paid service.

### Cross-platform
A project created on one platform can be opened on the other with documented compatibility. Unsupported device-specific features are reported clearly.

### Reliability
Interrupted jobs recover from durable checkpoints without duplicating successful expensive work or corrupting the project.

### Rights and research
Sources, permissions, asset provenance, and uncertainty are preserved and surfaced to the user.

## 4. Completion checklist

A module is not complete until all applicable areas are verified:
- [ ] Frontend
- [ ] Backend / service logic
- [ ] Database and storage
- [ ] Provider and tool integrations
- [ ] Security and privacy
- [ ] Unit tests
- [ ] Integration tests
- [ ] End-to-end tests
- [ ] Performance tests
- [ ] Failure and recovery tests
- [ ] Android verification
- [ ] Desktop verification
- [ ] Documentation
- [ ] Release/deployment verification

## 5. Evidence format

Every completion claim should include:
- Requirement ID.
- Implementation location/commit.
- Test command or test workflow.
- Test result and timestamp.
- Platform and hardware.
- Known limitations.
- Reviewer/owner approval where required.

Do not convert a proposed or planned feature into a verified status without evidence.


## 6. Additional acceptance gates: provider independence and self-improvement

### Provider-optional architecture
- [ ] Editing, project management, deterministic scene creation, composition, and export from available assets work with external media providers disconnected.
- [ ] Kilo is integrated only after API/authentication/tool-calling, privacy, quota, and Strict $0 verification.
- [ ] A provider is added only against a documented capability gap and verified endpoint/rights/cost evidence.
- [ ] Provider adapters can be disabled or replaced without rewriting the Production Engine.
- [ ] Multiple credentials respect actual key/account/organization/upstream quota scope; tests prove no quota-evasion rotation.
- [ ] Rate limits, reset windows, cooldown, requalification, and shared-quota exhaustion are tested.
- [ ] Paid endpoints, models, fallback, billing activation, and upgrades are blocked by automated tests.

### Self-improvement system
- [ ] Learning signals have provenance and a defined privacy scope.
- [ ] Candidate improvements are evaluated against golden projects and regression tests.
- [ ] Quality and efficiency are measured against a recorded baseline.
- [ ] Material changes require approval; automatic changes are low-risk, explicitly authorized, and reversible.
- [ ] Improvement history is versioned, explainable, auditable, and rollback-capable.
- [ ] Project-local preferences do not silently become global Creator DNA.
- [ ] Private project data is not transmitted externally or used for external model training without explicit informed consent.
- [ ] No autonomous source-code, secrets, security-policy, production database, paid-service, or deployment changes occur.
- [ ] Deterministic evidence collection and evaluation work when Kilo is unavailable.
