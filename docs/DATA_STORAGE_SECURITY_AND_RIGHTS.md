# Data, Storage, Security and Rights

## 1. Editable project model

The project file must preserve more than a flattened MP4. It should store:
- Project metadata and schema version.
- Creative brief and production settings.
- Creator DNA version and selected Creator Profile versions.
- Recipe/template versions.
- Research sources and claim ledger.
- Script and storyboard versions.
- Scene graph and timeline tracks.
- Clip references, transforms, keyframes, effects, and transitions.
- Voice, music, sound effects, captions, and timing.
- Asset references, hashes, provenance, and license metadata.
- Render settings and output manifests.
- Revision history and user manual edits.
- Task graph, checkpoints, and generation provenance.

Use a documented, versioned project format. Migration tools must preserve project integrity.

## 2. Local-first storage

- SQLite for structured metadata and task state initially.
- Filesystem for media, models, project bundles, and render outputs.
- Content-addressed asset cache to deduplicate reusable assets.
- Relative project paths where possible for portability.
- Clear storage quotas and cleanup controls.
- Never delete a source asset that is still referenced by a project.
- Optional remote storage/sync must not be mandatory or assumed free.

## 3. Synchronization

- Android and Desktop should open the same portable project format.
- Support user-controlled export/import and local-network transfer.
- Conflict detection must be explicit.
- Preserve both versions when automatic merge is unsafe.
- Heavy rendering can be assigned to a paired Desktop worker.
- Do not require always-on cloud infrastructure.

## 4. Backup and disaster recovery

- User-configurable backup schedule.
- Project bundle export.
- Optional encrypted backup.
- Backup integrity verification.
- Restore preview and recovery test.
- Crash-safe writes and atomic replacement.
- Render/task checkpoint recovery.
- Document retention and deletion behavior.

## 5. Privacy and security

- Store credentials in platform-secure storage when credentials are needed.
- Do not commit API keys, tokens, private media, or user data.
- Minimize telemetry; local-only diagnostics by default.
- Explain which data leaves the device before any external request.
- Require consent before sending private project data to external providers.
- Provide data export and deletion.
- Validate imported files and protect against malformed media, path traversal, and unsafe archives.
- Keep dependencies updated and scan for known vulnerabilities.
- Maintain an audit trail for provider calls, publishing, and sensitive actions.

## 6. Rights and provenance

Track for each reference and asset:
- Creator/owner and source.
- Source URL or import origin.
- License or permission basis.
- Allowed uses and restrictions.
- Attribution requirement.
- Date acquired and last checked.
- Whether it may be modified, redistributed, or used for model/profile analysis.

Do not assume that publicly viewable content is free to reuse. Do not copy complete scripts, footage, logos, music, or exact voice identity without rights. Creator profiles should extract general techniques from authorized references and produce original work.

## 7. Publishing and account safety

- Publishing integrations are optional.
- No automatic posting without explicit approval.
- Preview destination, title, description, visibility, and attached media before submission.
- Never store external account passwords in plain text.
- Support revocation of integration access.


## Self-improvement data and privacy

Store learning evidence as structured, provenance-linked records, not as unbounded hidden memory. Records should identify the project and version, task/scene/asset, engine and recipe versions, observation source, consent scope, evaluation result, and retention policy.

Keep project-local learning separate from global Creator DNA and shared recipes. Do not promote a one-off edit into a permanent preference without explicit approval. Provide controls to inspect, disable, export, and delete learning records. Private project data must not be transmitted to external models or used for external model training without explicit informed consent. Preserve audit history for accepted changes while respecting deletion and retention requirements.
