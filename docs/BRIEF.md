# Medical Intelligence Explore — Project Brief

## Background

We are investigating AI-generated application ecosystems inspired by Anthropic's Claude Explore platform.

Our objective is to understand how an established medical knowledge provider could distribute specialized AI applications, engage medical students and physicians, improve customer retention, and potentially monetize proprietary intelligence through multiple AI platforms.

This is an independent product research project. It is not an official Medscape or Internet Brands application.

## Product vision

Build a professional Explore-style marketplace containing specialized medical education and intelligence applications.

The initial application is Clinical Rotation Coach, targeting third-year medical students. Future applications include Evidence Explorer and Specialty Intelligence.

The marketplace should demonstrate application discovery, reuse, personalization, governed knowledge access, evaluation and application publishing.

## Technical stack

- React, TypeScript and Vite
- Tailwind CSS and shadcn/ui
- Python and FastAPI
- SQLite
- Pydantic and Zod
- uv for Python dependency management
- Ruff and Pyright
- Pytest and Playwright
- Docker Compose when needed

Avoid unnecessary infrastructure, microservices and architectural complexity.

## Phase 1 deliverables

### 1. Explore marketplace

Build a polished, responsive application catalog with:

- Application search and category filtering.
- Featured applications.
- Personalized learning dashboard.
- Application detail pages.
- Saved applications.
- Application version and publisher information.
- Clear distinction between working and planned applications.

### 2. Clinical Rotation Coach

Implement a complete working educational application containing:

- Five synthetic clinical education scenarios.
- Interactive questions and deterministic scoring.
- Educational explanations.
- Supporting source metadata where verified.
- Knowledge-gap tracking.
- Learning progress stored through the backend.
- Recommended next learning activities.

Use fictional scenarios only. Do not collect real patient information. Do not fabricate medical citations or claim clinical validation.

### 3. Backend foundation

Create FastAPI endpoints for:

- Application discovery and details.
- Demo user profiles.
- Clinical education cases.
- Answer submission.
- Learning progress.
- Saved applications.
- Basic usage events.

Provide seeded demonstration data.

The application must run without any paid model API key. Introduce an interface for future model providers, but do not require live inference during Phase 1.

### 4. Design requirements

The visual experience should resemble a credible modern healthcare technology product.

Use a light interface, professional typography, deep navy text, restrained teal accents, generous whitespace and consistent application cards.

Avoid excessive gradients, decorative illustrations, generic AI chatbot layouts and unnecessary animation.

Use original branding. Do not copy Medscape's logo or proprietary visual assets.

### 5. Project documentation

Create:

- README.md — setup and demonstration instructions.
- AGENTS.md — engineering conventions and implementation constraints.
- docs/PRODUCT.md — product objectives, personas and scope.
- docs/ARCHITECTURE.md — architecture and component responsibilities.
- docs/DISCOVERY.md — Claude Explore experiments and findings.
- docs/ROADMAP.md — POC, MVP and future phases.
- docs/DEMO.md — repeatable five-minute demonstration.
- docs/DECISIONS.md — technical decisions and tradeoffs.

The discovery document must distinguish verified platform capabilities, untested assumptions and observed experimental results.

### 6. Engineering acceptance criteria

- Application runs locally with documented commands.
- Marketplace search and filtering work.
- Clinical Rotation Coach is fully interactive.
- Learning progress persists across sessions.
- All five fictional cases are accessible.
- Planned applications are clearly labeled.
- Backend unit and integration tests pass.
- Frontend type checking passes.
- Playwright verifies the primary demonstration workflow.
- No secrets are committed.
- No real patient data is used.

## Future phases — do not implement yet

- Evidence Explorer.
- Specialty Intelligence.
- Shared evidence retrieval service.
- Anthropic and OpenAI model adapters.
- Remote MCP integration.
- Application publishing and approval.
- Clinical evaluation dashboard.
- Usage and engagement analytics.

## Execution instructions

First inspect the repository and available development environment.

Create the project documentation, implementation plan and acceptance criteria. Then implement Phase 1 incrementally.

Run tests and inspect the actual application in a browser. Resolve visual and functional defects before reporting completion.

Do not stop at a static mockup. Deliver a working vertical slice with persistent state and a repeatable demonstration.

Document any assumptions, blockers, incomplete requirements and deviations from this brief.