# Validation record

Verified December 13, 2026 on Windows with Python 3.13.1, Node.js 22.12.0 and uv 0.8.3.

## Results

| Check | Result |
| --- | --- |
| Ruff check and format check, `backend` | Passed; all six Python files formatted |
| Pyright | Passed; zero errors or warnings |
| Pytest | 17 passed |
| Frontend `npm run typecheck` | Passed |
| Frontend `npm run build` | Passed; Vite production assets generated |
| Frontend Prettier source check | Passed after formatting; no behavior or visual values changed |
| Frontend `npm run test:e2e` | 4 passed, including all five case submissions |
| Mechanical design detector, `frontend/src` | No findings |
| Desktop 1440px and mobile 390px screenshot inspection | Completed for Explore, app details, case session and learning dashboard; no horizontal overflow |
| Independent visual finish review | Copy finding resolved; final `ship` verdict covers the scored fix |
| Git whitespace and source-file review | Passed before initial commit |
| Design documentation integrity | YAML/JSON, token references, canonical sections and sidecar schema passed |

Commands used the project virtual environment's Ruff, Pyright and Pytest executables (equivalent to `uv run` after `uv sync`), and the npm scripts documented in README.md. Playwright used real Chromium, Vite and FastAPI, with an isolated SQLite database. It did not mock the backend.

## Behavior proved

- Correct answers score 100%; one missed question scores 50%, deterministically for every case.
- Missing, extra, negative, out-of-range, string and boolean answers are rejected without writing progress.
- Catalog and case endpoints resolve known IDs, reject unknown IDs and omit answer keys/explanations before submission.
- Saved state is idempotent. Attempts and saves survive a fresh application instance using the same SQLite path.
- Latest-attempt completion, scores, knowledge gaps and recommended activities respond to a corrected retake.
- Browser search and category intersections, empty results, save/reload, all cases, planned-app restrictions and retry after a failed load work.
- The browser recorded no uncaught page errors in the primary workflow.

## Limitations and deviations

- No clinical educator has reviewed these original fictional scenarios. Some distractors are intentionally simple. Deterministic scores demonstrate the software workflow, not clinical competence or learning efficacy.
- Public references from NICE, CDC, NIDDK and AMA were checked for the relevant teaching concepts and linked in each case. They are not endorsements or validation of the questions. The source URLs and verification date are stored in `backend/catalog.py`.
- One non-failing Starlette warning notes future TestClient transport migration from httpx to httpx2. Current integration tests pass; no warning is suppressed.
- No separate manual assistive-technology audit, non-Chromium browser run, production deployment test, penetration test, or learner study was performed.
- There is one shared fictional learner, no authentication and no multi-user isolation. Services must remain bound to loopback. No real patient data or free-text patient-input feature exists.
- Native Claude artifact details in `clinical-rotation-coach.md` were supplied separately and preserved; that artifact was not opened or independently reproduced in this run. Native and independent cases currently differ.
- Docker Compose was optional and not needed. The model-provider interface has no live implementation; future apps, publishing approvals and analytics remain unimplemented as requested.
- No generated image assets ship. The design uses self-hosted font files supplied by the installed font package and Lucide vector icons.
