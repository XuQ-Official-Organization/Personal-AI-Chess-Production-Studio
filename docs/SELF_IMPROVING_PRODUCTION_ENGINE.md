# Self-Improving Production Engine

## 1. Purpose

The Universal Creator Studio Production Engine must improve over time from permitted production evidence, user corrections, quality evaluations, and operational outcomes. The goal is better creative consistency, reliability, efficiency, reuse, and output quality without requiring a proprietary foundational AI model or mandatory external media providers.

This is an application-owned capability. Kilo or another configured AI gateway may assist with analysis, but the feedback system, evidence store, metrics, evaluation, versioning, and rollback are owned by the application.

## 2. What self-improvement means

The engine may improve:
- Production Recipes, scene templates, animation presets, editing rules, and reusable compositions.
- Workflow ordering, task dependencies, retry policies, and checkpoint behavior.
- Quality validators for pacing, subtitles, synchronization, render integrity, and domain correctness.
- Asset reuse, deduplication, caching, and selective regeneration.
- Deterministic production parameters and resource-aware render settings.
- User-approved creative preferences and project-specific defaults.
- Provider health and routing decisions within documented quotas and permissions.

It does not mean that the application autonomously rewrites its own source code, changes security policy, modifies secrets, performs production migrations, activates paid services, or deploys itself.

## 3. Improvement feedback sources

Permitted evidence may include:
- Explicit user ratings and written corrections.
- Approved manual edits and revisions.
- Accepted or rejected AI revision proposals.
- Task success/failure, retries, duration, and recovery outcomes.
- Render and export QA results.
- Subtitle, audio, scene, and domain-specific validation results.
- Cache hit rate, asset reuse, and unnecessary regeneration metrics.
- User-approved project preferences.

Each observation must retain provenance: project/version, task, affected scene or asset, engine/tool version, recipe/configuration version, timestamp, and applicable consent/privacy scope.

## 4. Improvement lifecycle

1. Observe: collect an allowed signal or user correction.
2. Classify: assign a category and severity.
3. Diagnose: identify likely contributing recipe, preset, tool, dependency, or configuration.
4. Propose: create a candidate change with a reason and expected effect.
5. Evaluate: run golden projects, regression tests, correctness checks, and rights/policy checks.
6. Compare: measure quality, consistency, duration, retries, cache reuse, and resource usage against the current approved baseline.
7. Approve: obtain user approval for material changes; only explicitly pre-authorized low-risk reversible changes may activate automatically.
8. Version: save the change, evidence, author/source, scope, and effective date.
9. Monitor: observe real outcomes after activation.
10. Roll back: restore the previous version when regression thresholds or safety conditions are met.

## 5. Improvement levels

### Level A — Operational memory
Remember successful settings, failure signatures, safe retry patterns, and task duration estimates. This should not alter creative intent.

### Level B — Reusable production optimization
Improve recipes, templates, presets, and deterministic settings using approved outcomes. Keep changes versioned and testable.

### Level C — Quality-system improvement
Refine validators and QA thresholds using reviewed examples. Never weaken a safety or correctness gate merely to improve pass rates.

### Level D — Creative personalization
Adapt to explicit user preferences while separating global Creator DNA, reusable Creator Profiles, and project-local choices. Do not infer permanent preferences from one-off edits without approval.

### Level E — Experimental optimization
Run isolated A/B or candidate comparisons on copies or test projects. Experimental outputs must not silently replace approved production assets or recipes.

## 6. Governance and safety

- Preserve original projects, manual edits, and immutable revision history.
- Never treat an unreviewed model output as ground truth.
- Keep experiments isolated until they pass evaluation.
- Explain every material change: what changed, why, evidence, expected impact, risk, scope, and rollback method.
- Require approval for destructive, rights-sensitive, privacy-sensitive, security-sensitive, paid, or externally publishing actions.
- No autonomous source-code self-modification, production deployment, secret rotation, security-policy changes, or production database migrations.
- No private project data may be sent to external models or used for external model training without explicit informed consent.
- Provide controls to inspect, disable, export, and delete learning records within the user's data-retention settings.
- Respect project-level privacy boundaries; do not merge private project learnings into global recipes by default.
- Enforce Strict $0 during all experiments and evaluations.

## 7. Operation without Kilo or media providers

The system must still capture deterministic evidence, calculate metrics, run application-owned validators, reuse approved recipes, and evaluate rule-based optimizations when the AI gateway is unavailable. Kilo may help summarize or reason about complex feedback, but it is not a prerequisite for the self-improvement lifecycle.

External media providers remain optional extensions. The engine should use native deterministic production, procedural animation, existing licensed assets, and user-supplied media whenever those satisfy the requested output. A capability that genuinely requires generative synthesis must be clearly identified as requiring an eligible model or service; do not pretend deterministic rendering can replace it.

## 8. Acceptance criteria

- [ ] Every learning signal has provenance and a defined privacy scope.
- [ ] Candidate improvements are evaluated against golden projects and regression tests.
- [ ] Quality and efficiency are measured against a baseline.
- [ ] Material changes require approval.
- [ ] Automatic changes, if enabled, are low-risk, explicitly authorized, and reversible.
- [ ] All active changes are versioned and auditable.
- [ ] Regression detection and rollback are tested.
- [ ] Project-local preferences do not silently become global Creator DNA.
- [ ] Users can inspect, disable, export, and delete learning records.
- [ ] No autonomous source-code edits, security/secret changes, paid actions, production migrations, or deployments occur.
- [ ] Core improvement metrics and deterministic optimization work without Kilo.
- [ ] Strict $0 and external-data consent controls apply to all learning operations.

## 9. Status

**Approved as a product requirement; not implemented or verified.** All mechanisms, thresholds, schemas, and tests remain subject to engineering design and evidence-based acceptance.
