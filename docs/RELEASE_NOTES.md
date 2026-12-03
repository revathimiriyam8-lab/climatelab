# ClimateLab — Research-Grade Educational Release (`v1.1.0-edu`)

## Summary

Completed the 100-PR ClimateLab implementation roadmap across all 10 engineering and scientific integrity phases:

1. **Scientific Governance & Foundations (PRs 001–010)**: Governance checklist, SI unit conversions, physical bounds validation, deterministic reference fixtures, numerical tolerances, assumptions registry, dataset provenance, uncertainty terminology, reproducibility fingerprints, and model boundaries.
2. **Core Model Validation (PRs 011–020)**: Radiative forcing equations, Myhre overlap validation, two-box energy conservation, ECS envelopes, Bern carbon mass balance, timestep stability, regression/anomaly edge cases, 95% CIs, and benchmark scenarios.
3. **Temperature & Historical Datasets (PRs 021–030)**: Column mapping, CSV diagnostics, missing-value handling, unit conversions, latitudinal metadata, rebaselining, trend CIs, smoothing, period comparisons, and citations.
4. **Greenhouse & Scenarios (PRs 031–040)**: Unit-aware forms, forcing attribution, presets, cloning/comparison, horizon validation, parameter sweeps, uncertainty bands, validation warnings, input-hash caching, and reproducibility payloads.
5. **Carbon, Ocean & Hydrology (PRs 041–050)**: Emission factor metadata/overrides, uncertainty ranges, OHC diagnostics, sea-level decomposition, surge validation, precipitation regimes, Clausius-Clapeyron bounds, water balance, and regression tests.
6. **Land, Energy & Biodiversity (PRs 051–060)**: Biome provenance, forest cohort checks, deforestation comparison, renewable dispatch conservation, storage losses, LCOE transparency, SAR validation, thermal/pH sweeps, exports, and integration tests.
7. **Risk & Impact Analytics (PRs 061–070)**: Hazard schemas, normalization metadata, compound hazards, adaptation assumptions, tornado sensitivity, unit normalization, emissions reconciliation, uncertainty propagation, hazard ranking, and validation reports.
8. **Zero-Database Local Storage (PRs 071–080)**: Schema migrations, atomic write failure recovery, backup retention, project diffs, dataset previews/reports/search, package integrity, storage diagnostics, and offline round-trip tests.
9. **Visualization, Reports & Accessibility (PRs 081–090)**: Axis units/provenance footers, uncertainty badges, dashboard snapshot, report methods/numbering/appendix, accessible chart summaries, printable readiness, and export validation.
10. **Python Parity, CI & Release (PRs 091–100)**: Shared TS/Python parity fixtures, Python bounds validation, Flask schema/error & health/version endpoints, property invariants, 15-module smoke suite, throughput benchmarks, GitHub Actions CI, documentation index, and release notes.

## Educational Scope Disclaimer

All built-in datasets are explicitly labeled **Synthetic Educational Datasets**, and all physical models are simplified educational parameterizations rather than operational IPCC/GCM forecasts.
