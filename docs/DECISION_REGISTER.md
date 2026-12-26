# Decision Register

This register records user-approved decisions and separates them from recommendations that still need technical verification.

| ID | Decision | Status |
|---|---|---|
| D-001 | Product is a personal installed application, not a workflow requiring the user to remember a website URL. | Approved |
| D-002 | Target platforms are Android + Desktop. | Approved |
| D-003 | Product direction is Universal Creator Studio, not limited to chess content. | Approved |
| D-004 | Chess is the first specialized domain pack, not the scope boundary. | Approved |
| D-005 | Permanent Creator DNA must remain reusable and stable across projects. | Approved |
| D-006 | Users can request creator-reference-inspired output through reusable Creator Profiles. | Approved |
| D-007 | Creator Profiles can be combined through a profile mixer. | Approved |
| D-008 | Reference analysis must respect authorization, copyright, voice/identity, and attribution constraints. | Approved principle |
| D-009 | Fully automated topic-to-video production is required. | Approved |
| D-010 | Professional manual editing is required. | Approved |
| D-011 | Targeted AI revision must avoid unnecessary full-project regeneration. | Approved |
| D-012 | Editable project data must be preserved after video export. | Approved |
| D-013 | Strict $0 budget: no paid APIs, subscriptions, credits, card-required trials, or automatic billing. | Approved |
| D-014 | The user does not want to self-host AI models; use external AI services through replaceable provider adapters. | Approved |
| D-015 | The application owns its Creator Agent, Orchestrator, Production Engine, editor, project model, and execution policies. | Approved |
| D-016 | AI models provide intelligence; they do not replace the application's persistent production workflow and project infrastructure. | Approved |
| D-017 | Kilo AI Gateway is a candidate initial external AI gateway, not an exclusive or yet-verified dependency. | Proposed |
| D-018 | External image, video, voice, and audio generation are separate provider capabilities and must be evaluated independently from an LLM gateway. | Approved architecture principle |
| D-019 | External providers are optional and replaceable; the core project/editor/production system must not be a thin wrapper around one provider. | Approved |
| D-020 | Paid execution, paid model routing, automatic upgrades, and paid fallback are forbidden under Strict $0. | Approved |
| D-021 | Heavy rendering may run on Desktop while Android acts as controller/review client; paid cloud rendering is not mandatory. | Approved direction |
| D-022 | All modules require evidence-based verification before being marked complete. | Approved |

## Recommendations not yet locked

- Exact Android and Desktop frameworks.
- Kilo Gateway API/authentication and tool-calling compatibility verification.
- Exact alternative AI gateway(s), if needed.
- Exact free external image, video, voice, and audio providers, if any meet the requirements.
- Provider data-retention and privacy settings.
- Final tool schema and permission model.
- Final project file schema and synchronization protocol.
- Exact hardware expectations for local media processing and rendering.
- Final packaging, update, and installation approach.

## Current verified state

- Repository exists and is public.
- Default branch observed: `main`.
- Planning documentation is maintained on a dedicated documentation branch.
- This update records architecture decisions only; it does not implement providers, engines, or application features.
- No implementation or test evidence has been established by this documentation update.


## Engine-first and self-improvement decisions (2026-12-27)

### Approved architectural direction
- **D-ENGINE-01 — Engine-First, AI-Assisted, Provider-Optional:** The application-owned Production Engine is the primary production system. Kilo is the preferred initial AI gateway candidate, subject to verification. External media providers are optional capability extensions, not mandatory dependencies.
- **D-ENGINE-02 — Native-first deterministic production:** Prefer application-owned deterministic editing, timeline operations, compositing, procedural animation, audio processing, and rendering from available assets. Do not require external generation APIs for operations the engine can perform itself.
- **D-ENGINE-03 — Capability-gap admission:** Add an external provider only after documenting the missing capability, native/tool alternatives, API support, zero-cost eligibility, rights, privacy, quota, and failure behavior.
- **D-ENGINE-04 — Controlled self-improvement:** The engine must learn from permitted feedback and production evidence to improve reusable recipes, presets, validators, caching, task scheduling, and reliability. Changes must be evaluated, versioned, explainable, and reversible.
- **D-ENGINE-05 — No autonomous self-deployment or source mutation:** Self-improvement does not authorize autonomous source-code edits, security/secret changes, production database migrations, paid actions, or deployment. Apply approval gates and rollback.
- **D-ENGINE-06 — Quota-aware multi-credential pools:** Multiple credentials for one provider may be managed, but never assumed to multiply quotas. Respect actual quota scope and provider terms; no key rotation to evade limits.

### Still requires verification before implementation
- Kilo Gateway current API compatibility, authentication, tool calling, model catalog, free quota scope, reset semantics, privacy, and terms.
- Exact native production libraries and packaging for Android and Desktop.
- Which creative capabilities can be achieved procedurally versus requiring generative image/video/voice models.
- Candidate provider free-tier eligibility, card requirements, output rights, limits, and current availability.
- Self-improvement benchmark design, acceptable regression thresholds, and which low-risk optimizations (if any) the owner will authorize for automatic activation.
