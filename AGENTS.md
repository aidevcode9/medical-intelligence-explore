# Engineering conventions

- Read docs/PRODUCT.md, docs/ARCHITECTURE.md and docs/PLAN.md before changing scope.
- Keep one FastAPI service and SQLite database. React owns interaction, the backend owns scoring and persistence.
- Only fictional, explicitly educational scenarios. No patient-input fields, clinical-validation claims, fabricated references or official affiliation claims.
- Planned apps must remain labeled and cannot launch. No Phase 2 features or paid inference dependencies.
- Parse API boundaries with Pydantic/Zod; derive frontend types from schemas. Keep server answer keys out of case endpoints.
- Bind development services to loopback. Demo profile is shared and has no authentication; do not deploy publicly without access control.
- Run the commands in .codex/workflow-profile.md for affected layers. Update docs/VALIDATION.md with actual evidence and skipped checks.
- Do not commit secrets, local databases, node_modules, virtual environments or test output.
