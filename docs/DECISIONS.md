# Technical decisions and tradeoffs

## 2026-12-13: One service and one database

FastAPI plus the standard SQLite driver supports the required vertical slice without microservices, queues or an ORM. Tables initialize idempotently. Versioned migrations become necessary before incompatible schema/content changes.

## Deterministic education before inference

Two multiple-choice questions per case provide repeatable, testable feedback without API credentials. The server owns answer keys and grades complete submissions. A future provider protocol is present, but there is no adapter or live model call. This demonstrates an application experience, not AI reasoning quality.

## Latest-attempt learning summary

Attempts remain append-only, while the dashboard counts each case once and uses its latest score. A corrected retake removes the corresponding gap. Recommendations favor uncompleted cases and then topic overlap; they are deterministic practice suggestions, not a validated adaptive-learning algorithm.

## Shared demonstration identity

A fixed fictional learner avoids adding authentication infrastructure to the POC. Progress is intentionally shared across browser sessions pointed at the same database. Loopback binding and explicit demo labeling are essential. This design must be replaced before public multi-user deployment.

## Typed boundaries

Pydantic validates HTTP input; Zod validates browser responses and supplies frontend types. Full OpenAPI client generation would add tooling disproportionate to this small demo. End-to-end tests cover the consuming client contract.

## Original design

Discovery leads the home screen, per user confirmation. A restrained academic resource-catalog direction uses self-hosted DM Sans, navy, teal and light surfaces, with one working application featured and consistent catalog cards. No branded third-party assets or decorative generated images are needed.

## Minimal telemetry

Only allowlisted application events are stored locally. No free-text properties or external analytics are used. An analytics dashboard is a future phase.

## No Docker yet

Native uv/npm commands are sufficient and verified for local development. Docker Compose was optional in the brief and is omitted. Production hosting is outside Phase 1.
