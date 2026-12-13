# Medical Intelligence Explore engineering profile

Independent research project. Source truth: docs/PRODUCT.md, docs/ARCHITECTURE.md, docs/PLAN.md.

## Required commands

- Backend: `uv run ruff check backend`, `uv run pyright`, `uv run pytest`.
- Frontend/contracts: `npm --prefix frontend run typecheck`, `npm --prefix frontend run build`.
- UI/integration: `npm --prefix frontend run test:e2e` plus desktop/mobile screenshot inspection.
- Source review: `git diff --check`, inspect changed files and ensure ignored data remains untracked.

## Project gates

Scoring occurs on the server, case endpoints omit keys/explanations before submission, and invalid submissions cannot write progress. Tests isolate database paths and demonstrate persistence across app instances. Demo-only data and loopback binding are required. No live inference, fabricated citations or claimed clinical validation. Enumerated telemetry only.

## Completion contract

Report actual command results, visual evidence, known limitations and any skipped checks. Do not claim a skipped gate passed.
