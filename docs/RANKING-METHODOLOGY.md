# Public ranking methodology

Version: 1.0.0

## Ranking unit

A ranking cohort is exactly:

`GPU model × task family × fidelity tier (Q1–Q5) × benchmark version`

Only one champion is published per cohort. A GPU/tier combination with no eligible result remains empty. Results from different task families or incompatible benchmark versions are not compared.

## Gate 1 — quality before efficiency

Each task family must publish a versioned quality gate before measurements begin. The gate defines:
- the target fidelity tier and objective acceptance criteria;
- the evaluation set and sample count;
- required automated checks and any human-review protocol;
- the allowed failure rate and confidence rule;
- the benchmark version and environment controls.

Q1–Q5 are labels, not universal numeric quality scores. Their acceptance criteria must be defined by the task family. No universal threshold is invented by this repository. A result that has not passed its declared gate is ineligible, regardless of speed or price.

## Gate 2 — evidence

Public champions require reproducible evidence, complete measurement fields, and explicit approval for public release. A/B are the only publishable evidence labels in the initial public schema. C/D, self-reported, incomplete, stale, or unreproducible submissions cannot become winners.

A published record must disclose enough public metadata to interpret the result, while excluding secrets, private user data, provider credentials, raw private logs, and non-redistributable model/workflow assets.

## Efficiency score

For an eligible result:

`efficiency = 1 / (cost_USD_per_accepted_output × median_seconds_per_accepted_output)`

This is accepted outputs per USD per hour, up to the constant seconds-per-hour conversion. The constant does not affect ordering inside a cohort.

The accepted output denominator counts only outputs that pass the cohort's quality gate. Failed outputs and retries remain in the cost and elapsed-time numerator; they must not be discarded to make a result look faster or cheaper.

Winner selection:
1. Exclude every candidate that fails the quality, evidence, reproducibility, freshness, or public-approval gates.
2. Maximize efficiency score.
3. On a score tie within published numeric precision, prefer lower cost per accepted output.
4. If still tied, prefer lower median time per accepted output.
5. If still tied, prefer the more recent reproducible measurement.

The leaderboard stores only the selected winner for each cohort. The public repository does not contain the private candidate pool.

## Required measurement controls

Comparisons must use the same task definition, input set, output acceptance criteria, benchmark version, and declared runtime settings. Report GPU model and memory, precision, model and workflow identifiers, provider/runtime, sample count, warm-up policy, retries, failure count, wall-clock timing method, pricing source and timestamp.

Costs must include the billed resources needed to produce accepted outputs. If a cost component cannot be measured consistently, the cohort is not rankable yet.

## Freshness and withdrawal

Each task-family benchmark version defines its own validity window. Expired or superseded results are removed from the active leaderboard until revalidated. A public record can be withdrawn when its source is invalid, permission changes, or a reproducibility check fails.

## Privacy boundary

The public leaderboard is a deliberately small projection of approved results. Never sync private matrix files, candidate pools, raw benchmark logs, internal recipes, account identifiers, credentials, or unpublished notes into this repository.
