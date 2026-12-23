# GPU Specialty Card & Capability Package Contract v1.1

This public document defines the payload-free host contract. It contains no user accounts, private card records, covers/logos, benchmark results, private packages, or signing secrets.

## Product object

A GPU Specialty Card is an account-owned GPU efficiency card with a bank-card-inspired horizontal face. It displays only GPU identity, cloud price, precision tier, and measured efficiency. It is not a general file or plugin container.

The authenticated server principal determines owner_user_id. Never trust an owner ID supplied in a request body. Cross-account reads and writes must be denied and audited. Card numbers are random display identifiers, not payment-card numbers.

## Strict measurement allowlist

The measurement payload permits only:
- GPU: vendor, model, VRAM, driver, runtime.
- Price: platform ID, instance SKU, currency, amount, billing unit/period, observation time.
- Precision: precision tier and optional custom tier label.
- Efficiency: public versioned benchmark ID, input-spec digest, run count, cold/warm timing, throughput, peak VRAM, quality-gate result, evidence digest and timestamp.

No prompt text, workflow body, model files, images/videos, generated works, project files, credentials, cookies, tokens, local paths, customer information, or arbitrary attachments are allowed. Unknown fields are rejected, not silently retained.

The benchmark identifier references a published standard workload; it must not contain workflow or prompt content.

## Per-user card and design

Each account owns its cards. Users may customize title, background, cover, foreground color, layout, and logo. The software brand logo and a user's custom logo are separate assets; user design cannot replace application brand assets. Covers and logos are display-only and are never included in GPU contribution payloads.

Card metadata and custom artwork remain local by default. Cloud synchronization of cover/logo assets requires a separate explicit content-sync permission, independent of GPU measurement contribution consent.

## Current MVP scope

The only built-in blank measurement template is for the default AMD CN cloud development platform. It is UNMEASURED until actual evidence is recorded. No ranking or performance claim may be derived from an empty template.

Other GPU vendors have extension points only; unregistered providers return UNKNOWN. Other rental platforms are outside the current default dataset scope.

Comparisons require the same GPU model, precision tier, public benchmark version, input specification, quality gate, and comparable billing basis. Otherwise return UNKNOWN.

## Consent

Product feedback and GPU measurement contributions are separate permissions, both off by default. GPU contribution sends only the strict allowlisted measurement payload. Account IDs, card IDs, covers, logos, and personal card metadata are excluded.

Show the exact payload preview before submission. Unconsented submissions must make zero network requests. Contributions enter STAGED_UNVERIFIED quarantine and require provenance, privacy, duplicate, and reproducibility review.

## Encrypted package and device license

GPU card exports may be packaged with AES-256-GCM authenticated encryption and an Ed25519 signature over canonical metadata and ciphertext digest. Signing and service master keys never ship in the client.

License tickets bind package ID/version, device public-key identity, entitlement, validity interval, and nonce. Prefer TPM or OS-keystore protected device keys. Absolute anti-cloning is impossible to guarantee after decryption on a user-controlled client; communicate protection levels honestly.

## Public repository boundary

This repository may contain only generic contracts, strict schemas, blank templates, adapter interfaces, and tests. It must not contain real account/card records, private covers/logos, measured private matrices, encrypted private package payloads, private keys, or user contribution records.
