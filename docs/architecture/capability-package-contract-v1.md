# Capability Package Contract v1

This is a public, payload-free host contract. It defines interoperability only; it contains no private package payloads, benchmark results, prompts, signing secrets, or user submissions.

## Scope

The host discovers, validates, authorizes, installs, enables, disables, upgrades, rolls back, and removes independently distributed capability packages. Package types include GPU model matrices, efficiency datasets, workflows, quality rules, provider adapters, and bundles.

The current built-in GPU scope is limited to an empty measurement template for the default AMD cloud development platform. No measured values or rankings ship in this template. Other GPU vendors are extension points and return UNKNOWN until a provider is installed and verified.

## Package integrity and encryption

Payloads use AES-256-GCM authenticated encryption. Package metadata and ciphertext digest are signed with Ed25519. The host verifies signature, ciphertext digest, license, decrypts, then validates the plaintext schema. Private signing keys and service-side master keys must never be embedded in the client or this repository.

License tickets bind package identity/version, device key identity, entitlement, validity interval, and nonce. Device private keys should be protected by TPM or the operating-system keystore. Copying an encrypted package to an unlicensed device must not grant access.

Absolute anti-cloning cannot be guaranteed once a client decrypts data under the user's control. The implementation must describe its protection level honestly and combine device binding, non-exportable keys where supported, signed short-lived licenses, revocation, integrity checks, and audit events.

## GPU matrix interface

Matrix identity: platform_id + gpu_vendor + gpu_model + precision_tier + task_profile. Comparisons require equivalent tasks, quality gates, repeated measurements, and cost units. Missing evidence is UNKNOWN, never an inferred benchmark.

The AMD template records platform/instance/GPU/VRAM/driver/runtime, model/version, workflow digest, precision, task profile, cold/warm duration, repetitions, peak VRAM, quality result, cost basis, timestamp, and evidence digest. A template is not a measurement and is not leaderboard-eligible.

Other GPU vendors implement describe(), list_devices(), precision_tiers(), and validate_measurement(). Unregistered providers return UNKNOWN.

## User feedback and consent

Feedback is local-first. Each contribution category requires a separate, explicit opt-in after preview: product feedback, anonymized diagnostics/telemetry, GPU matrix and efficiency measurements, and reproducible workflow/quality results. All categories default to off.

Before submission, remove credentials, cookies, tokens, local paths, project names, prompt bodies, media, customer data, and identifying details. Matrix and efficiency observations are never uploaded without explicit permission. Contributions enter STAGED_UNVERIFIED quarantine and require privacy, provenance, duplicate, and reproducibility checks before promotion.

## Public repository boundary

This repository may contain generic interfaces, schemas, blank templates, fixtures, and tests only. It must not contain private package payloads, private matrix values, private prompts/skills, user submissions, device private keys, or signing secrets. The public host must remain usable without any private package.