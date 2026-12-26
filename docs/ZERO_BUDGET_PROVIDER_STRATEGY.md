# Strict $0 Provider Strategy

## 1. Binding budget and hosting policy

**Strict $0 is a hard product requirement.** The application must not require paid AI, media, hosting, storage, or rendering services.

Prohibited by default:
- Paid API calls.
- Subscriptions, credit purchases, or paid plans.
- Card-required trials.
- Paid cloud rendering.
- Mandatory paid hosting or storage.
- Automatic billing, plan upgrades, or paid fallback.
- Hidden charges triggered by a default workflow.

The user does not want to operate or self-host AI model infrastructure. Therefore, the product architecture is **external-first for AI inference**, not local-model-first. This does not mean the app itself is outsourced: the application, Creator Agent, Orchestrator, project system, Production Engine, editing experience, and policy enforcement remain application-owned.

A free tier is not a permanent guarantee. It is optional, quota-limited, and must be disabled or gracefully bypassed when unavailable.

## 2. Provider roles must remain separate

### A. AI model gateway

Purpose: provide access to external AI models for reasoning, prompt understanding, research synthesis, script/storyboard drafting, creative decisions, and supported tool calling.

- Kilo AI Gateway is the **candidate initial gateway**, not yet a verified or locked dependency.
- Verify API compatibility, authentication, supported tool/function calling, model catalog, rate limits, free-model availability, data handling, and terms before implementation.
- A gateway may expose hundreds of models, but catalog size does not prove that every model supports every modality or tool.
- A language-model gateway does not automatically provide image, video, voice, or rendering capabilities.
- The app must support replacing Kilo with another compatible gateway/provider without rewriting the Production Engine.

### B. Media-generation providers

Separate external adapters are needed for:
- Image generation/editing.
- Video generation.
- Text-to-speech and voice generation.
- Music and sound-effect generation, if supported.
- Optional stock media/catalog access.

Each service must be evaluated independently for a genuinely usable free tier, no-card access, output rights, quality, quota, watermarking, commercial/personal-use restrictions, API access, and data policy. Do not assume Kilo's AI gateway includes these services.

### C. Application-owned production capabilities

The application itself owns:
- Creator Agent and tool-calling loop.
- Production Orchestrator and durable task graph.
- Project format, database, asset references, versions, and history.
- Scene graph and multi-track timeline.
- Deterministic editing, compositing, transitions, captions, audio synchronization, and export orchestration.
- Cache, reusable templates, Creator DNA, Creator Profiles, and Production Recipes.
- Quality gates, provenance, permissions, and zero-spend enforcement.

These capabilities are not replaced by an AI provider.

## 3. External provider evaluation

Before enabling any provider, record:
- Exact provider and endpoint.
- Supported modalities and operations.
- API authentication requirements.
- Whether a card or billing profile is required.
- Current free quota and rate limits.
- Whether the free tier can change or be withdrawn.
- Watermarks, output quality, and maximum duration/resolution.
- Rights, license, attribution, and permitted use.
- Data retention, prompt logging, and model-training policy.
- Geographic and account eligibility.
- Failure behavior and replacement options.
- Date and evidence of verification.

Free model availability can change without notice. Runtime discovery must not be treated as permission to use a paid model.

## 4. Provider router and zero-spend policy

Each adapter declares:
- Capability and supported operations.
- Provider, model, and endpoint.
- Free/paid classification and current quota.
- Data sent externally and consent requirement.
- License/attribution requirements.
- Network requirement.
- Rate limits and timeout behavior.
- Fallback behavior.

Required safeguards:
- Global hard spending limit of zero.
- Explicit allowlist of verified free endpoints/models.
- Paid model IDs and paid endpoints rejected, not merely hidden in the UI.
- Automatic paid fallback and automatic upgrade forbidden.
- No billing activation or card enrollment flow in the default setup.
- No silent provider switching if the replacement could incur cost or change data handling.
- External transfer of private project material requires user consent.
- Provider/model attribution shown for generated outputs.
- Audit log of provider selection, requests, quota errors, and network operations.
- Automated tests proving paid execution is blocked.

Example policy:

```yaml
budget_policy:
  mode: STRICT_ZERO
  currency: USD
  hard_spend_limit: 0
  self_hosted_ai_required: false
  external_ai_gateway: optional_free_only
  media_generation_services: optional_verified_free_only
  paid_execution: blocked
  paid_model_ids: rejected
  paid_fallback: forbidden
  automatic_billing: forbidden
  card_required_trials: forbidden
  quota_exhaustion: stop_or_offer_nonpaid_alternative
  external_private_data_transfer: explicit_consent
```

## 5. Token and generation-cost efficiency

- Use AI for reasoning and decisions that genuinely need it; do not ask an LLM to perform deterministic media operations.
- Store structured briefs, scripts, storyboards, production plans, and decisions so they do not need to be regenerated unnecessarily.
- Reuse Creator DNA, Creator Profiles, Production Recipes, templates, and cached assets.
- Use targeted revisions and dependency-aware regeneration.
- Batch related reasoning requests where quality permits.
- Keep prompts concise and pass only relevant project context.
- Prefer deterministic editing, compositing, and assembly over repeated generative calls.
- Track model/token usage and media-generation quotas per project.
- Never claim that the entire workflow is token-free: external reasoning and generative media may consume provider quotas or paid credits. Paid use remains blocked.

## 6. Costs beyond API billing

Strict $0 service billing does not mean unlimited resources:
- Internet access is needed for live research and remote services.
- Desktop hardware, electricity, disk space, and time still matter.
- External free quotas may be slow, limited, region-restricted, or withdrawn.
- Rendering and deterministic editing may run on the user's existing devices; no paid cloud worker is mandatory.
- If no free media provider is available, the application must explain which output cannot be generated and offer permitted alternatives such as user-supplied assets, reusable licensed assets, templates, or deterministic composition.

## 7. Provider selection status

- Kilo Gateway: proposed initial external AI gateway; not yet technically verified or approved as an exclusive dependency.
- Other AI gateways: pluggable alternatives; evaluate only when needed.
- Image/video/voice providers: not selected; require separate free-tier, rights, API, and quality verification.
- No paid provider or service is approved.
- No local AI model hosting is required by the product direction.


## 6. Revised direction: Engine-First, AI-Assisted, Provider-Optional

The provider catalogue is a list of possible adapters, not a requirement to integrate every category. Kilo is the preferred initial AI gateway candidate for reasoning and supported tool calling. The app owns the Creator Agent, Orchestrator, Production Engine, editor, project data, deterministic tools, quality gates, and self-improvement system.

External media providers are optional extensions only when a documented capability gap exists. Before adding one, establish the exact missing user capability, native/tool alternatives, API support, Strict $0 eligibility (including account/card requirements), quota, output rights, watermarking, privacy, data retention, and failure behavior.

No provider category is mandatory merely because it appears in an earlier candidate list. Editing, assembling, and exporting projects from available assets must not require external generation APIs.

## 7. Multiple credentials for one provider

Support multiple credentials per provider as an operational feature, not a quota multiplier. Track whether limits apply per key, account, organization, upstream model provider, or shared pool. Quarantine credentials after authentication failure, rate limit, or outage; respect reset headers and cooldowns; requalify after reset. Do not rotate to evade shared quotas or terms. Never expose secrets in logs. No paid fallback or automatic billing.

## 8. Self-improvement without mandatory paid providers

The Self-Improvement System is application-owned. It learns from approved outcomes, corrections, QA results, and operational telemetry to improve recipes, presets, validators, task ordering, caching, and deterministic settings. Kilo may assist with analysis when available, but evidence capture, metrics, evaluation, versioning, and rollback belong to the application. Private project data requires explicit consent before external transfer or model training.
