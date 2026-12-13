"""SQLite persistence for the single shared demo profile."""

import json
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path


class Store:
    def __init__(self, path: Path):
        self.path = path
        path.parent.mkdir(parents=True, exist_ok=True)
        with self.connect() as db:
            db.executescript("""
                CREATE TABLE IF NOT EXISTS attempts (
                    id INTEGER PRIMARY KEY, case_id TEXT NOT NULL,
                    answers TEXT NOT NULL, score INTEGER NOT NULL,
                    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
                );
                CREATE TABLE IF NOT EXISTS saved_apps (app_id TEXT PRIMARY KEY);
                CREATE TABLE IF NOT EXISTS events (
                    id INTEGER PRIMARY KEY, name TEXT NOT NULL, app_id TEXT NOT NULL,
                    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
                );
            """)

    @contextmanager
    def connect(self) -> Iterator[sqlite3.Connection]:
        db = sqlite3.connect(self.path, timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()

    def save_attempt(self, case_id: str, answers: dict[str, int], score: int) -> int:
        with self.connect() as db:
            result = db.execute(
                "INSERT INTO attempts(case_id, answers, score) VALUES (?, ?, ?)",
                (case_id, json.dumps(answers), score),
            )
            assert result.lastrowid is not None
            return result.lastrowid

    def latest_attempts(self) -> list[dict]:
        with self.connect() as db:
            rows = db.execute("""
                SELECT * FROM attempts WHERE id IN
                (SELECT MAX(id) FROM attempts GROUP BY case_id) ORDER BY id DESC
            """).fetchall()
            return [dict(row) | {"answers": json.loads(row["answers"])} for row in rows]

    def saved(self) -> list[str]:
        with self.connect() as db:
            return [
                row["app_id"] for row in db.execute("SELECT app_id FROM saved_apps ORDER BY app_id")
            ]

    def set_saved(self, app_id: str, saved: bool) -> None:
        with self.connect() as db:
            if saved:
                db.execute("INSERT OR IGNORE INTO saved_apps VALUES (?)", (app_id,))
            else:
                db.execute("DELETE FROM saved_apps WHERE app_id = ?", (app_id,))

    def event(self, name: str, app_id: str) -> None:
        with self.connect() as db:
            db.execute("INSERT INTO events(name, app_id) VALUES (?, ?)", (name, app_id))
