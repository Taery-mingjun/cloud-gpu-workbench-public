# Cloud GPU Workbench — public data update channel

This branch is a reserved, public, data-only update channel. It is intentionally a placeholder until the maintainer publishes a signed release.

## Client endpoints (reserved)

- Stable manifest: `https://raw.githubusercontent.com/Taery-mingjun/cloud-gpu-workbench-public/data-updates/stable/manifest.json`
- Backup manifest: `https://raw.githubusercontent.com/Taery-mingjun/cloud-gpu-workbench-public/data-updates/backup/manifest.json`

Do not point a production client at a placeholder manifest. The client must fail closed until a valid Ed25519-signed manifest and its release archive are published.

## Allowed payload families

The signed manifest declares the exact files included in each release. The client independently enforces path and schema allowlists; a signature does not authorize arbitrary paths or formats.

Reserved roots:
- `workflows/*.json` — public, sanitized ComfyUI workflow templates only.
- `recipes/*.json` — public, sanitized recipe definitions only.
- `leaderboard/*.json` — public leaderboard snapshots/schema only.
- `matrix/catalog.json` — public recommendations only; no private measurements, costs, raw benchmark traces, or internal ranking inputs.

All JSON files must pass the client-side schema and privacy checks. No executable code, Python modules, plugins, model weights, credentials, cookies, user data, private prompts, or internal measurement datasets may be published here.

## Release procedure

1. Prepare only approved public data in a clean staging directory.
2. Run the workbench's local data-release publisher with an Ed25519 private key stored outside every repository.
3. Upload the generated archive and signed manifest to this branch (stable first; backup only after independent verification).
4. Never commit the private signing key. The public key is pinned in the client trust store by the maintainer.
5. Keep stable and backup manifests byte-for-byte identical for the same release version, unless the backup intentionally serves a separately signed, explicitly documented recovery release.

## Placeholder status

`manifest.json` is intentionally absent. This branch is not yet a live update endpoint. Replace this notice only when a real signed release is ready.
