# Architecture

## Components

```mermaid
flowchart LR
  Browser[React and TypeScript] -->|same origin /api via Vite| API[FastAPI]
  API --> Catalog[Seeded catalog and fictional cases]
  API --> Grading[Deterministic server scoring]
  API --> Store[SQLite Store]
  Store --> DB[(Local demo database)]
```

- `frontend/src/App.tsx`: application shell, initial data load, save state and routes.
- `frontend/src/pages.tsx`: discovery, saved library, app details and personalized learning.
- `frontend/src/CaseSession.tsx`: answer selection, submission, feedback and next activity.
- `frontend/src/api.ts`: HTTP boundary and Zod runtime response validation; domain types derive from schemas.
- `frontend/src/components/ui/button.tsx`: shadcn/ui composition pattern with Radix Slot, cva and merged classes.
- `backend/catalog.py`: Pydantic application manifests, original synthetic cases, concept references and private answer keys.
- `backend/main.py`: HTTP validation, deterministic grading and progress/recommendation composition.
- `backend/store.py`: parameterized SQLite statements, per-operation connections and transactional writes.
- `backend/providers.py`: future asynchronous model-provider protocol only; nothing invokes it in Phase 1.

## API

| Method and route | Responsibility |
| --- | --- |
| GET `/api/health` | Readiness and educational-demo mode |
| GET `/api/apps?q=&category=` | Catalog discovery and composable filtering |
| GET `/api/apps/{id}` | Full manifest, including working/planned status |
| GET `/api/profile` | Fixed shared demo learner |
| GET `/api/cases`, `/api/cases/{id}` | Case content with answer keys and explanations omitted |
| POST `/api/cases/{id}/answers` | Validate complete option map, score on server, persist attempt, return explanations |
| GET `/api/progress` | Latest score per case, gaps, completion count and recommendations |
| GET `/api/saved-apps` | Persistent library |
| PUT `/api/saved-apps/{id}` | Idempotent explicit saved state |
| POST `/api/events` | Allowlisted event name and valid app ID only |

## Persistence and lifecycle

SQLite tables are created idempotently on service initialization. `attempts` is append-only; monotonically increasing IDs select the latest attempt per case. `saved_apps` uses the app ID as primary key. `events` records a name, app ID and UTC timestamp; there is no free-text telemetry input. A new database starts without fabricated learning history.

There is one shared demo user, so tables intentionally have no user partition. Do not expose this service publicly. Before multi-user use, introduce authentication, user-scoped data ownership, migrations and retention/deletion policy. Before changing seeded question IDs, migrate or invalidate existing attempts so stored answer maps remain compatible.

## Error and integrity boundaries

Pydantic validates input and Zod validates browser responses. Unknown IDs return 404; incomplete, extra or invalid answers return 422 without writing an attempt. Boolean/string answers are rejected. Scores are not accepted from clients. SQL values are parameterized. The UI shows loading, empty and retry states; a successful submission remains visibly saved even if the subsequent summary refresh fails.

The case API omits keys until submission, but this is an open-source educational demo, not a secure assessment platform. Model inference, retrieval and authentication are deliberately absent.
