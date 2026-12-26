# Personal AI Chess Production Studio

> **Project direction:** Universal Creator Studio with a specialized Chess Creator domain pack.  
> **Platforms:** Android + Desktop.  
> **Budget policy:** Strict $0 — no paid APIs, subscriptions, credit purchases, card-required trials, or automatic billing.  
> **Architecture direction:** External AI models provide intelligence; the application-owned Creator Agent, Orchestrator, and Production Engine own execution and media-project workflows.  
> **Current status:** Planning and documentation baseline only. No implementation or production readiness is implied.

## Documentation index

- [Project Charter](docs/PROJECT_CHARTER.md) — vision, scope, principles, constraints, and terminology.
- [System Architecture](docs/SYSTEM_ARCHITECTURE.md) — application, orchestration, provider adapters, engines, and platform design.
- [AI Models vs. Production Engine](docs/AI_MODELS_AND_PRODUCTION_ENGINE.md) — the boundary between AI intelligence, gateway services, application agents, and production execution.
- [Self-Improving Production Engine](docs/SELF_IMPROVING_PRODUCTION_ENGINE.md) — feedback loop, evaluation, controlled optimization, versioning, privacy, and rollback.
- [Modules and Feature Catalogue](docs/MODULES_AND_FEATURES.md) — complete approved module inventory and capabilities.
- [Creator DNA and Profiles](docs/CREATOR_DNA_AND_PROFILES.md) — permanent identity, reusable creator references, analysis, and mixing.
- [Production Workflows](docs/PRODUCTION_WORKFLOWS.md) — topic-to-video automation, editing, revisions, QA, and export.
- [Strict $0 Provider Strategy](docs/ZERO_BUDGET_PROVIDER_STRATEGY.md) — external-first AI access, optional media providers, restrictions, and cost realities.
- [Data, Storage, Security and Rights](docs/DATA_STORAGE_SECURITY_AND_RIGHTS.md) — project format, storage, backup, privacy, licensing, and safety.
- [Roadmap and Acceptance Criteria](docs/ROADMAP_AND_ACCEPTANCE.md) — implementation phases, test gates, and completion checklist.
- [Decision Register](docs/DECISION_REGISTER.md) — approved decisions, open questions, and verification status.

## Non-negotiable project rules

1. Do not reduce the approved scope to an MVP or frontend-only implementation.
2. Preserve the permanent Creator DNA while allowing any number of reusable Creator Reference Profiles.
3. Creator references are not limited to chess creators or the examples discussed during planning.
4. The app must support fully automated production, professional manual editing, and targeted AI revisions.
5. Editable project data must be preserved independently of the exported video.
6. Strict $0 is a hard constraint: paid execution is blocked by default and must never activate automatically.
7. Do not require users to self-host AI models or operate model infrastructure. Prefer external AI services behind provider adapters.
8. The application-owned Creator Agent, Orchestrator, project system, and Production Engine must remain under our control and must not be replaced by a thin provider wrapper.
9. External AI and media providers are replaceable adapters, not the application's identity or source of project truth.
10. Keep Android and Desktop as first-class application targets.
11. The permanent direction is Engine-First, AI-Assisted, Provider-Optional; external media providers are optional extensions admitted only for verified capability gaps.
12. The Production Engine must improve through a controlled, measurable, reversible feedback loop; self-improvement does not authorize autonomous source-code changes or deployment.
13. Mark work complete only after implementation evidence and verification; planning approval is not implementation completion.

## Status vocabulary

- **Approved:** User-approved scope or decision.
- **Proposed:** Recommended design not yet explicitly selected or validated.
- **Implemented:** Code exists; does not imply tested.
- **Verified:** Acceptance criteria passed with recorded evidence.
- **Blocked:** Cannot proceed until a dependency or owner decision is resolved.
- **Not started:** No implementation evidence yet.

This repository currently records the approved planning baseline. It does not claim that any feature has been implemented.
