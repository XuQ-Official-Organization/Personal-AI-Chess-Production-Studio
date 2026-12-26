# Production Workflows

## 1. Autonomous topic-to-video workflow

1. Parse the request and identify content type, domain, audience, language, target platforms, duration, and constraints.
2. Resolve Creator DNA, selected Creator Profiles, and Production Recipes.
3. The application-owned Creator Agent requests planning/reasoning from a configured external AI model.
4. Create a research plan when freshness or factual claims matter.
5. Collect sources using approved research tools and create a claim ledger.
6. Verify facts and label claims as confirmed, disputed, alleged, opinion, or unknown.
7. For chess content, obtain the PGN/FEN/game record and run deterministic chess validation and engine analysis.
8. Generate a structured creative brief.
9. Generate script with source references attached to factual claims.
10. Generate storyboard, scene list, narration, on-screen text, and asset plan.
11. Validate the model's structured outputs against application schemas and project constraints.
12. Build a dependency-aware production task graph.
13. Reuse cached assets, recipes, and successful intermediate outputs.
14. Request external image/video/voice generation only for assets that require it and only through a verified, permitted, zero-cost adapter.
15. Produce scenes and animation through the application-owned Production Engine and connected media tools.
16. Generate narration, music placement, sound effects, and captions through eligible adapters or available assets.
17. Assemble the timeline and render a preview.
18. Run quality checks.
19. Present preview, editable project, provider/model attribution, warnings, and approval request.
20. Render/export final output only after configured approval gates.
21. Save project, assets, provenance, versions, and export metadata.

An LLM is not required to generate every frame or execute deterministic editing operations. The Production Engine owns assembly and project state.

## 2. Targeted AI revision

Natural-language examples:
- “Replace scene 3 with a tournament hall scene.”
- “Slow down the board animation in scene 5.”
- “Correct the subtitle at 00:35.”
- “Regenerate narration for scene 4 only.”
- “Keep the current script but change the visual treatment.”

Revision engine requirements:
- Use an external model to interpret the request when reasoning is needed.
- Resolve the target object or time range.
- Show the intended change when ambiguity is material.
- Compute affected dependencies in the application.
- Regenerate only affected artifacts.
- Preserve unrelated manual edits.
- Record a revision event and allow undo/restore.
- Re-run relevant quality checks.
- Never silently regenerate the entire project for a local change.

## 3. Professional manual editing

The timeline editor must work without AI. Every edit is represented in the editable project model and saved as a reversible operation where feasible.

Support multi-track editing, trim/split/reorder, keyframes, transitions, effects, audio mixing, subtitles, scene replacement, undo/redo, autosave, and project version history.

## 4. Chess production workflow

- Import PGN/FEN or retrieve a game from an approved source.
- Validate the notation and reconstruct the exact position sequence.
- Run a deterministic chess engine analysis.
- Detect key moments and candidate narrative points.
- Generate visual board states from the validated game state.
- Verify every narrated move and board transition against the same source game.
- Render board, arrows, highlights, evaluation, variations, and camera movements.
- Fail or flag the scene if narration and displayed position disagree.

LLMs may explain engine results but must not be treated as the source of legal move truth.

## 5. Research and fact-checking workflow

- Prioritize primary sources, official tournament records, statements, and direct documents.
- Keep URL, title, publisher, access date, excerpt/claim mapping, and source type.
- Separate allegations from confirmed findings.
- Preserve conflicting reports and uncertainty.
- Do not invent dates, quotes, results, or attribution.
- Re-check time-sensitive claims before final export where internet access is available.
- If verification is impossible, flag the content and ask for review rather than presenting it as fact.

## 6. Quality assurance gates

### Research
- Claims have sources.
- Contradictions and uncertainty are surfaced.
- No fabricated citations or quotes.

### Domain correctness
- Chess moves are legal.
- Position and notation are synchronized.
- Player/event metadata is sourced.

### Creative
- Script matches brief and selected profile attributes.
- Scene sequence matches storyboard.
- Repetition, pacing, readability, and consistency are checked.

### Audio
- Narration is intelligible.
- Pronunciation is checked.
- Audio levels and sync are within configured tolerances.
- Captions match narration.

### Video
- Correct resolution, aspect ratio, FPS, duration, and encoding.
- No missing assets, black frames, corrupted output, or unexpected gaps.
- Text safe areas and subtitle readability are checked.

### Provider, budget, and security
- Every external provider/model is identified.
- Free quota and paid/free classification are checked before execution.
- Paid endpoints are rejected under Strict $0.
- Private data transfer follows consent rules.
- Model tool calls are schema-validated and permission-checked.

### Rights and safety
- Asset rights and attribution are recorded.
- No unauthorized identity/voice imitation.
- Sensitive allegations and personal data receive appropriate review.

## 7. Export and publishing

Support landscape, portrait, square, and custom exports; resolution/FPS/bitrate/codec/audio controls; thumbnail and metadata generation; and optional publishing adapters.

Direct publishing is never automatic by default. Require explicit user approval before posting or modifying external accounts.


## 8. Self-improvement workflow

Capture explicit user feedback, approved manual corrections, QA failures, task outcomes, and operational metrics. Link each observation to the project version, task, scene, asset, engine/tool version, and recipe/configuration. Classify the issue, diagnose likely causes, and propose a reusable improvement such as a recipe, template, preset, validator, task order, cache rule, or deterministic setting.

Evaluate proposals against golden projects, regression tests, correctness checks, rights rules, and Strict $0. Compare quality, consistency, duration, retries, asset reuse, and resource use against the approved baseline. Require approval for material changes; only explicitly pre-authorized low-risk reversible optimizations may activate automatically. Version, explain, audit, monitor, and roll back regressions.

Learning must not silently overwrite projects or manual edits. Keep project-specific preferences separate from global Creator DNA and shared recipes. Users must be able to inspect, disable, export, or delete learning records. No autonomous source-code changes, security changes, secret changes, production migrations, paid actions, or deployment. AI-assisted analysis through Kilo is optional; evidence capture and deterministic evaluation must continue without it.

## 9. Provider selection and quota-aware multi-key behavior

Determine actual quota scope before scheduling. Distinguish invalid credentials, temporary outages, per-key rate limits, and shared account quota exhaustion. Respect reset headers and cooldowns; requalify after reset rather than assuming a timer proves availability. Do not cycle keys to evade shared limits or terms. If all credentials share an exhausted account quota, pause that provider pool. Keep secrets out of logs.
