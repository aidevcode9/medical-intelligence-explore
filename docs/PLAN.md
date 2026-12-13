# Phase 1 implementation plan

## Scope and sequence

1. Establish documentation, acceptance criteria and a local repository linked to the new private GitHub repository.
2. Build backend/catalog.py (seeded app manifests and five fictional cases), backend/store.py (SQLite), backend/main.py (validated endpoints), and backend/providers.py (future provider protocol only).
3. Build frontend/src/api.ts (Zod boundary schemas), marketplace, app detail, case session and learning dashboard. Use discovery as the home priority, preserve working/planned status throughout, and use an explicit shared demo profile.
4. Verify backend scoring, invalid inputs, repeated submissions and persistence with isolated SQLite tests. Run Ruff, Pyright, TypeScript, production build and Playwright against the real API. Inspect desktop/mobile screenshots and fix defects.
5. Record actual evidence, limitations and deviations; publish reviewed source to GitHub when connection permits.

## Existing patterns

The workspace was empty. No incumbent implementation or engineering conventions exist.

## Risks and decisions

No authentication is included: bind the service to loopback and label the shared demonstration profile. Score on the server; do not expose answer keys in case responses. Store attempts as append-only records and compute progress from latest attempts, preventing inflated completion counts. Accept only enumerated event fields; no patient text input. Use a single API and database, with no live model dependency.

## Acceptance criteria

- Search and category filters compose, empty results are useful, and planned apps cannot launch.
- All five cases support selection, server scoring, explanations and next activities.
- Saved apps, completed cases, scores and knowledge gaps survive reload and server restart.
- Profile, cases, apps, progress, saves and usage event endpoints validate input.
- Backend unit/integration tests, Ruff, Pyright, frontend typecheck/build and Playwright demo pass.
- Desktop and mobile layouts are inspected, keyboard focus is visible and errors are actionable.
- All requested docs exist; discovery separates verification, assumptions and experiments.
- No secrets, database files, real patient data or fabricated citations are committed.

## Validation record

All five implementation steps are complete locally. Backend tests, type/lint checks, the production frontend build and all four real-browser workflows passed. Desktop/mobile captures were reviewed and the review's copy correction was resolved. See docs/VALIDATION.md for evidence and explicit limitations. Final handoff includes publication and repository-head verification, with the resulting commit reported in the chat.
