# Medical Intelligence Explore

An independent research marketplace for specialized medical education applications. Phase 1 includes a working **Clinical Rotation Coach** with five fictional cases, deterministic scoring, learning-gap recommendations, saved applications and SQLite-backed progress.

Not an official Medscape or Internet Brands application. Educational research only; not clinically validated. No real patient information or paid model API key is required.

## Run locally

Prerequisites: Python 3.12+, [uv](https://docs.astral.sh/uv/), Node.js 22.12+ and npm.

From the repository root:

```powershell
uv sync --locked
npm --prefix frontend ci
uv run uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

In another terminal:

```powershell
npm --prefix frontend run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). API documentation: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

The local shared learner is **Alex**, a fictional third-year student. Cases and the application catalog are seeded in source. Saves, attempts and enumerated usage events are created in `data/demo.sqlite3`. Progress uses the latest submission per case; repeated attempts do not inflate the completed count. All browsers connected to the same database share this demonstration profile.

To start with a separate dataset, set `MI_DATABASE` to a new SQLite path **before** starting the API. To reset an existing demonstration, stop the API and delete only the database you deliberately want to reset. Never use real patient data.

## Verify

```powershell
uv run ruff check backend
uv run pyright
uv run pytest
npm --prefix frontend run typecheck
npm --prefix frontend run build
cd frontend
npx playwright install chromium
npm run test:e2e
```

Playwright starts the backend and Vite automatically, using an isolated `data/e2e.sqlite3` database. Stop normal servers first if you want test isolation; Playwright reuses existing development servers outside CI. Screenshots and traces are written to ignored `frontend/test-results/`. Tests can be rerun without resetting the database.

## Demonstrate

Follow [the five-minute walkthrough](docs/DEMO.md): discover and filter apps, save the coach, complete a fictional case, review explanations and sources, then reload the learning dashboard to show persistence.

## Project guide

- [Product and scope](docs/PRODUCT.md)
- [Architecture and API responsibilities](docs/ARCHITECTURE.md)
- [Implementation plan and acceptance criteria](docs/PLAN.md)
- [Platform discovery: verified vs untested](docs/DISCOVERY.md)
- [Roadmap](docs/ROADMAP.md)
- [Technical decisions](docs/DECISIONS.md)
- [Validation evidence and limitations](docs/VALIDATION.md)
- [Original project brief](docs/BRIEF.md)

Phase 1 uses React, TypeScript, Vite, Tailwind, a shadcn/ui-style Button primitive, FastAPI, SQLite, Pydantic and Zod. The future model-provider protocol has no live implementation. Evidence Explorer and Specialty Intelligence are visibly planned and cannot be launched.

This is a loopback development demo with **no authentication**. Public deployment, multi-user isolation, licensed knowledge retrieval, clinical evaluation, publishing approvals and model adapters require future work. The Vite build produces frontend assets; a production serving configuration is not included.
