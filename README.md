# Cloud GPU Workbench — Public

A public, open-source companion for the Cloud GPU Workbench project.

This repository contains only:
- the public, static model-matrix leaderboard;
- the public data contract and contribution format;
- the ranking methodology and benchmark disclosure rules;
- the small, dependency-free web viewer for published results.

It does **not** contain the private Workbench application, internal benchmark logs, private production recipes, credentials, user data, or unpublished model matrices.

## Public leaderboard

The leaderboard is winner-only: at most one verified winner is shown for each GPU × fidelity tier × task family. Empty slots mean that no result has passed the published evidence and quality gates.

Open [the leaderboard](./index.html).

## Data boundary

Only records explicitly approved for public release may be published in `data/leaderboard.json`. Private submissions are not synchronized here automatically. A submitted record is not a winner until it passes review and reproducibility checks.

## Ranking in one sentence

First enforce the declared quality threshold; among eligible results, maximize accepted-production efficiency (accepted outputs per USD per hour), with cost and time as deterministic tie-breakers. See [the methodology](docs/RANKING-METHODOLOGY.md).

## Development

No runtime package dependencies. Open `index.html` in a browser or serve this directory with any static HTTP server.

## License

Original code and documentation in this repository are released under the MIT License. Third-party names, model weights, workflows, datasets, and trademarks remain subject to their own licenses and terms.
