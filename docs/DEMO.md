# Repeatable five-minute demonstration

Start the two services using README.md. For a clean run, select a fresh `MI_DATABASE` path before starting the backend. The demo still works with existing progress: latest-attempt semantics prevent inflated completion counts.

1. **0:00–0:45 — Discover.** Open Explore. Identify Clinical Rotation Coach as available, and Evidence Explorer and Specialty Intelligence as planned. Search “Evidence,” then select Medical education to show an empty intersection. Clear filters.
2. **0:45–1:20 — Reuse.** Save Clinical Rotation Coach. Open Saved apps and reload to show persistence. Open its details: publisher, version, demo profile and all five fictional cases are visible.
3. **1:20–2:40 — Practice.** Open “A change on the ward.” Choose “Wait for routine rounds” for the first question and the structured handover for the second. Submit. Explain the 50% score, saved result and separate educational explanations.
4. **2:40–3:30 — Learn.** Open My learning. Show completion, latest score and the Escalation gap. Reload. The gap and progress remain, and recommendations favor uncompleted relevant practice.
5. **3:30–4:20 — Improve.** Revisit the first case, select urgent escalation and the structured handover, and submit. The latest score becomes 100% and the Escalation gap clears. This is a demonstration score, not a clinical competence measure.
6. **4:20–5:00 — Explain boundaries.** Show source links, original fictional content and the educational-use notice. Open a planned app to show it cannot launch. State that native Claude comparison, live inference, publishing approvals and clinical validation have not been implemented.

For a persistence extension, stop and restart the backend with the same database path, then reload My learning. The SQLite attempts and saved library remain.
