# System Architecture

## 1. Architectural model

Use an **external-AI, application-owned production architecture**. The application does not build or train its own foundational LLM, image model, or video model, and users must not be required to self-host AI model infrastructure. External AI services provide intelligence through replaceable adapters. The application owns its Creator Agent, orchestration, project state, production logic, editing model, tool integrations, and quality gates.

The OpenCode analogy is useful:
- AI model = the brain that reasons and generates instructions/content.
- Kilo or another gateway = the access/router layer that connects the app to models.
- OpenCode-like application agent = the body/agent that turns model decisions into controlled tool operations.
- Universal Creator Studio Production Engine = the specialized production system that executes media workflows and maintains editable projects.

The analogy is conceptual, not an instruction to copy OpenCode internals or assume every provider exposes identical capabilities.

```mermaid
flowchart TD
  A[Android App] --> C[Universal Creator Studio Application]
  B[Desktop App] --> C
  C --> D[AI Creator Interface]
  D --> E[Creator Agent and Orchestrator]
  E <--> F[AI Gateway Adapter]
  F <--> G[External AI Models]
  E --> H[Tool Registry and Permission Broker]
  H --> I[Research and Verification Tools]
  H --> J[External Image / Video / Voice Providers]
  H --> K[Production Engine]
  K --> L[Scene Graph and Timeline]
  K --> M[Animation and Composition]
  K --> N[Audio and Caption Pipeline]
  K --> O[Render and Export]
  E --> P[Creator DNA / Profiles / Recipes]
  E --> Q[Durable Task Graph]
  C --> R[Project Database and Asset Store]
  K --> R
  O --> S[Editable Project + Final Video]
  S --> R
```

## 2. Major architectural layers

### Application shell
- Installed Android and Desktop experiences.
- Persistent workspace, navigation, notifications, project list, and settings.
- Desktop exposes advanced editing and production controls.
- Users are not required to remember or manually visit a hosted website.

### AI Creator Interface
- Chat-like natural-language creation interface.
- Accepts requests such as "create a trending chess documentary" and maintains project context.
- Shows plans, progress, provider/model attribution, approvals, warnings, and results.
- Supports natural-language changes to existing projects.

### Creator Agent and Orchestrator
- Application-owned agent loop that interprets model outputs and invokes approved tools.
- Converts creative intent into structured briefs, production plans, and task graphs.
- Maintains durable state, checkpoints, retries, cancellation, pause/resume, and recovery.
- Validates tool arguments and outputs; model text is never executed as unrestricted code.
- Enforces permissions, budget policy, data-transfer consent, and approval gates.
- Avoids repeating successful work and records provenance for each operation.

### External AI gateway and model adapters
- Gateway adapter provides a stable application interface to external reasoning and language models.
- Kilo Gateway is a candidate initial integration, subject to current API, authentication, tool-calling, model-catalog, privacy, quota, and zero-cost verification.
- Other compatible gateways/providers may be added without changing the Production Engine.
- Model selection is capability-aware; different tasks may use different models.
- The application must not assume that a gateway's model catalog includes image, audio, or video generation merely because it supports many language models.
- No single gateway is a permanent mandatory dependency.

### Tool registry and permission broker
- Exposes explicit tools for research, source verification, media generation, asset management, scene creation, editing, rendering, and export.
- Each tool declares input/output schema, capability, network use, data transmitted, cost class, license/rights constraints, and side effects.
- The permission broker prevents unsafe, unauthorized, paid, or out-of-scope operations.
- Model-generated tool requests are proposals; the application validates and authorizes them before execution.

### Production Engine
- Application-owned subsystem; not an AI model and not a provider API wrapper.
- Owns the editable project representation, scene graph, timeline, dependencies, asset references, transitions, effects, audio tracks, captions, and render configuration.
- Executes deterministic operations such as trimming, compositing, sequencing, synchronization, transitions, encoding, and export.
- Coordinates external media-generation adapters when a scene needs generated imagery, video, or speech.
- Supports procedural animation, reusable compositions, templates, and cached assets where appropriate.
- Can assemble a video from existing, user-supplied, licensed, generated, or procedural assets without asking an LLM to generate every frame.
- Keeps project structure editable after export.

### Domain packs
- Chess is the first specialized domain pack.
- A domain pack contributes terminology, authoritative data sources, rules, validators, templates, scene types, and quality checks.
- Future domains must be addable without hard-coding them into the core orchestrator.

### Quality assurance
- Research provenance and claim checks.
- Chess legality and position verification.
- Script/storyboard/scene consistency.
- Audio loudness and synchronization.
- Subtitle timing and readability.
- Render integrity, frame rate, resolution, missing assets, and timeline validation.
- Rights/license checks and attribution metadata.

## 3. AI model vs. application engine

| Concern | External AI model | Our application / engine |
|---|---|---|
| Natural-language understanding | Primary capability | Supplies context and validates interpretation |
| Creative reasoning and planning | Primary capability | Defines workflow, constraints, and structured outputs |
| Script/storyboard drafting | Can generate drafts | Stores, validates, versions, and routes them |
| Tool selection | Can suggest tool calls | Owns tool registry, permission checks, and execution |
| Project persistence | Not guaranteed | Owns project database, history, and recovery |
| Scene/timeline representation | Can propose changes | Owns editable canonical representation |
| Media generation | Only if model/service explicitly supports it | Integrates eligible external media tools |
| Editing and rendering | Not inherently provided by an LLM | Executes via production subsystems and media tools |
| Selective regeneration | Can reason about desired changes | Computes dependencies and executes only affected tasks |
| Cost and security policy | Provider-dependent | Enforces hard application-level policy |

Do not duplicate foundation-model research or train a proprietary model as a prerequisite. Build the specialized application capabilities that general-purpose models do not provide as a persistent, verifiable production workspace.

## 4. Provider categories and internal interfaces

Define replaceable adapters for:
- LLM / reasoning / tool calling.
- Embedding and semantic retrieval (only if needed).
- Search and research.
- Image generation and editing.
- Video generation.
- Text-to-speech.
- Speech-to-text.
- Audio generation and processing.
- Optional stock/media asset catalogs.
- Storage and synchronization.
- Optional remote rendering workers.

A gateway for language models is not automatically a media-generation provider. Keep separate capability interfaces and verify every provider's actual endpoint support.

Each adapter declares capabilities, supported operations, model/runtime version, license, network requirement, quota, pricing/cost classification, data handling, retention/training policy where known, and fallback behavior.

## 5. External-first execution model

- No user-operated self-hosted AI model runtime is required.
- External model gateways are used for reasoning and other supported model capabilities.
- External media services are integrated independently for image, video, and voice generation.
- The application-owned Production Engine performs deterministic editing, composition, orchestration, project management, and export.
- If an external free quota is unavailable, the app must report the limitation and offer deterministic/reusable alternatives where possible; it must not silently invoke a paid service.
- Local desktop execution may be used for ordinary application operations, media processing, caching, and rendering where appropriate, but it must not become a requirement to host an AI model.
- Internet is required for live research and remote providers; projects should remain browsable/editable offline to the extent their assets and tools are available.

## 6. Android/Desktop responsibility split

Android:
- Request authoring and chat.
- Topic discovery and research review.
- Project browsing and asset selection.
- Preview, approvals, comments, and targeted edits.
- Lightweight timeline and caption adjustments.
- Task and remote-render monitoring.

Desktop:
- Full multi-track timeline editor.
- Advanced 2D/3D scene authoring and media processing.
- Large-project asset management.
- Advanced rendering and batch jobs.
- Optional user-controlled worker for heavy local rendering; no paid cloud worker is mandatory.

## 7. Reliability and safety requirements

- Durable task queue and checkpointed task outputs.
- Idempotent task execution where possible.
- Asset and output content hashes.
- Dependency graph for selective regeneration.
- Crash recovery and render resume where supported.
- Atomic project saves and schema migrations.
- Clear offline/degraded mode.
- Provider timeouts, bounded retries, circuit breakers, and safe fallback.
- No silent substitution that changes creative intent or cost.
- No unrestricted shell/code execution based solely on model output.
- User consent before sending private project data to external providers.
- Strict $0 enforcement at the application boundary.


## 8. Engine-first, AI-assisted, provider-optional policy

The permanent direction is **Engine-First, AI-Assisted, Provider-Optional**.

- Kilo AI Gateway is the preferred initial intelligence connection, subject to API, account, privacy, quota, and Strict $0 verification.
- The Creator Agent, Orchestrator, project model, production tools, editor, and Production Engine are application-owned.
- Native/deterministic production capabilities are the default whenever they can satisfy the requested result.
- External image, video, voice, music, search, and storage services are optional capability extensions, not mandatory dependencies.
- Do not integrate a provider merely because it exists. First document the capability gap, compare native implementation and existing tools, and verify cost, rights, API access, and data handling.
- A missing optional provider must not disable project management, manual editing, deterministic animation, composition, or export from available assets.
- Distinguish procedural creation, media processing, and generative synthesis. Do not claim deterministic rendering can synthesize photorealistic novel imagery or generative video without a suitable model/service.

## 9. Self-Improving Production Engine

The Production Engine must include a controlled Self-Improvement System. It improves production quality, reliability, efficiency, and reuse over time—not by autonomously rewriting or deploying application code.

Improvement loop: capture permitted user corrections, approved edits, task failures, render/QA results and operational metrics; classify and diagnose; propose recipe/template/preset/validator/workflow improvements; evaluate against golden projects and regression tests; compare quality and efficiency; obtain approval for material changes; version and monitor; roll back regressions.

Improvement areas include operational learning, creative recipes, quality validators, asset reuse/caching, dependency-aware scheduling, resource-aware settings, and explicit user-preference adaptation.

Governance:
- Never treat unreviewed output or model suggestions as ground truth.
- Preserve original projects and immutable revision history.
- Isolate experiments until they pass evaluation.
- Explain what changed, why, evidence, expected effect, risks, and rollback.
- Require approval for destructive, rights-sensitive, privacy-sensitive, security-sensitive, paid, external publishing, or otherwise material actions.
- No autonomous source-code changes, production deployment, secrets changes, security-policy changes, or production database migrations.
- No private project data sent to external models or used for external model training without explicit informed consent.
- Support inspect, disable, export, and deletion controls for learning records.

## 10. Kilo credential pool and quota-aware scheduling

Multiple credentials for one provider may be managed, but they must not be represented as multiplied quota. Track the actual limit scope: key, account, organization, upstream provider, or shared pool. Detect authentication errors, per-key rate limits, shared quota exhaustion, and outages separately. Respect provider reset windows and Retry-After; requalify after reset using authoritative status or a safe check. Do not rotate credentials to evade provider limits or terms. If quota is shared, mark the shared pool unavailable rather than cycling keys. Keep secrets out of logs and allow manual disable/revoke.
