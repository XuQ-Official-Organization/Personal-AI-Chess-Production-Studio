# AI Models vs. the Application-Owned Production Engine

## 1. Purpose

This document defines the boundary between external AI models, an AI gateway such as Kilo, the application's own agent/orchestrator, and the Universal Creator Studio Production Engine.

The product is not intended to train or host a new foundational AI model. The user does not want to self-host AI models. The product uses external AI services for model intelligence while retaining ownership of the application, workflows, tools, editable projects, and production execution.

## 2. The simple analogy

- **AI model = brain.** It interprets language, reasons, plans, drafts content, and may propose tool calls.
- **AI gateway = model access layer.** Kilo or another compatible gateway routes requests to available models and provides authentication/API access.
- **Creator Agent = operator/body.** The application-owned agent manages context, asks the model for decisions, validates its structured responses, and invokes permitted tools.
- **Production Engine = specialist workshop/factory.** It manages scenes, assets, timeline, media operations, rendering, revisions, and export.
- **Universal Creator Studio = complete application.** It brings these components together with a persistent workspace, project history, editing experience, permissions, and quality controls.

The analogy does not mean a model can autonomously access every tool. The application must validate and authorize every operation.

## 3. What the model does

An external model may be used for:
- Understanding natural-language requests.
- Asking clarifying questions when essential.
- Topic research planning and source synthesis.
- Creative briefs, scripts, storyboards, and shot descriptions.
- Choosing among available production tools.
- Explaining research findings and chess engine output.
- Interpreting revision requests.
- Evaluating creative consistency and suggesting improvements.
- Structured tool/function calls when the selected model supports them.

Model output is advisory input to the application. It is not the canonical project state, verified factual record, legal chess state, or unrestricted executable program.

## 4. What our application and engine do

The application owns:
- User accounts/local profile and workspace state.
- Project database, editable project format, assets, metadata, versions, and history.
- Creator DNA, Creator Reference Profiles, recipes, templates, and reusable knowledge.
- Creator Agent loop, orchestration, task graph, checkpoints, and retries.
- Tool registry, schema validation, permissions, consent, and budget policy.
- Research provenance, claim ledger, and verification gates.
- Scene graph, multi-track timeline, dependencies, transitions, captions, and audio tracks.
- Deterministic editing, media composition, synchronization, render orchestration, and export.
- Selective regeneration and preservation of unrelated manual edits.
- Quality assurance, audit history, recovery, and diagnostics.

These are durable application capabilities. They must not be outsourced to a single AI model or gateway.

## 5. Media generation is a separate capability

Do not confuse language-model inference with media generation.

| Capability | What provides it |
|---|---|
| Reasoning, planning, script drafting | External language model via AI gateway |
| Image generation/editing | A compatible image-generation service/model adapter |
| Video generation | A compatible video-generation service/model adapter |
| Voice/narration | A compatible TTS/voice service |
| Music and sound effects | A compatible audio-generation service or licensed/user-supplied assets |
| Editing, compositing, timeline, subtitles | Application-owned Production Engine and media-processing tools |
| Rendering/encoding/export | Application-owned render pipeline and compatible media tools |
| Chess legality/evaluation | Chess rules library and chess engine, not LLM guesses |

Kilo Gateway may provide access to models, but its existence does not prove that image/video/audio generation is included. Each modality needs a verified adapter and capability check.

## 6. Example: one request from prompt to finished video

User request: "Create a 60-second animated documentary about a recent chess fair-play controversy."

1. The Creator Agent sends the request and relevant project context to an external model.
2. The model proposes a brief and research plan.
3. The application runs approved research tools and stores source records.
4. The model synthesizes the sources; the application maintains a claim ledger and requires review for disputed or unverified claims.
5. The model drafts a script and storyboard in a defined schema.
6. The application validates duration, structure, rights, source links, and domain rules.
7. The Orchestrator builds a dependency-aware task graph.
8. The Production Engine creates the editable project and timeline.
9. Media adapters are called only for assets that actually need generation and only when a verified, permitted, zero-cost service is available.
10. The engine reuses templates, user assets, licensed assets, and cached outputs wherever suitable.
11. The engine assembles scenes, audio, captions, transitions, and effects.
12. The render pipeline produces a preview and runs QA.
13. The user receives the preview and editable project; final export follows configured approval rules.

The LLM does not need to generate every frame or perform every deterministic edit.

## 7. Targeted revisions

Example: "Replace scene 3, keep the narration, and make the animation slower."

- The model interprets the requested change and returns a structured revision proposal.
- The application resolves the scene and its dependency graph.
- The user is asked for clarification only if the target or impact is materially ambiguous.
- The Production Engine changes only the required scene/animation nodes.
- Unchanged narration, unrelated scenes, and manual edits are preserved.
- Dependent outputs are rebuilt only where necessary.
- A revision record is saved and undo/restore remains available.

## 8. Provider independence

- Kilo is a candidate initial AI gateway, not the application's core.
- A provider adapter isolates authentication, endpoint differences, model catalog, and tool-call format.
- Provider selection must be capability-aware and respect the user's free-only policy.
- If Kilo becomes unavailable, the app can use another configured compatible gateway or report that AI assistance is unavailable.
- Existing projects, manual editing, asset browsing, and deterministic operations remain accessible without an AI provider.
- The app must never silently switch to a paid model or service.

## 9. Token and quota efficiency

- Use models for tasks that require language understanding or reasoning.
- Use deterministic code/tools for editing, synchronization, compositing, validation, and rendering.
- Save briefs, scripts, storyboards, structured plans, and model decisions as project artifacts.
- Reuse Creator DNA, profiles, recipes, templates, and cached media.
- Send only relevant context to the model.
- Regenerate only affected artifacts.
- Track AI tokens and media-service quotas separately.
- Explain when an external free quota is exhausted; do not silently spend money.

## 10. Acceptance criteria

- The application can be used without a self-hosted AI model runtime.
- The application has its own persistent project model and production orchestration.
- AI gateway and media-generation providers are separate replaceable adapters.
- No single provider is required for manual editing or project access.
- Model tool calls are schema-validated and permission-checked.
- Paid model/media calls are blocked under Strict $0.
- Project history, assets, timeline, and edits remain application-owned.
- Targeted revision preserves unrelated work.
- Exported videos remain associated with editable project data.
- No feature is marked implemented or verified until code and test evidence exist.

## 11. Status

This is an approved architectural direction and design specification. It is not evidence that any provider integration, agent, engine, editor, or media workflow has been implemented or tested.


## 8. Engine-first, provider-optional, self-improving direction

The application-owned Production Engine is the primary production system. Kilo is the preferred initial AI gateway candidate, subject to verification. External media providers are optional extensions admitted only for documented capability gaps. Native deterministic production and procedural tools are preferred when they meet the requirement.

The Production Engine must have a controlled self-improvement subsystem that learns from approved corrections, production outcomes, QA results, failures, and operational metrics. It proposes and evaluates changes to recipes, templates, presets, validators, caching, task scheduling, and deterministic settings. Improvements must be versioned, explainable, tested against regression projects, and reversible. Material changes require user approval.

Self-improvement does not authorize autonomous source-code modification, secret/security changes, production migrations, paid execution, or deployment. Kilo may assist with reasoning, but evidence collection, evaluation, versioning, and rollback are application-owned and must continue without Kilo.
