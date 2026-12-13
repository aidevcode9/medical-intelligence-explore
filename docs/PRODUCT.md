# Product objectives and scope

## Purpose

Investigate whether an established medical knowledge provider could distribute specialized applications, engage learners, improve retention and eventually monetize proprietary intelligence across AI platforms. These are research hypotheses, not demonstrated outcomes.

## Personas

- Primary: third-year medical student seeking short clinical-reasoning practice between rotations.
- Secondary: physician exploring future specialty education tools; Phase 1 does not implement that workflow.
- Evaluator: product or knowledge-provider stakeholder comparing an independent marketplace with native AI-platform distribution.

## Phase 1 experience

The home screen prioritizes **discovering applications**, confirmed by the user. Search and category filters compose. Each app has a description, publisher, release status and version. The working coach is featured; future apps are labeled planned. A saved library persists to the backend.

Clinical Rotation Coach offers five fictional cases spanning escalation, diagnostic uncertainty, low-glucose recognition, infection prevention and professional practice. Each has two questions, deterministic scoring, educational explanations and verified concept-reference metadata. Learning progress and missed topics derive from the latest attempt for each case. Recommendations prioritize uncompleted cases, then relevant missed topics.

## Success criteria

The repeatable demonstration in DEMO.md works without a model API key. All five cases are accessible. Progress and saves survive browser reload and backend restart. Tests prove behavior, and a real browser inspection confirms the responsive layouts. See PLAN.md for the complete acceptance checklist.

## Boundaries

No real patient input, proprietary corpus, clinical validation, production authentication, live inference, publishing workflow or analytics dashboard. No official affiliation with Medscape or Internet Brands. No commercial outcome, learner efficacy or retention claim is established by this prototype.
