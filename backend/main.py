import os
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, StrictInt

from backend.catalog import APPS, CASES, Case, public_case
from backend.store import Store


class Submission(BaseModel):
    model_config = ConfigDict(extra="forbid")
    answers: dict[str, StrictInt]


class SavedState(BaseModel):
    model_config = ConfigDict(extra="forbid")
    saved: bool


class UsageEvent(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: Literal["app_opened", "case_started", "app_saved"]
    app_id: str


def grade(case: Case, answers: dict[str, int]) -> tuple[int, list[dict]]:
    if set(answers) != {q.id for q in case.questions}:
        raise HTTPException(422, "Submit exactly one answer for every question.")
    feedback = []
    for question in case.questions:
        selected = answers[question.id]
        if selected < 0 or selected >= len(question.options):
            raise HTTPException(422, "Choose a listed answer option.")
        feedback.append(
            {
                "question_id": question.id,
                "correct": selected == question.answer,
                "selected": selected,
                "answer": question.answer,
                "explanation": question.explanation,
                "skill": question.skill,
            }
        )
    score = round(100 * sum(item["correct"] for item in feedback) / len(feedback))
    return score, feedback


def create_app(db_path: Path | None = None) -> FastAPI:
    store = Store(db_path or Path(os.getenv("MI_DATABASE", "data/demo.sqlite3")))
    app = FastAPI(title="Medical Intelligence Explore", version="0.1.0")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
        allow_methods=["GET", "POST", "PUT"],
        allow_headers=["Content-Type"],
    )

    def find_case(case_id: str) -> Case:
        case = next((case for case in CASES if case.id == case_id), None)
        if case is None:
            raise HTTPException(404, "Case not found.")
        return case

    def require_app(app_id: str):
        application = next((item for item in APPS if item.id == app_id), None)
        if application is None:
            raise HTTPException(404, "Application not found.")
        return application

    @app.get("/api/health")
    def health():
        return {"status": "ok", "mode": "educational-demo"}

    @app.get("/api/apps")
    def applications(q: str = "", category: str | None = None):
        query = q.casefold().strip()
        return [
            item
            for item in APPS
            if (not category or item.category == category)
            and query in " ".join([item.name, item.summary, *item.tags]).casefold()
        ]

    @app.get("/api/apps/{app_id}")
    def application(app_id: str):
        return require_app(app_id)

    @app.get("/api/profile")
    def profile():
        return {
            "id": "demo-student",
            "name": "Alex",
            "stage": "Third-year medical student",
            "rotation": "Internal medicine",
            "shared_demo": True,
        }

    @app.get("/api/cases")
    def cases():
        return [public_case(case) for case in CASES]

    @app.get("/api/cases/{case_id}")
    def case_detail(case_id: str):
        return public_case(find_case(case_id))

    @app.post("/api/cases/{case_id}/answers")
    def submit(case_id: str, submission: Submission):
        case = find_case(case_id)
        score, feedback = grade(case, submission.answers)
        attempt_id = store.save_attempt(case.id, submission.answers, score)
        return {"attempt_id": attempt_id, "score": score, "feedback": feedback}

    @app.get("/api/progress")
    def progress():
        attempts = store.latest_attempts()
        gaps: dict[str, int] = {}
        completed_ids = {item["case_id"] for item in attempts}
        for attempt in attempts:
            case = find_case(attempt["case_id"])
            _, feedback = grade(case, attempt["answers"])
            for item in feedback:
                if not item["correct"]:
                    gaps[item["skill"]] = gaps.get(item["skill"], 0) + 1
        gap_list = [
            {"skill": skill, "missed": missed}
            for skill, missed in sorted(gaps.items(), key=lambda item: (-item[1], item[0]))
        ]
        recommended = sorted(
            CASES,
            key=lambda case: (
                case.id in completed_ids,
                -sum(gaps.get(question.skill, 0) for question in case.questions),
            ),
        )
        return {
            "completed": len(attempts),
            "total": len(CASES),
            "average_score": round(sum(a["score"] for a in attempts) / len(attempts))
            if attempts
            else None,
            "attempts": [{k: a[k] for k in ("case_id", "score", "created_at")} for a in attempts],
            "gaps": gap_list,
            "recommendations": [case.id for case in recommended[:3]],
        }

    @app.get("/api/saved-apps")
    def saved_apps():
        return store.saved()

    @app.put("/api/saved-apps/{app_id}")
    def save_app(app_id: str, state: SavedState):
        require_app(app_id)
        store.set_saved(app_id, state.saved)
        return store.saved()

    @app.post("/api/events", status_code=201)
    def usage_event(event: UsageEvent):
        require_app(event.app_id)
        store.event(event.name, event.app_id)
        return {"recorded": True}

    return app


app = create_app()
