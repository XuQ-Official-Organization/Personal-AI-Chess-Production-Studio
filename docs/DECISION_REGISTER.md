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
