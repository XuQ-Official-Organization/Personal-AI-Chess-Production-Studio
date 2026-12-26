# Strict $0 Provider Strategy

## 1. Binding budget policy

**Strict $0 is a hard product requirement.** The default application must not depend on paid services.

Prohibited by default:
- Paid API calls.
- Subscriptions.
- Credit purchases.
- Card-required trials.
- Paid cloud rendering.
- Mandatory paid hosting or storage.
- Automatic billing, plan upgrades, or paid fallback.
- Any hidden charge triggered by a default workflow.

A free tier is not considered a permanent guarantee. It is optional, quota-limited, and must be disabled or gracefully bypassed when its terms or availability change.

## 2. Primary strategy: local-first

Use local runtimes and open-source software where practical. The following are candidate technologies, not yet verified final selections:

| Capability | Candidate | Notes |
|---|---|---|
| Local LLM runtime | Ollama | Simple local model management |
| Alternative inference runtime | llama.cpp | CPU/GPU and quantized model flexibility |
| Model discovery | Hugging Face | Verify individual model license and hardware fit |
| Image workflow | ComfyUI | Local node-based image workflows |
| Image models | Open-weight models such as FLUX family variants | Verify exact model license, redistribution, hardware, and commercial/personal-use terms |
| 3D | Blender | Procedural scenes and animation |
| Media processing | FFmpeg | Encoding, muxing, conversion, and audio/video operations |
| Programmatic composition | Remotion or an alternative | Verify licensing and deployment implications before adoption |
| TTS | Kokoro and/or Piper | Filipino voice quality must be tested |
| Speech recognition | Whisper-compatible local implementation | Local transcription and subtitles |
| Chess analysis | Stockfish | Local chess engine |
| Database | SQLite | Local-first project metadata |
| Storage | Local filesystem | User-owned storage |
| Search | Official sources, RSS, and optionally self-hosted SearXNG | Upstream search may rate-limit; not guaranteed unlimited |

## 3. External services

External services may be integrated only as optional adapters when:
- They can be used without a payment method or paid commitment.
- Their current free terms are verified.
- Their quota and restrictions are disclosed.
- They are disabled when unavailable or quota-exhausted.
- They cannot trigger paid fallback.
- Their use does not transmit private project material without user consent.

Do not assume any provider's free tier is permanent. Re-check terms before integration and document the date and evidence.

## 4. Provider router policy

Each adapter declares:
- Capability and supported operations.
- Local/remote execution.
- Model and version.
- License and attribution requirements.
- Hardware requirements.
- Network requirement.
- Quota and rate-limit information.
- Cost class: local-no-service-fee, optional-free-quota, or paid-prohibited.
- Data sent externally.
- Fallback behavior.

The router must reject any paid-prohibited provider under Strict $0, even if it is configured accidentally.

## 5. Zero-spend enforcement

Required safeguards:
- Global hard spending limit of zero.
- Paid providers disabled by default.
- No automatic provider activation.
- No automatic plan upgrades.
- No billing setup flow in default configuration.
- Explicit warning before any optional external data transfer.
- Automated tests that prove paid adapters are blocked.
- Audit log of provider selection and network calls.
- Clear distinction between local compute cost and service billing.

Example policy configuration:

```yaml
budget_policy:
  mode: STRICT_ZERO
  currency: USD
  hard_spend_limit: 0
  paid_execution: blocked
  paid_fallback: forbidden
  automatic_billing: forbidden
  card_required_trials: forbidden
  external_free_services: optional
  external_free_quota_exhaustion: disable_or_local_fallback
  owner_approval_for_network_data_transfer: true
```

## 6. Cost categories that must not be confused

- **Service billing:** must remain $0.
- **Hardware:** existing desktop/Android capability is required; no purchase is assumed.
- **Electricity and heat:** local compute still consumes energy.
- **Storage:** local disk space is finite.
- **Internet:** current research needs connectivity and may use existing internet service.
- **Time and performance:** local generation/rendering may be slower than paid hosted systems.

Strict $0 does not imply unlimited compute, unlimited storage, unlimited search, or frontier-model quality.

## 7. Hardware qualification

Before selecting model sizes or promising local generation:
- Record CPU, RAM, GPU model and VRAM, operating system, and free disk space.
- Benchmark candidate LLMs, image models, TTS, and render workflows.
- Select quantization and model sizes that fit safely.
- Provide CPU fallback where feasible.
- Do not make local video generation a required capability until hardware is qualified.
- Prefer procedural 2D/3D and reusable assets over heavy generative video.

## 8. Provider selection status

No paid provider is approved as a dependency. No specific local model is yet final. Ollama, llama.cpp, ComfyUI, Blender, FFmpeg, Stockfish, Whisper, Kokoro, Piper, SQLite, and SearXNG are candidates subject to license, platform, hardware, and quality verification.
