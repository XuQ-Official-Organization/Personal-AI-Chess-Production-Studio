# Project Charter

## 1. Product vision

Build a personal, cross-platform **Universal Creator Studio**: an AI-directed content research and production application that can create many kinds of videos using reusable Creator DNA, reusable Creator Reference Profiles, production recipes, and specialized production engines.

Chess is the first specialized domain pack, not the product boundary. The system must be extensible to other subjects and creator/content categories without redesigning its core.

The product should feel like a persistent installed application on Android and Desktop. Users should not need to remember or repeatedly visit a website URL.

## 2. Core user experience

The user gives a natural-language request such as:

- “Create a current chess fair-play investigation.”
- “Make a video using the saved Kamatyas-inspired reference profile.”
- “Combine an educational explanation approach with documentary pacing and cinematic animation.”
- “Revise scene 5, keep the rest unchanged.”

The system should interpret intent, identify the domain, research when necessary, plan production, generate and assemble content, quality-check it, preserve an editable project, and present a preview for approval.

A creator reference request must resolve to a reusable profile or trigger an authorized reference-analysis workflow. It must not blindly imitate a creator's protected identity, exact voice, scripts, or distinctive expression.

## 3. Approved product principles

1. **Universal, not creator-locked:** no fixed limit to chess creators, video genres, or reference profiles.
2. **Permanent Creator DNA:** the product's own reusable identity, quality rules, and production foundation remain stable.
3. **Composable references:** users can combine creative characteristics from multiple authorized references.
4. **Autonomous production:** topic-to-video automation is a first-class workflow.
5. **Professional editability:** generated projects remain fully editable.
6. **Targeted regeneration:** regenerate only affected assets, scenes, audio, captions, or dependent outputs.
7. **Reusable intelligence:** cache approved research, assets, prompts/configurations, scene recipes, and production decisions.
8. **External AI, application-owned engine:** do not require users to self-host AI models; the application owns the Creator Agent, Orchestrator, Production Engine, editor, project state, and execution policies.
9. **Strict $0:** no paid APIs, subscriptions, credits, card-required trials, or automatic billing.
10. **Provider independence:** no single model, API vendor, or hosted service may be a mandatory dependency.
11. **Truth and provenance:** research claims, chess facts, assets, and licenses must be traceable.
12. **Evidence-based completion:** never call a feature complete without passing its acceptance criteria.

## 4. Platforms

- **Android:** installed app for creation requests, research review, project management, approvals, preview, and practical editing.
- **Desktop:** installed app for full editing, advanced animation, asset management, and heavy rendering.
- **Shared project model:** Android and Desktop work with the same portable project format. Synchronization may use local network or user-controlled transfer; no paid cloud is assumed.

Android is not assumed to perform every heavy render. A desktop render worker may execute heavy tasks while Android remains the controller and review surface.

The application does not require a user-operated self-hosted AI model server. External AI model gateways and separate external media-generation services are accessed through replaceable adapters. Desktop may still perform application-owned editing, media processing, caching, and rendering locally; that is distinct from hosting AI models.

## 5. Scope boundary

The product includes a universal creator core plus a Chess domain pack. Future domain packs may be added without changing the universal core.

No feature is intentionally excluded merely because its first implementation is difficult. Hardware-dependent or unavailable capabilities must be documented as constrained or blocked, not silently removed.

## 6. Budget constraint

Strict $0 means:

- No paid API calls.
- No subscription requirement.
- No credit purchases.
- No card-required trials.
- No paid cloud rendering or mandatory paid hosting.
- No automatic billing or automatic plan upgrades.
- No hidden paid dependency in a default workflow.

Free hosted quotas are optional and non-guaranteed. If a free quota is exhausted or terms change, the app must stop that operation, use an eligible non-paid alternative, or clearly report that the optional capability is unavailable. It must never silently use a paid service.

## 7. Intellectual property and creator references

The app may analyze user-provided or otherwise authorized reference materials to extract general creative attributes, formats, pacing, educational structure, and production techniques. It must not reproduce protected scripts, logos, proprietary assets, exact voice identity, or a living creator's distinctive style as a deceptive clone without permission.

Provide attribution and licensing metadata for imported and generated assets. User ownership and third-party rights must be represented separately.

## 8. Success definition

The product is successful when a user can request a video in natural language, have the system plan and execute the workflow with appropriate research and domain checks, edit the result manually or through targeted AI instructions, preserve the full editable project, and export a reliable finished video — while respecting Strict $0 and platform/hardware limits.


## 9. Engine-first and controlled self-improvement

The permanent architecture principle is **Engine-First, AI-Assisted, Provider-Optional**. Kilo is the preferred initial AI gateway candidate; the application owns its Creator Agent, Orchestrator, Production Engine, editing system, project state, and quality controls. External media providers are optional extensions used only when a documented capability gap cannot be met by native deterministic production, procedural techniques, available assets, or permitted tools.

The Production Engine must improve through a controlled feedback-and-evaluation loop. It may learn from approved user corrections, production outcomes, QA results, failures, and operational metrics to improve reusable recipes, templates, presets, validation rules, caching, task scheduling, and workflow reliability.

Self-improvement does not authorize autonomous source-code changes, security-policy changes, secrets changes, database migrations, paid actions, or production deployments. Material changes must be evaluated, versioned, explainable, reversible, and subject to appropriate user approval. Private project data must not be sent to external models or used for external model training without explicit informed consent.
