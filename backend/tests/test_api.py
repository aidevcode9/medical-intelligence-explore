from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from backend.catalog import CASES
from backend.main import create_app, grade


@pytest.fixture
def client(tmp_path: Path):
    with TestClient(create_app(tmp_path / "test.sqlite3")) as test_client:
        yield test_client


@pytest.mark.parametrize("case", CASES, ids=lambda case: case.id)
def test_scoring_is_deterministic(case):
    answers = {q.id: q.answer for q in case.questions}
    score, feedback = grade(case, answers)
    assert score == 100
    assert all(item["correct"] for item in feedback)
    answers[case.questions[0].id] = (case.questions[0].answer + 1) % 3
    assert grade(case, answers)[0] == 50
    assert grade(case, answers) == grade(case, answers)


def test_catalog_and_filtering(client: TestClient):
    assert len(client.get("/api/apps").json()) == 3
    assert len(client.get("/api/apps?q=rotation&category=Medical%20education").json()) == 1
    assert client.get("/api/apps?q=rotation&category=Specialty%20insights").json() == []
    assert client.get("/api/apps/missing").status_code == 404
    assert client.get("/api/apps/evidence-explorer").json()["status"] == "planned"
    assert client.get("/api/profile").json()["shared_demo"]


def test_case_responses_do_not_leak_answer_keys(client: TestClient):
    cases = client.get("/api/cases").json()
    assert len(cases) == 5
    for case in cases:
        detail = client.get(f"/api/cases/{case['id']}").json()
        assert detail == case
        for question in detail["questions"]:
            assert "answer" not in question
            assert "explanation" not in question
    assert client.get("/api/cases/missing").status_code == 404


@pytest.mark.parametrize(
    "answers",
    [
        {},
        {"priority": 1},
        {"priority": -1, "handover": 2},
        {"priority": 3, "handover": 2},
        {"priority": True, "handover": 2},
        {"priority": "1", "handover": 2},
        {"priority": 1, "handover": 2, "unknown": 1},
    ],
)
def test_invalid_answers_do_not_write_progress(client: TestClient, answers):
    assert (
        client.post("/api/cases/deterioration/answers", json={"answers": answers}).status_code
        == 422
    )
    assert client.get("/api/progress").json()["completed"] == 0


def test_progress_gaps_recommendations_and_latest_attempt(client: TestClient):
    initial = client.get("/api/progress").json()
    assert initial["completed"] == 0 and initial["average_score"] is None
    response = client.post(
        "/api/cases/deterioration/answers", json={"answers": {"priority": 0, "handover": 2}}
    )
    assert response.json()["score"] == 50
    assert response.json()["feedback"][0]["answer"] == 1
    progress = client.get("/api/progress").json()
    assert progress["gaps"] == [{"skill": "Escalation", "missed": 1}]
    assert progress["recommendations"][0] == "low-glucose"
    client.post(
        "/api/cases/deterioration/answers", json={"answers": {"priority": 1, "handover": 2}}
    )
    progress = client.get("/api/progress").json()
    assert progress["completed"] == 1 and progress["average_score"] == 100
    assert progress["gaps"] == []


def test_state_survives_new_application_instance(tmp_path: Path):
    path = tmp_path / "persistent.sqlite3"
    with TestClient(create_app(path)) as first:
        for case in CASES:
            assert (
                first.post(
                    f"/api/cases/{case.id}/answers",
                    json={"answers": {q.id: q.answer for q in case.questions}},
                ).status_code
                == 200
            )
        for _ in range(2):
            assert first.put(
                "/api/saved-apps/clinical-rotation-coach", json={"saved": True}
            ).json() == ["clinical-rotation-coach"]
    with TestClient(create_app(path)) as second:
        progress = second.get("/api/progress").json()
        assert progress["completed"] == 5 and progress["average_score"] == 100
        assert second.get("/api/saved-apps").json() == ["clinical-rotation-coach"]
        assert (
            second.put("/api/saved-apps/clinical-rotation-coach", json={"saved": False}).json()
            == []
        )


def test_usage_events_and_unknown_saves(client: TestClient):
    assert (
        client.post(
            "/api/events", json={"name": "app_opened", "app_id": "clinical-rotation-coach"}
        ).status_code
        == 201
    )
    assert (
        client.post(
            "/api/events", json={"name": "patient_text", "app_id": "clinical-rotation-coach"}
        ).status_code
        == 422
    )
    assert (
        client.post("/api/events", json={"name": "app_opened", "app_id": "missing"}).status_code
        == 404
    )
    assert client.put("/api/saved-apps/missing", json={"saved": True}).status_code == 404
